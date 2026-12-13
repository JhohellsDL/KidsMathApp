#!/usr/bin/env bash
set -euo pipefail

# Script de compilación Android para KidsMathApp (APK de pruebas standalone y AAB para Google Play).

usage() {
  cat <<'EOF'
Uso:
  bash scripts/build-android.sh <apk|aab> [opciones]

Modos:
  apk              Compila un APK de prueba standalone (buildType staging):
                   - Funciona libre sin Metro (JS empaquetado con Hermes)
                   - Usa debug.keystore (no requiere firma de producción)
                   - Usa TestIds oficiales de AdMob (USE_TEST_ADS=true)
                   - Se instala como "KidsMathApp (Test)" (.staging) sin pisar producción
  aab              Valida firma de producción y compila un AAB release para Google Play
                   (IDs reales de AdMob, todas las arquitecturas).

Opciones:
  --clean          En android/, ejecuta: rm -rf app/.cxx app/build .gradle && ./gradlew clean
  --arm64          Compila solo arm64-v8a (más rápido; solo aplica a apk, se ignora en aab).
  --release        Solo en modo apk: compila assembleRelease (firma e IDs reales de producción).
  --skip-checks    Omite verificación de TypeScript (tsc) y tests (jest).
  --install        Solo en modo apk: instala el APK en el dispositivo conectado vía adb.
  --device <id>    Solo con --install: ID de dispositivo adb (equivalente a adb -s <id>).
  --upload         Solo en modo aab: sube el AAB a Google Play Console (track 'internal' por defecto).
  --track <pista>  Solo con --upload: pista de Play Console (internal|alpha|beta|production).
  --draft          Solo con --upload: publica la versión en estado borrador (draft).
  -h, --help       Muestra esta ayuda.

Ejemplos:
  pnpm run android:apk --clean --arm64
  pnpm run android:apk --arm64 --install --device R5CX5016XWE
  pnpm run android:apk --release --arm64
  pnpm run android:aab --clean
  pnpm run android:aab --clean --upload
EOF
}

if [ $# -eq 0 ]; then
  usage
  exit 1
fi

MODE="$1"
shift

case "$MODE" in
  -h|--help)
    usage
    exit 0
    ;;
  apk|aab)
    ;;
  *)
    echo "[build-android] Modo inválido: '$MODE'. Usa 'apk' o 'aab'." >&2
    usage >&2
    exit 1
    ;;
esac

DO_CLEAN=0
ONLY_ARM64=0
APK_RELEASE=0
SKIP_CHECKS=0
DO_INSTALL=0
DEVICE_ID=""
DO_UPLOAD=0
PLAY_TRACK="internal"
UPLOAD_DRAFT=0

while [ $# -gt 0 ]; do
  case "$1" in
    --clean)
      DO_CLEAN=1
      ;;
    --arm64)
      ONLY_ARM64=1
      ;;
    --release)
      APK_RELEASE=1
      ;;
    --skip-checks)
      SKIP_CHECKS=1
      ;;
    --install)
      DO_INSTALL=1
      ;;
    --device|-s)
      if [ $# -lt 2 ] || [ -z "${2:-}" ]; then
        echo "[build-android] ERROR: '$1' requiere el ID del dispositivo (ej. --device R5CX5016XWE)." >&2
        exit 1
      fi
      DEVICE_ID="$2"
      shift
      ;;
    --upload)
      DO_UPLOAD=1
      ;;
    --track)
      if [ $# -lt 2 ] || [ -z "${2:-}" ]; then
        echo "[build-android] ERROR: '--track' requiere una pista (internal|alpha|beta|production)." >&2
        exit 1
      fi
      PLAY_TRACK="$2"
      shift
      ;;
    --draft)
      UPLOAD_DRAFT=1
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    --)
      ;;
    *)
      echo "[build-android] Opción desconocida: '$1'." >&2
      usage >&2
      exit 1
      ;;
  esac
  shift
done

if [ ! -f "package.json" ] || [ ! -x "android/gradlew" ]; then
  echo "[build-android] Ejecuta este script desde la raíz del proyecto (faltan package.json o android/gradlew)." >&2
  exit 1
fi

if [ -f "pnpm-lock.yaml" ]; then
  PM="pnpm"
elif [ -f "yarn.lock" ]; then
  PM="yarn"
elif [ -f "bun.lockb" ] || [ -f "bun.lock" ]; then
  PM="bun"
else
  PM="npm"
fi

