# Copia mensual de Gmail y Drive con la API de Google Vault (Apps Script)

> **Estado: retirado (09/12/2026).** Se conserva como referencia técnica y por lo que enseñó. No está en uso en el laboratorio.

## Qué hace

Un proyecto de Google Apps Script que, el día 1 de cada mes, crea en Google Vault una exportación del Gmail (formato MBOX) y del Drive de una cuenta, y avisa por correo cuando la exportación termina o falla. Un programa en el Mac se encargaba después de descargar la exportación, cifrarla y guardarla en nubes personales fuera del Workspace.

| Función | Qué hace | Cuándo se ejecuta |
|---|---|---|
| `crearExportacionMensual()` | Crea (o reutiliza) el asunto de Vault y lanza las exportaciones de Gmail y Drive | Día 1 de cada mes, 3:00 |
| `revisarExportaciones()` | Consulta el estado de las exportaciones y avisa por correo al terminar o si fallan | Cada 6 horas |
| `instalarActivadores()` | Borra los activadores del proyecto y crea los dos anteriores | Una sola vez, a mano |

## Por qué se hizo

- La exportación de datos de la consola de administración no se puede programar en la edición Enterprise Standard.
- La API de Google Vault sí permite crear exportaciones de forma automatizada, y Vault ya está incluido en la licencia.
- Objetivo: tener una copia mensual que se haga sola y quede fuera del Workspace.

## Requisitos

1. Un **proyecto de Google Cloud propio, sin cuenta de facturación** (así no puede generar cargos), con **solo** la API de Google Vault habilitada.
2. Pantalla de consentimiento OAuth de tipo **Interno** (solo la organización).
3. El proyecto de Apps Script vinculado a ese proyecto de Cloud: Apps Script → Configuración del proyecto → Proyecto de Google Cloud Platform (GCP) → Cambiar proyecto.
4. Una cuenta con privilegios de Vault para crear asuntos y exportaciones.

Por qué hace falta el proyecto de Cloud propio: Vault no está disponible como servicio avanzado de Apps Script, así que el script llama a la API REST con `UrlFetchApp` y el token OAuth del propio script (`ScriptApp.getOAuthToken()`).

## Archivos

- [`appsscript.json`](appsscript.json): manifiesto con los permisos mínimos: Vault (`ediscovery`), llamadas externas, envío de correo y gestión de activadores.
- [`Codigo.gs`](Codigo.gs): el script. Cambia `CONFIG.CUENTA` y `CONFIG.AVISOS` por tus cuentas.

## Por qué se retiró: lo que salió mal y lo que enseña

1. **El alcance de Drive era demasiado amplio.** La primera versión exportaba todo lo que la cuenta *puede ver* en Drive, no solo lo suyo: 43 GB y más de 22.000 elementos, frente a 65 MB de Gmail. Se corrigió restringiendo la búsqueda a los archivos propios (`terms: 'owner:<cuenta>'`, `includeSharedDrives: false`). Es la versión publicada aquí.
2. **Integridad de la descarga.** Google guarda algunos archivos de la exportación comprimidos (gzip) y su MD5 corresponde a los bytes comprimidos. Para verificar la integridad hay que pedir los bytes tal como están guardados (`Accept-Encoding: gzip`), comprobar el MD5 y descomprimir después.
3. **Nombres únicos.** Vault no admite dos exportaciones con el mismo nombre en un asunto, por eso cada nombre lleva fecha y hora.
4. **Decisión final:** tras el error de alcance se pidió dejarlo todo como estaba. Se eliminaron los activadores, el proyecto de Apps Script, el asunto de Vault con sus exportaciones, el proyecto de Google Cloud y la parte del Mac. La conservación indefinida de Vault y la exportación manual de continuidad no se tocaron.

## Qué no incluye

- El programa del Mac (descarga, verificación, cifrado AES-256 y copia a las nubes) no se publica: se eliminó con la retirada y no se conserva su versión final.
- Cuentas reales, identificadores del proyecto de Google Cloud y credenciales OAuth.

## Fuentes

- [Google Vault API — matters.exports](https://developers.google.com/vault/reference/rest/v1/matters.exports)
- [Apps Script — servicios avanzados de Google](https://developers.google.com/apps-script/guides/services/advanced)
