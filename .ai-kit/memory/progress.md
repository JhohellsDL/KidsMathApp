# progress

Última tarea: fecha, cambios realizados, comprobaciones, pendientes y siguiente paso.

## 2026-12-13 — Subida automática a Play Console (`internal`) + CI/CD en GitHub Actions
- **Cambios realizados**:
  - Creado `scripts/upload-play-console.mjs` (Node 20+ sin dependencias externas, JWT RS256 + `fetch` contra Google Play Android Developer API v3) con soporte para `--aab`, `--track`, `--draft`, `--changes-not-sent-for-review` (más reintento automático cuando Play Console requiere revisión manual), `--release-name`, `--service-account` y `--dry-run`.
  - Actualizado `scripts/build-android.sh` con flags `--upload`, `--track` y `--draft` para modo `aab` y validación temprana de `PLAY_SERVICE_ACCOUNT_JSON`.
  - Creado `.github/workflows/android-release.yml` (Opción A): en cada push/merge a `main` corre `tsc` + `jest`; si el tag `v<versionName>` no existe aún (o si se ejecuta manualmente con `workflow_dispatch`), compila `bundleRelease`, sube a Play Console (`internal`), crea el tag y publica el GitHub Release con el `.aab`.
  - Protegido `play-service-account.json` y `*-service-account*.json` en `.gitignore` y creada la guía `GUIA_CI_PLAY_CONSOLE.md`.
- **Comprobaciones**:
  - `bash -n scripts/build-android.sh`: OK.
  - `node --check scripts/upload-play-console.mjs` y `--help`: OK.
  - Ejecución real en GitHub Actions (`4cf99e9`): OK — compiló AAB firmado `v3.0.0 (versionCode 10)`, subió a Play Console (`internal`) y creó el Release/tag en GitHub.
- **Siguiente paso**:
  - En Google Play Console, actualizar *Contenido de la app → Anuncios → No* y enviar los cambios a revisión desde *Resumen de publicación* / promover a producción cuando pase pruebas internas.

## 2026-12-13 — Retiro completo del SDK de AdMob para publicación libre de anuncios (Política de Familias)
- **Cambios realizados**:
  - Desinstalado `react-native-google-mobile-ads` de `package.json` (`pnpm remove react-native-google-mobile-ads`).
  - Eliminada la configuración de AdMob en `app.json` y los `<meta-data>` de `com.google.android.gms.ads.*` en `android/app/src/main/AndroidManifest.xml`.
  - Convertidos `src/utils/ads.ts`, `src/utils/useRewardedAd.ts` y `src/ui/components/AdBanner.tsx` a implementaciones *no-op* sin imports del SDK, y eliminada la llamada a `initializeAds()` en `src/app/App.tsx`.
  - Eliminado el mock de `react-native-google-mobile-ads` en `jest.setup.js` y actualizados `__tests__/ui/AdBanner.test.tsx` y `__tests__/utils/ads.test.ts`.
- **Comprobaciones**:
  - Búsqueda de referencias (`google-mobile-ads`, `ca-app-pub`, `com.google.android.gms.ads`): cero referencias activas en código, manifiesto y configuración.
  - `npx tsc --noEmit`: OK.
  - `pnpm test --watchAll=false --watchman=false`: OK (16 suites, 54 tests pasando).
  - Compilación limpia de APK/AAB (`--clean`): pendiente (requerida para purgar artefactos CMake/codegen previos de `RNGoogleMobileAdsSpec`).
- **Siguiente paso**:
  - Compilar con limpieza (`pnpm run android:apk --clean --arm64` o `pnpm run android:aab --clean`) y actualizar la declaración en Google Play Console (*Contenido de la app → Anuncios → No*).