# Lee una propiedad de android/local.properties o .env (mismo orden que android/app/build.gradle)
read_prop() {
  local key="$1"
  local value=""
  local file

  for file in "android/local.properties" ".env"; do
    if [ -f "$file" ]; then
      local line
      line="$(grep -E "^[[:space:]]*${key}[[:space:]]*=" "$file" | tail -n 1 || true)"
      if [ -n "$line" ]; then
        value="${line#*=}"
        # Quita espacios y comillas simples/dobles envolventes
        value="$(printf '%s' "$value" | sed -E 's/^[[:space:]]+//; s/[[:space:]]+$//; s/^"(.*)"$/\1/; s/^'\''(.*)'\''$/\1/')"
      fi
    fi
  done

  printf '%s' "$value"
}

validate_release_signing() {
  echo "[build-android] Validando configuración de firma de producción..."

  local store_file store_pass key_alias key_pass
  store_file="$(read_prop "MYAPP_UPLOAD_STORE_FILE")"
  store_pass="$(read_prop "MYAPP_UPLOAD_STORE_PASSWORD")"
  key_alias="$(read_prop "MYAPP_UPLOAD_KEY_ALIAS")"
  key_pass="$(read_prop "MYAPP_UPLOAD_KEY_PASSWORD")"

  local missing=""
  [ -z "$store_file" ] && missing="${missing}  - MYAPP_UPLOAD_STORE_FILE\n"
  [ -z "$store_pass" ] && missing="${missing}  - MYAPP_UPLOAD_STORE_PASSWORD\n"
  [ -z "$key_alias" ] && missing="${missing}  - MYAPP_UPLOAD_KEY_ALIAS\n"
  [ -z "$key_pass" ] && missing="${missing}  - MYAPP_UPLOAD_KEY_PASSWORD\n"

  if [ -n "$missing" ]; then
    echo "[build-android] ERROR: Faltan propiedades de firma en android/local.properties o .env:" >&2
    printf '%b' "$missing" >&2
    exit 1
  fi

  local resolved_keystore=""
  if [[ "$store_file" = /* ]]; then
    resolved_keystore="$store_file"
  else
    resolved_keystore="android/app/${store_file}"
  fi

  if [ ! -f "$resolved_keystore" ]; then
    echo "[build-android] ERROR: No se encontró el archivo keystore en: $resolved_keystore" >&2
    exit 1
  fi

  echo "[build-android] Firma validada correctamente ($resolved_keystore)."
}

# Validación de firma solo para AAB o APK --release
if [ "$MODE" = "aab" ] || [ "$APK_RELEASE" -eq 1 ]; then
  validate_release_signing
fi

# Validación previa de credenciales de Play Console si se solicitó --upload
PLAY_CREDENTIAL=""
if [ "$DO_UPLOAD" -eq 1 ]; then
  if [ "$MODE" != "aab" ]; then
    echo "[build-android] ERROR: --upload solo aplica al modo 'aab'." >&2
    exit 1
  fi

  case "$PLAY_TRACK" in
    internal|alpha|beta|production) ;;
    *)
      echo "[build-android] ERROR: Track inválido '$PLAY_TRACK'. Usa internal, alpha, beta o production." >&2
      exit 1
      ;;
  esac

  PLAY_CREDENTIAL="${PLAY_SERVICE_ACCOUNT_JSON:-$(read_prop "PLAY_SERVICE_ACCOUNT_JSON")}"
  if [ -z "$PLAY_CREDENTIAL" ]; then
    echo "[build-android] ERROR: Falta PLAY_SERVICE_ACCOUNT_JSON en variables de entorno, .env o android/local.properties." >&2
    exit 1
  fi
  if [[ "$PLAY_CREDENTIAL" != \{* ]] && [ ! -f "$PLAY_CREDENTIAL" ]; then
    echo "[build-android] ERROR: No se encontró el JSON de cuenta de servicio en: $PLAY_CREDENTIAL" >&2
    exit 1
  fi
  echo "[build-android] Credenciales de Google Play validadas (track: $PLAY_TRACK)."
fi

# Validaciones previas de código
if [ "$SKIP_CHECKS" -eq 0 ]; then
  echo "[build-android] Ejecutando verificación de TypeScript (tsc --noEmit)..."
  npx tsc --noEmit

  echo "[build-android] Ejecutando tests ($PM test)..."
  if [ "$PM" = "pnpm" ]; then
    pnpm test --watchAll=false --watchman=false
  elif [ "$PM" = "yarn" ]; then
    yarn test --watchAll=false --watchman=false
  else
    npm test -- --watchAll=false --watchman=false
  fi
else
  echo "[build-android] Omitiendo checks (--skip-checks)."
fi

# Limpieza previa si se solicitó --clean
if [ "$DO_CLEAN" -eq 1 ]; then
  echo "[build-android] Limpiando artefactos nativos y caché Gradle..."
  (
    cd android
    rm -rf app/.cxx app/build .gradle
    ./gradlew clean
  )
fi

GRADLE_TASK=""
GRADLE_ARCH_ARG=""
OUTPUT_FILE=""
USE_TEST_ADS_VALUE="false"

if [ "$MODE" = "aab" ]; then
  GRADLE_TASK="bundleRelease"
  OUTPUT_FILE="android/app/build/outputs/bundle/release/app-release.aab"
  USE_TEST_ADS_VALUE="false"

  if [ "$ONLY_ARM64" -eq 1 ]; then
    echo "[build-android] Aviso: --arm64 se ignora en modo 'aab' para incluir todas las arquitecturas en Google Play."
  fi
  if [ "$DO_INSTALL" -eq 1 ]; then
    echo "[build-android] Aviso: --install se ignora en modo 'aab' (los .aab no se instalan directo con adb)."
  fi
else
  if [ "$APK_RELEASE" -eq 1 ]; then
    GRADLE_TASK="assembleRelease"
    OUTPUT_FILE="android/app/build/outputs/apk/release/app-release.apk"
    USE_TEST_ADS_VALUE="false"
  else
    GRADLE_TASK="assembleStaging"
    OUTPUT_FILE="android/app/build/outputs/apk/staging/app-staging.apk"
    USE_TEST_ADS_VALUE="true"
  fi

  if [ "$ONLY_ARM64" -eq 1 ]; then
    GRADLE_ARCH_ARG="-PreactNativeArchitectures=arm64-v8a"
  fi
fi

if [ -n "$GRADLE_ARCH_ARG" ]; then
  echo "[build-android] Compilando USE_TEST_ADS=${USE_TEST_ADS_VALUE} ./gradlew ${GRADLE_TASK} ${GRADLE_ARCH_ARG}..."
  (
    cd android
    USE_TEST_ADS="$USE_TEST_ADS_VALUE" ./gradlew "$GRADLE_TASK" "$GRADLE_ARCH_ARG"
  )
else
  echo "[build-android] Compilando USE_TEST_ADS=${USE_TEST_ADS_VALUE} ./gradlew ${GRADLE_TASK}..."
  (
    cd android
    USE_TEST_ADS="$USE_TEST_ADS_VALUE" ./gradlew "$GRADLE_TASK"
  )
fi

if [ ! -f "$OUTPUT_FILE" ]; then
  echo "[build-android] ERROR: La compilación terminó pero no se encontró el archivo esperado: $OUTPUT_FILE" >&2
  exit 1
fi

FILE_SIZE="$(du -h "$OUTPUT_FILE" | awk '{print $1}')"
echo ""
echo "[build-android] Compilación completada con éxito."
echo "  Archivo : $OUTPUT_FILE"
echo "  Tamaño  : $FILE_SIZE"

if [ "$MODE" = "apk" ] && [ "$APK_RELEASE" -eq 0 ]; then
  echo "  Modo    : Staging / Test (libre sin Metro, firma debug, TestIds de AdMob)."
elif [ "$MODE" = "apk" ] && [ "$APK_RELEASE" -eq 1 ]; then
  echo "  Aviso   : APK release (usa IDs reales de AdMob; no hagas clic en anuncios durante pruebas)."
fi

if [ "$MODE" = "apk" ] && [ "$DO_INSTALL" -eq 1 ]; then
  if ! command -v adb >/dev/null 2>&1; then
    echo "[build-android] ERROR: 'adb' no está disponible en el PATH." >&2
    exit 1
  fi
  if [ -n "$DEVICE_ID" ]; then
    echo "[build-android] Instalando APK en dispositivo $DEVICE_ID..."
    adb -s "$DEVICE_ID" install -r "$OUTPUT_FILE"
  else
    echo "[build-android] Instalando APK en dispositivo conectado..."
    adb install -r "$OUTPUT_FILE"
  fi
  echo "[build-android] Instalación finalizada."
fi

if [ "$MODE" = "aab" ] && [ "$DO_UPLOAD" -eq 1 ]; then
  echo ""
  echo "[build-android] Subiendo AAB a Google Play Console (track: $PLAY_TRACK)..."
  UPLOAD_ARGS=(
    "scripts/upload-play-console.mjs"
    "--aab" "$OUTPUT_FILE"
    "--track" "$PLAY_TRACK"
  )
  if [ "$UPLOAD_DRAFT" -eq 1 ]; then
    UPLOAD_ARGS+=("--draft")
  fi
  PLAY_SERVICE_ACCOUNT_JSON="$PLAY_CREDENTIAL" node "${UPLOAD_ARGS[@]}"
fi
