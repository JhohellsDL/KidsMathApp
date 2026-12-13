# Guía de CI/CD Android y Subida Automática a Google Play Console

Este proyecto permite subir el `.aab` directamente al track **Prueba interna (`internal`)** de Google Play Console de dos formas:
1. **Local** desde tu Mac con `pnpm run android:aab --clean --upload`.
2. **Automático en GitHub Actions** al hacer merge/push a `main` con una versión nueva (`versionName` sin tag previo en GitHub), creando además el **tag `v<versionName>`** y el **GitHub Release** con el `.aab` adjunto.

---

## 1. Crear la Cuenta de Servicio en Google Cloud + Play Console (una sola vez)

1. Entra a [Google Cloud Console](https://console.cloud.google.com/) y selecciona (o crea) un proyecto.
2. En **APIs y servicios → Biblioteca**, busca y habilita **Google Play Android Developer API**.
3. En **IAM y administración → Cuentas de servicio**, haz clic en **Crear cuenta de servicio**:
   - Nombre: `kidsmathapp-play-uploader`
   - Crea la cuenta y luego entra a la pestaña **Claves → Agregar clave → Crear clave nueva → JSON**.
   - Se descargará un archivo `.json`. Guárdalo en un lugar seguro (nunca lo subas a Git; `.gitignore` ya ignora `play-service-account.json` y `*-service-account*.json`).
4. Copia el correo de la cuenta de servicio (`kidsmathapp-play-uploader@<tu-proyecto>.iam.gserviceaccount.com`).
5. Entra a **Google Play Console → Usuarios y permisos → Invitar nuevos usuarios**:
   - Pega el correo de la cuenta de servicio.
   - En **Permisos de aplicación**, selecciona **KidsMathApp** y activa:
     - **Ver información de la app y descargar informes globales**
     - **Lanzar en pistas de prueba** (y *Lanzar en producción* solo si más adelante quieres subir directo a producción)
     - **Administrar pistas de prueba y editar listas de verificadores**
   - Guarda los cambios.

---

## 2. Configurar Secrets en GitHub (para CI/CD automático)

En tu repositorio de GitHub ve a **Settings → Secrets and variables → Actions → New repository secret** y agrega estos 5 secrets:

| Secret | Valor |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | Tu `.keystore` en base64. En macOS ejecuta: `base64 -i android/app/<tu-archivo>.keystore \| tr -d '\n' \| pbcopy` y pégalo |
| `MYAPP_UPLOAD_STORE_PASSWORD` | Contraseña del keystore |
| `MYAPP_UPLOAD_KEY_ALIAS` | Alias de la clave |
| `MYAPP_UPLOAD_KEY_PASSWORD` | Contraseña de la clave |
| `PLAY_SERVICE_ACCOUNT_JSON` | Contenido completo del archivo `.json` descargado en el paso 1 |

---

## 3. Cómo funciona el flujo en GitHub Actions

El workflow vive en `.github/workflows/android-release.yml`:

- **En cada push/merge a `main`**:
  1. Siempre ejecuta `tsc --noEmit` y `pnpm test`.
  2. Lee `versionName` y `versionCode` desde `android/app/build.gradle`.
  3. Comprueba si el tag `v<versionName>` ya existe en GitHub:
     - **Si ya existe**: termina en verde (solo CI, no compila ni sube nada).
     - **Si NO existe**: compila `bundleRelease`, sube el `.aab` a **Prueba interna (`internal`)**, crea el tag `v<versionName>` y publica el **GitHub Release** con el `.aab` adjunto.
- **Para lanzar una nueva versión**:
  1. Sube `versionCode` (obligatorio en Google Play) y `versionName` en `android/app/build.gradle` (por ejemplo `versionCode 10` y `versionName "2.0.2"`).
  2. Haz commit/merge a `main`.
- **Ejecución manual (`workflow_dispatch`)**:
  - Desde la pestaña **Actions → Android CI & Play Console Release → Run workflow** puedes elegir el track (`internal`, `alpha`, `beta`), marcar `draft` si tu app aún está en borrador en Play Console, o activar `skip_upload` para probar solo la compilación del `.aab`.

---

## 4. Uso local (opcional)

1. Guarda el JSON en `android/play-service-account.json` (ignorado por Git).
2. Agrega en tu `.env` o `android/local.properties`:
   ```properties
   PLAY_SERVICE_ACCOUNT_JSON=android/play-service-account.json
   ```
3. Compila y sube en un solo comando:
   ```bash
   pnpm run android:aab --clean --upload
   ```
   También soporta `--track alpha|beta` y `--draft`.
