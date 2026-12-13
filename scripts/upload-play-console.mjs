#!/usr/bin/env node
/**
 * Sube un archivo .aab a Google Play Console usando la Google Play Android Developer API v3.
 *
 * Sin dependencias externas: usa `node:crypto` (JWT RS256) y `fetch` nativo de Node 20+.
 *
 * Uso:
 *   node scripts/upload-play-console.mjs \
 *     --aab android/app/build/outputs/bundle/release/app-release.aab \
 *     --track internal \
 *     [--draft] \
 *     [--package com.kidsmathapp] \
 *     [--service-account ./android/play-service-account.json] \
 *     [--release-name "v2.0.2 (10)"] \
 *     [--dry-run]
 *
 * Credenciales:
 *   Lee `--service-account` o la variable de entorno `PLAY_SERVICE_ACCOUNT_JSON`
 *   (acepta tanto la ruta a un archivo .json como el contenido JSON crudo, útil en GitHub Secrets).
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_AAB = 'android/app/build/outputs/bundle/release/app-release.aab';
const ALLOWED_TRACKS = new Set(['internal', 'alpha', 'beta', 'production']);
const PUBLISHER_SCOPE = 'https://www.googleapis.com/auth/androidpublisher';
const DEFAULT_TOKEN_URI = 'https://oauth2.googleapis.com/token';

function printUsage() {
  console.log(`Uso:
  node scripts/upload-play-console.mjs [opciones]

Opciones:
  --aab <ruta>              Ruta al .aab (por defecto: ${DEFAULT_AAB})
  --package <id>            applicationId (por defecto se lee de android/app/build.gradle)
  --track <pista>           internal | alpha | beta | production (por defecto: internal)
  --draft                         Sube la versión en estado "draft" (necesario si la app es borrador en Play)
  --changes-not-sent-for-review   No envía los cambios a revisión automáticamente al hacer commit
  --release-name <nombre>         Nombre visible del lanzamiento en Play Console
  --service-account <ruta>  Ruta al JSON de cuenta de servicio (o usa env PLAY_SERVICE_ACCOUNT_JSON)
  --dry-run                 Valida archivo .aab y credenciales sin llamar a Google Play API
  -h, --help                Muestra esta ayuda
`);
}

function parseArgs(argv) {
  const opts = {
    aab: DEFAULT_AAB,
    packageName: '',
    track: 'internal',
    draft: false,
    changesNotSentForReview: false,
    releaseName: '',
    serviceAccount: '',
    dryRun: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      printUsage();
      process.exit(0);
    } else if (arg === '--aab') {
      opts.aab = argv[++i] ?? '';
    } else if (arg === '--package') {
      opts.packageName = argv[++i] ?? '';
    } else if (arg === '--track') {
      opts.track = argv[++i] ?? '';
    } else if (arg === '--draft') {
      opts.draft = true;
    } else if (arg === '--changes-not-sent-for-review') {
      opts.changesNotSentForReview = true;
    } else if (arg === '--release-name') {
      opts.releaseName = argv[++i] ?? '';
    } else if (arg === '--service-account') {
      opts.serviceAccount = argv[++i] ?? '';
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else {
      throw new Error(`Opción desconocida: ${arg}`);
    }
  }

  return opts;
}

function detectPackageNameFromGradle() {
  const gradlePath = path.resolve('android/app/build.gradle');
  if (!fs.existsSync(gradlePath)) {
    return '';
  }
  const content = fs.readFileSync(gradlePath, 'utf8');
  const match = content.match(/applicationId\s+["']([^"']+)["']/);
  return match ? match[1] : '';
}

function loadServiceAccount(cliPath) {
  const rawInput = (cliPath || process.env.PLAY_SERVICE_ACCOUNT_JSON || '').trim();
  if (!rawInput) {
    throw new Error(
      'Faltan credenciales de Google Play. Define PLAY_SERVICE_ACCOUNT_JSON (ruta o JSON) o pasa --service-account <ruta>.',
    );
  }

  let jsonText = rawInput;
  if (!rawInput.startsWith('{')) {
    const resolved = path.resolve(rawInput);
    if (!fs.existsSync(resolved)) {
      throw new Error(`No se encontró el archivo de cuenta de servicio: ${resolved}`);
    }
    jsonText = fs.readFileSync(resolved, 'utf8');
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch (err) {
    throw new Error(`El JSON de la cuenta de servicio no es válido: ${err.message}`);
  }

  if (!parsed.client_email || !parsed.private_key) {
    throw new Error(
      'El JSON de la cuenta de servicio debe contener "client_email" y "private_key".',
    );
  }

  return parsed;
}

function createSignedJwt(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const tokenUri = serviceAccount.token_uri || DEFAULT_TOKEN_URI;

  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      iss: serviceAccount.client_email,
      scope: PUBLISHER_SCOPE,
      aud: tokenUri,
      iat: now,
      exp: now + 3600,
    }),
  ).toString('base64url');

  const unsignedToken = `${header}.${payload}`;
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(unsignedToken)
    .sign(serviceAccount.private_key, 'base64url');

  return { jwt: `${unsignedToken}.${signature}`, tokenUri };
}

async function fetchAccessToken(serviceAccount) {
  const { jwt, tokenUri } = createSignedJwt(serviceAccount);
  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion: jwt,
  });

  const response = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    throw new Error(
      `Error obteniendo token OAuth2 (${response.status}): ${JSON.stringify(data)}`,
    );
  }

  return data.access_token;
}

async function apiRequest(url, options, stepLabel) {
  const response = await fetch(url, options);
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }

  if (!response.ok) {
    const message = json?.error?.message || text || `HTTP ${response.status}`;
    if (message.includes('status draft') || message.includes('draft app')) {
      throw new Error(
        `[${stepLabel}] ${message}\nSugerencia: tu app está en estado borrador en Play Console; vuelve a ejecutar con --draft.`,
      );
    }
    throw new Error(`[${stepLabel}] Error (${response.status}): ${message}`);
  }

  return json;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (!ALLOWED_TRACKS.has(opts.track)) {
    throw new Error(
      `Track inválido: "${opts.track}". Usa uno de: ${Array.from(ALLOWED_TRACKS).join(', ')}.`,
    );
  }

  const packageName = opts.packageName || detectPackageNameFromGradle();
  if (!packageName) {
    throw new Error(
      'No se pudo detectar applicationId desde android/app/build.gradle. Pasa --package <id>.',
    );
  }

  const aabPath = path.resolve(opts.aab);
  if (!fs.existsSync(aabPath)) {
    throw new Error(`No se encontró el archivo .aab en: ${aabPath}`);
  }

  const serviceAccount = loadServiceAccount(opts.serviceAccount);
  const aabStats = fs.statSync(aabPath);
  const sizeMb = (aabStats.size / (1024 * 1024)).toFixed(2);
  const releaseStatus = opts.draft ? 'draft' : 'completed';

  console.log('[play-upload] Configuración validada:');
  console.log(`  Package : ${packageName}`);
  console.log(`  AAB     : ${aabPath} (${sizeMb} MB)`);
  console.log(`  Track   : ${opts.track} (${releaseStatus})`);
  console.log(`  Cuenta  : ${serviceAccount.client_email}`);

  if (opts.dryRun) {
    console.log('[play-upload] --dry-run activo: no se realizaron llamadas a Google Play.');
    return;
  }

  const baseUrl = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodeURIComponent(packageName)}`;
  const uploadBaseUrl = `https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/${encodeURIComponent(packageName)}`;

  console.log('[play-upload] 1/4 Autenticando con Google Play Developer API...');
  const accessToken = await fetchAccessToken(serviceAccount);
  const authHeaders = { Authorization: `Bearer ${accessToken}` };

  console.log('[play-upload] 2/4 Creando sesión de edición (edit)...');
  const edit = await apiRequest(
    `${baseUrl}/edits`,
    {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    },
    'createEdit',
  );
  const editId = edit.id;

  console.log(`[play-upload] 3/4 Subiendo AAB (editId=${editId})...`);
  const aabBuffer = fs.readFileSync(aabPath);
  const bundle = await apiRequest(
    `${uploadBaseUrl}/edits/${encodeURIComponent(editId)}/bundles?uploadType=media`,
    {
      method: 'POST',
      headers: { ...authHeaders, 'Content-Type': 'application/octet-stream' },
      body: aabBuffer,
    },
    'uploadBundle',
  );
  const versionCode = bundle.versionCode;
  console.log(`[play-upload] Bundle subido correctamente (versionCode=${versionCode}).`);

  console.log(`[play-upload] 4/4 Asignando al track "${opts.track}" y confirmando...`);
  const releasePayload = {
    versionCodes: [String(versionCode)],
    status: releaseStatus,
  };
  if (opts.releaseName) {
    releasePayload.name = opts.releaseName;
  }

  await apiRequest(
    `${baseUrl}/edits/${encodeURIComponent(editId)}/tracks/${encodeURIComponent(opts.track)}`,
    {
      method: 'PUT',
      headers: { ...authHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        track: opts.track,
        releases: [releasePayload],
      }),
    },
    'updateTrack',
  );

  const commitUrl = `${baseUrl}/edits/${encodeURIComponent(editId)}:commit`;
  const commitUrlNoReview = `${commitUrl}?changesNotSentForReview=true`;

  if (opts.changesNotSentForReview) {
    await apiRequest(commitUrlNoReview, { method: 'POST', headers: authHeaders }, 'commitEdit');
    console.log(
      `[play-upload] ¡Listo! versionCode ${versionCode} subido al track "${opts.track}" (${releaseStatus}, changesNotSentForReview=true). Envíalo a revisión desde Google Play Console → Resumen de publicación.`,
    );
  } else {
    try {
      await apiRequest(commitUrl, { method: 'POST', headers: authHeaders }, 'commitEdit');
      console.log(
        `[play-upload] ¡Listo! versionCode ${versionCode} publicado en el track "${opts.track}" (${releaseStatus}).`,
      );
    } catch (error) {
      if (error.message.includes('changesNotSentForReview')) {
        console.log(
          '[play-upload] Play Console requiere revisión manual (política pendiente o publicación gestionada). Reintentando commit con changesNotSentForReview=true...',
        );
        await apiRequest(commitUrlNoReview, { method: 'POST', headers: authHeaders }, 'commitEdit');
        console.log(
          `[play-upload] ¡Listo! versionCode ${versionCode} subido al track "${opts.track}" (${releaseStatus}, changesNotSentForReview=true). Envíalo a revisión desde Google Play Console → Resumen de publicación.`,
        );
      } else {
        throw error;
      }
    }
  }
}

main().catch(error => {
  console.error(`[play-upload] ERROR: ${error.message}`);
  process.exit(1);
});
