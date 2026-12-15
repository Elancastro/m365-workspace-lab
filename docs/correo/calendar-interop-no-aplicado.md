# Interoperabilidad de calendarios: evaluada y no aplicada

**Fecha:** 03/12/2026 · **Tenant:** dasolutionscorp.com · **Resultado:** no se aplica por decisión de seguridad

## Contexto

Con el correo ya unificado en Gmail ([ver](coexistencia-workspace-exchange.md)), el siguiente paso era que los calendarios de Google Workspace y Microsoft 365 vieran la disponibilidad del otro, como en una empresa que trabaja con las dos plataformas.

## Qué se preparó

La vía que se preparó usa Microsoft Graph: una aplicación registrada en Entra ID y una cuenta de servicio para que Google lea la disponibilidad en Exchange.

## Por qué se detuvo

La aplicación necesitaba un **secreto de cliente** (una contraseña de aplicación). El tenant tiene activada la directiva de aplicaciones de Entra **Bloquear la adición de contraseñas**, que impide crear secretos en las aplicaciones porque son la credencial más fácil de comprometer.

La única forma de seguir era abrir una excepción en esa directiva para esta aplicación.

## Decisión

**No abrir la excepción.** Una función de comodidad no justifica rebajar un control de seguridad de todo el tenant.

**Limpieza:** se eliminaron la aplicación registrada y la cuenta de servicio creadas para la prueba, para no dejar identidades sin uso.

## Por qué y para qué se documenta

- Demuestra que un cambio se puede **evaluar, probar y descartar** dejando el entorno como estaba.
- Deja constancia del motivo, para que nadie vuelva a abrir la excepción más adelante sin saber por qué se rechazó.

## Pendiente

Buscar una vía de interoperabilidad de calendarios **sin secretos de cliente** (por ejemplo, credenciales basadas en certificado) que no requiera rebajar la seguridad.

## Fuentes

- [Restringir el uso de contraseñas en aplicaciones de Microsoft Entra](https://learn.microsoft.com/entra/identity/enterprise-apps/block-password-addition)
- [Configurar restricciones de administración de aplicaciones](https://learn.microsoft.com/entra/identity/enterprise-apps/configure-app-management-policies)
