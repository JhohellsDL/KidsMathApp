# Guía: Agregar un `buildType` `staging` en React Native (Android)

Esta guía documenta cómo configurar un entorno **`staging`** en React Native CLI para generar un **APK de pruebas independiente (standalone)** que:

- **Funciona libre sin Metro** (empaqueta el bundle JS con Hermes, igual que `release`).
- **No requiere el keystore de producción** (firma con `debug.keystore`).
- **Se comporta como entorno de pruebas** (por ejemplo, usa `TestIds` de AdMob en lugar de IDs reales).
- **Convive con la app de producción** en el mismo celular gracias a `applicationIdSuffix ".staging"` y un nombre visible distinto (`App (Test)`).

---

## 1. Agregar `buildTypes.staging` en `android/app/build.gradle`

Dentro de `android { buildTypes { ... } }`, agrega el bloque `staging`:

```groovy
android {
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        staging {
            initWith release
            signingConfig signingConfigs.debug
            matchingFallbacks = ['release']
            applicationIdSuffix ".staging"
            manifestPlaceholders = [usesCleartextTraffic: "false"]
        }
        release {
            signingConfig signingConfigs.release
            minifyEnabled enableProguardInReleaseBuilds
            proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        }
    }
}
```

### ¿Por qué es necesaria cada línea?
| Propiedad | Propósito |
| --- | --- |
| `initWith release` | Hereda la configuración de `release` y hace que React Native empaquete el bundle JS + Hermes (no depende de Metro). |
| `signingConfig signingConfigs.debug` | Firma el APK con `debug.keystore` para no exigir la clave de producción al compilar APKs de prueba. |
| `matchingFallbacks = ['release']` | Permite que librerías nativas de terceros (que solo definen `debug` y `release`) resuelvan contra `release`. |
| `applicationIdSuffix ".staging"` | Cambia el `applicationId` (ej. `com.miapp.staging`) para poder instalarla junto a la versión de producción sin conflictos de firma. |
| `manifestPlaceholders = [usesCleartextTraffic: "false"]` | **Importante en RN moderno:** el plugin de React Native solo inyecta `${usesCleartextTraffic}` automáticamente en `debug` y `release`. Sin esta línea, `:app:processStagingMainManifest` falla al hacer manifest merger. |

---

## 2. Cambiar el nombre e ícono de la app para `staging`

Gradle le da prioridad a cualquier recurso ubicado en `android/app/src/staging/res/` sobre `src/main/res/`.

### 2.1. Nombre visible de la app

Crea el archivo `android/app/src/staging/res/values/strings.xml`:

```xml
<resources>
    <string name="app_name">MiApp (Test)</string>
</resources>
```

> **Nota:** Usa un archivo `strings.xml` dentro de `src/staging/res/values/` en lugar de `resValue "string", "app_name", "..."` en `build.gradle`. Si `app_name` ya existe en `src/main/res/values/strings.xml`, `resValue` provoca un error de **recursos duplicados** al compilar.

### 2.2. Ícono distinto para `staging` (opcional)

Para diferenciar visualmente la app de prueba en el celular, coloca los íconos alternativos dentro de `android/app/src/staging/res/` respetando las mismas carpetas y nombres de archivo de `src/main/res/`:

```text
android/app/src/staging/res/
├── mipmap-anydpi-v26/   (si usas ícono adaptativo, ej. ic_launcher.xml)
├── mipmap-mdpi/
├── mipmap-hdpi/
├── mipmap-xhdpi/
├── mipmap-xxhdpi/
└── mipmap-xxxhdpi/
```

- **Desde Android Studio (más rápido):** clic derecho en `android/app/src/staging/res` → **New → Image Asset**, personaliza el ícono (por ejemplo, otro color de fondo o badge `"TEST"`) y asegúrate de seleccionar **`staging`** en *Source Set*.
- **`release` / `aab`:** no se ve afectado; sigue usando los íconos originales de `src/main/res/`.

---

## 3. Activar modo test en JS (ej. `TestIds` de AdMob) sin librerías extra

En `staging` (`initWith release`), `__DEV__` es `false`. Para que tu código JS sepa que está compilando en modo de prueba (y no use IDs reales de AdMob ni endpoints de producción), puedes inyectar una constante booleana desde `babel.config.js`.

### 3.1. `babel.config.js`

