# Arquitectura del laboratorio

## Visión general

El laboratorio reproduce lo que haría el departamento de sistemas de una pequeña empresa que trabaja **a la vez con Microsoft 365 y con Google Workspace**. Las dos plataformas se tratan como vías paralelas con el mismo nivel de exigencia, cada una con su consola de administración y su ruta de certificación.

- **Microsoft 365 / Azure:** Microsoft 365 admin center, Microsoft Entra admin center, Exchange, Teams, Intune y Azure Portal.
- **Google Workspace:** consola de administración de Google, Gmail, Drive, Vault y alertas.

## Tenants

| Dominio | Suscripción | Papel en el laboratorio |
|---|---|---|
| dasolutionscorp.com | Microsoft 365 E5 Developer + Google Workspace | Entorno corporativo dual. Gmail es el buzón de trabajo; Exchange Online se usa como entorno de pruebas y redirige el correo a Gmail. |
| atechnologylabs.com | Microsoft 365 E5 Developer | Microsoft 365 como plataforma principal. Contiene 9 directivas de Acceso Condicional de tipo partner (CSP) pendientes de revisión. |
| campusdev.org | Microsoft 365 E5 Developer | Sandbox: aquí se prueban las directivas de Acceso Condicional propias antes de llevarlas a otros tenants. |
| datadigitallab.com | Microsoft 365 E5 Developer | Microsoft 365 como plataforma principal. Desarrollo con Microsoft Graph (registro de aplicación con permisos de solo lectura). |

Todos los tenants incluyen **Microsoft Entra ID P2** (Acceso Condicional, Identity Protection y Privileged Identity Management).

En Google Workspace, el dominio principal de la organización es digitalsolutionadvanced.com y dasolutionscorp.com está añadido como dominio secundario.

## DNS

Los dominios están registrados en Squarespace, donde se gestionan los registros MX, SPF, DKIM y DMARC.

## Reglas comunes

- **Línea base de seguridad igual en todos los tenants:** cuenta de acceso de emergencia y exclusiones de MFA correctas. Las pruebas exploratorias se hacen solo donde encajan (campusdev.org).
- **Mantenimiento de las suscripciones de desarrollo:** se renuevan según la actividad de desarrollo detectada por Microsoft; ver [mantenimiento](mantenimiento/keep-alive-microsoft-graph.md).
- **Documentación controlada:** cada cambio se registra con contexto, motivo, finalidad y resultado.