## 2026-12-13 — BuildType `staging` + Script de compilación Android (`scripts/build-android.sh`)
- **Cambios realizados**:
  - Agregado `buildType` `staging` en `android/app/build.gradle` (`initWith release`, `signingConfig signingConfigs.debug`, `matchingFallbacks = ['release']`, `applicationIdSuffix ".staging"`) + `android/app/src/staging/res/values/strings.xml` (`KidsMathApp (Test)`), permitiendo generar APKs standalone sin Metro y sin exigir el keystore de producción.
  - Configurado `babel.config.js` para inyectar `__USE_TEST_ADS__` desde `USE_TEST_ADS` con invalidación automática de caché, y actualizado `src/utils/ads.ts` (`shouldUseTestAds = __DEV__ || __USE_TEST_ADS__`) para usar `TestIds` de AdMob en `staging` y los IDs reales en `release`.
  - Creado/actualizado `scripts/build-android.sh` (ejecutable, compatible con Bash 3.2+ en macOS) con:
    - `apk`: compila `USE_TEST_ADS=true ./gradlew assembleStaging` → `app-staging.apk` (soporta `--arm64`, `--install`, `--device <id>`, `--release` opcional).
    - `aab`: valida las 4 propiedades de firma (`MYAPP_UPLOAD_*`) y existencia del `.keystore`, luego compila `USE_TEST_ADS=false ./gradlew bundleRelease` → `app-release.aab`.
    - `--clean`: dentro de `android/`, ejecuta `rm -rf app/.cxx app/build .gradle` seguido de `./gradlew clean`.
    - `--skip-checks`: permite omitir `tsc --noEmit` y `jest`.
  - Agregados atajos `android:apk` y `android:aab` en `package.json`.
- **Comprobaciones**:
  - `bash -n scripts/build-android.sh`: OK.
  - Transformación Babel de `src/utils/ads.ts`: verificado `var shouldUseTestAds=__DEV__||true` con `USE_TEST_ADS=true` y `var shouldUseTestAds=__DEV__||false` con `USE_TEST_ADS=false`.
  - `npx tsc --noEmit`: OK.
  - `pnpm test --watchAll=false --watchman=false`: OK (16 suites, 54 tests pasando).
  - Compilación real `assembleStaging` e instalación en dispositivo físico: pendiente (listo para ejecutar por el usuario).
- **Siguiente paso**:
  - Ejecutar `pnpm run android:apk --arm64 --install --device R5CX5016XWE` y probar la app standalone (incluyendo fichas PDF y anuncios de prueba).

## 2026-12-12 — Generador de fichas imprimibles en PDF (`src/features/worksheet/`)
- **Cambios realizados**:
  - Verificada compatibilidad con RN 0.83 (New Architecture): se eligió `pdf-lib` (`^1.17.1`, 100% JS puro) + `react-native-share` (`^12.3.1`, TurboModule compatible con Android API 30+ via `useInternalStorage: true`), evitando `react-native-html-to-pdf` (legacy bridge).
  - Creada la feature completa `src/features/worksheet/`:
    - `domain/`: `worksheetModels.ts`, `generateWorksheet.ts` (distribución multi-categoría + sanitización WinAnsi) y `buildWorksheetPdf.ts` (PDF A4 con banner KidsMath, grid de 2 columnas, formato vertical para 3 cifras, casillas para comparación, paginación automática y página final opcional de solucionario).
    - `data/`: `pdfWorksheetService.ts` y composición `dependencies.ts`.
    - `presentation/`: `WorksheetScreen.tsx`, `useWorksheetScreen.ts` y `WorksheetPreviewCard.tsx`.
  - Conectado en `src/app/navigation/AppNavigator.tsx` (`Worksheet`) y botón de acceso directo (`FileDown`) en `HomeHeader.tsx`.
  - Añadido mock de `react-native-share` en `jest.setup.js` y 5 tests unitarios (con verificación real de PDFs generados) en `__tests__/features/worksheet/worksheet.test.ts`.
- **Comprobaciones**:
  - `npx tsc --noEmit`: OK (sin errores).
  - `npm test -- --watchAll=false --watchman=false`: OK (16 suites, 54 tests pasando).
  - Recompilación nativa (por `react-native-share`) y prueba real de compartir PDF en dispositivo/emulador: pendiente.
- **Siguiente paso**:
  - Recompilar Android (`pnpm android`) o iOS (`cd ios && pod install` + rebuild) para enlazar `react-native-share` y probar generar/compartir una ficha por WhatsApp/Drive/Correo.
