# Hoja de ruta

Trabajo pendiente del laboratorio, tomado de la bitácora. Se actualiza según avanza.

## Identidad (Entra ID)
- [ ] Replicar la cuenta de acceso de emergencia y la corrección de exclusiones de MFA en atechnologylabs.com, campusdev.org y datadigitallab.com.
- [ ] Revisar una por una las 9 directivas tipo CSP de atechnologylabs.com y excluir la cuenta de emergencia de todas las que exijan MFA o cambio de contraseña.
- [ ] Diseñar y probar directivas de Acceso Condicional propias en campusdev.org.
- [ ] Valorar una segunda cuenta de emergencia y una alerta de inicio de sesión, como recomienda Microsoft.

## Auditorías iniciales
- [ ] atechnologylabs.com: SKU, licencias y configuración previa.
- [ ] datadigitallab.com: directivas de Intune, perfiles de cumplimiento y dispositivos existentes.

## Correo
- [ ] DMARC: subir `pct` por fases hasta 100 y después pasar a `p=reject`.
- [ ] Interoperabilidad de calendarios sin secretos de cliente.
- [ ] Estudiar cómo resuelve una empresa formal la coexistencia Workspace + Microsoft 365 (correo, identidad y calendario).

## Google Workspace
- [ ] Descargar la exportación de continuidad y guardarla cifrada fuera del ordenador.
- [ ] Definir una copia periódica sin costes.

## Dispositivos (Intune)
- [ ] Certificado push MDM de Apple.
- [ ] Inscribir el iPhone y verificar la aplicación asignada.

## Marca
- [ ] Probar la marca de empresa en Google Meet (cámara virtual).

## Certificaciones
- [ ] AZ-900 → AZ-104 → AZ-500 → AZ-305 (objetivo: antes de mediados de junio de 2027).
- [ ] Associate Google Workspace Administrator.

## Hecho
- [x] Commits firmados con clave SSH gestionada en 1Password.
- [x] Auditoría inicial de Entra ID en dasolutionscorp.com.
- [x] Cuenta de acceso de emergencia en dasolutionscorp.com (Microsoft 365 y Workspace).
- [x] Coexistencia de correo Workspace + Exchange Online.
- [x] SPF y DKIM de los dos proveedores y DMARC en cuarentena al 10 %.
- [x] Seguridad de cuentas, alertas y conservación en Vault (Workspace).
- [x] Marca corporativa en Entra ID, Microsoft 365 y Teams.
- [x] Mantenimiento de los 4 tenants con Microsoft Graph y avisos programados.