```js
module.exports = function (api) {
  const useTestAds = process.env.USE_TEST_ADS === 'true';
  // Invalida la caché de Babel/Metro automáticamente cuando cambia USE_TEST_ADS
  api.cache.using(() => (useTestAds ? 'test-ads' : 'prod-ads'));

  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: [
      function inlineUseTestAdsPlugin({ types: t }) {
        return {
          visitor: {
            Identifier(path) {
              if (
                path.node.name === '__USE_TEST_ADS__' &&
                !path.isBindingIdentifier() &&
                !(
                  path.parentPath.isMemberExpression() &&
                  path.parent.property === path.node &&
                  !path.parent.computed
                ) &&
                !(
                  path.parentPath.isObjectProperty() &&
                  path.parent.key === path.node &&
                  !path.parent.computed
                )
              ) {
                path.replaceWith(t.booleanLiteral(useTestAds));
              }
            },
          },
        };
      },
    ],
  };
};
```

### 3.2. Uso en TypeScript (ej. `src/utils/ads.ts`)

```ts
declare const __USE_TEST_ADS__: boolean;

const shouldUseTestAds = __DEV__ || __USE_TEST_ADS__;

export const AdConfig = {
  android: {
    banner: shouldUseTestAds ? TestIds.BANNER : 'ca-app-pub-XXXX/BANNER_REAL',
    rewarded: shouldUseTestAds ? TestIds.REWARDED : 'ca-app-pub-XXXX/REWARDED_REAL',
  },
};
```

> **Cuidado:** No envuelvas la constante con `typeof __USE_TEST_ADS__ !== 'undefined'`. En Babel, el operando de `typeof` puede no reemplazarse igual que una expresión directa, haciendo que en tiempo de ejecución `typeof __USE_TEST_ADS__` devuelva `"undefined"` y se ignoren los `TestIds`. Usa directamente `__DEV__ || __USE_TEST_ADS__`.

### Verificación rápida del reemplazo de Babel
Puedes comprobar en segundos que Babel reemplaza correctamente la constante antes de compilar Android:

```bash
USE_TEST_ADS=true node -e "const b=require('@babel/core'); console.log(b.transformFileSync('src/utils/ads.ts').code)" | grep shouldUseTestAds
# Esperado: var shouldUseTestAds=__DEV__||true;

USE_TEST_ADS=false node -e "const b=require('@babel/core'); console.log(b.transformFileSync('src/utils/ads.ts').code)" | grep shouldUseTestAds
# Esperado: var shouldUseTestAds=__DEV__||false;
```

---

## 4. Comandos de compilación y automatización

### Compilación manual

```bash
# APK de prueba standalone (solo arm64 para compilar más rápido)
cd android
USE_TEST_ADS=true ./gradlew assembleStaging -PreactNativeArchitectures=arm64-v8a
# Salida: android/app/build/outputs/apk/staging/app-staging.apk

# AAB de producción para Google Play (todas las arquitecturas, IDs reales)
USE_TEST_ADS=false ./gradlew bundleRelease
# Salida: android/app/build/outputs/bundle/release/app-release.aab
```

### Automatización con script (`scripts/build-android.sh`) y `package.json`

En este proyecto la compilación está encapsulada en `scripts/build-android.sh` con atajos en `package.json`:

```json
{
  "scripts": {
    "android:apk": "bash scripts/build-android.sh apk",
    "android:aab": "bash scripts/build-android.sh aab"
  }
}
```

Ejemplos de uso:

```bash
# APK de prueba rápido (arm64) e instalación directa en un dispositivo específico
pnpm run android:apk --arm64 --install --device <DEVICE_ID>

# APK de prueba con limpieza profunda (rm -rf app/.cxx app/build .gradle && ./gradlew clean)
pnpm run android:apk --clean --arm64

# AAB firmado de producción para Google Play (valida MYAPP_UPLOAD_* y existencia del keystore)
pnpm run android:aab --clean
```

---

## 5. Errores comunes al replicarlo en otro proyecto

1. **`Attribute application@usesCleartextTraffic ... requires a placeholder substitution`**
   - Solución: agregar `manifestPlaceholders = [usesCleartextTraffic: "false"]` en `buildTypes.staging`.
2. **Error de recursos duplicados con `app_name`**
   - Solución: usar `android/app/src/staging/res/values/strings.xml` en vez de `resValue`.
3. **AdMob sigue mostrando anuncios reales en `staging`**
   - Solución: verificar que `api.cache.using(...)` esté en `babel.config.js` y que en TS se use `__DEV__ || __USE_TEST_ADS__` sin `typeof`.
4. **Varios dispositivos conectados al instalar con `adb`**
   - Solución: pasar el serial con `-s`: `adb -s <DEVICE_ID> install -r android/app/build/outputs/apk/staging/app-staging.apk`.
5. **Integraciones nativas que dependen del `applicationId`** (Firebase `google-services.json`, Deep Links, OAuth)
   - Si tu otro proyecto usa Firebase, recuerda registrar también el `applicationId` con sufijo `.staging` en `google-services.json` (o quitar `applicationIdSuffix ".staging"` si prefieres reutilizar exactamente el mismo ID de producción).
