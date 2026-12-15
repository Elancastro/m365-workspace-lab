# Coexistencia Google Workspace + Exchange Online — dasolutionscorp.com

**Fechas:** 27/11/2026 – 03/12/2026 · **Área:** correo

## Contexto

dasolutionscorp.com existe a la vez en **Google Workspace** (plataforma principal, MX hacia Google) y en un tenant de **Microsoft 365 E5 Developer**, donde el dominio está verificado y el usuario tiene buzón de Exchange. Los objetivos eran:

- Mantener la misma dirección de usuario en las dos plataformas.
- Recibir en Gmail también el correo que llega a Exchange (usuarios internos del tenant y remitentes que entregan directamente en Exchange).
- Trabajar como una empresa real que usa los dos entornos a la vez.

## Punto de partida (verificado)

- MX único hacia Google, SPF solo de Google y DKIM de Google de 2048 bits.
- En Microsoft 365 el dominio era **Authoritative** y predeterminado, sin registros de correo de Microsoft en el DNS.

## Intento descartado: relay interno

Se configuró el dominio como **Internal relay** con un conector de salida hacia Google. Para que funcionara había que cambiar la dirección del usuario en Exchange a otro dominio, y eso no cumplía el requisito de conservar la misma dirección.

**Decisión:** se revirtió el mismo día. El dominio volvió a Authoritative y la dirección principal quedó como antes. El conector se dejó desactivado, no eliminado, para futuras pruebas.

## Solución aplicada

1. **Subdominio de enrutamiento** g.dasolutionscorp.com, añadido como dominio secundario en Workspace, con su propio MX hacia Google. El usuario tiene ahí una dirección alternativa.
2. **Regla de transporte en Exchange Online:** todo el correo dirigido al usuario se redirige a esa dirección de enrutamiento. Así llega a Gmail tanto lo que envían los usuarios internos del tenant como lo que entra directamente en Exchange.
3. **Gmail es el único buzón de trabajo.** Outlook se usa solo como cliente conectado a Gmail. La copia de Gmail a Exchange quedó inhabilitada para no duplicar.

## Por qué y para qué

- **Por qué:** dos buzones activos para una misma dirección crean confusión y envíos desde una identidad no autenticada (SPF/DKIM).
- **Para qué:** una única fuente de verdad para el correo, sin perder lo que llega por la plataforma secundaria y sin cambiar la identidad del usuario.

## Lecciones

- Antes de cambiar el tipo de dominio aceptado, comprobar qué efecto tiene sobre las direcciones de los usuarios.
- Un subdominio de enrutamiento separa el transporte de la identidad visible.

## Fuentes

- [Administrar dominios aceptados en Exchange Online](https://learn.microsoft.com/exchange/mail-flow-best-practices/manage-accepted-domains/manage-accepted-domains)
- [Reglas de flujo de correo en Exchange Online](https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/mail-flow-rules)
