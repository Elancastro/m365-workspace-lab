# Hallazgo: directivas de Acceso Condicional tipo CSP — atechnologylabs.com

**Fecha:** 11/09/2026 · **Tipo:** documentación retroactiva · **Estado:** pendiente de revisión

## Contexto

Al comparar los tenants se vio que atechnologylabs.com **no partía limpio**. dasolutionscorp.com solo tenía las 2 directivas base de Microsoft; en cambio, este tenant tenía **9 directivas creadas por un usuario** y ninguna administrada por Microsoft.

## Directivas encontradas

1. Block all legacy sign-ins that don't support MFA
2. Multifactor authentication for Microsoft partners and vendors
3. Reauthentication on signin risk for Microsoft partners and vendors
4. Require MFA and a password change when high-risk users are detected
5. Require MFA for admins
6. Require MFA for external and guest users
7. Require MFA when risky sign-ins are detected
8. Secure password change on high user risk for Microsoft partners
9. Security info registration for Microsoft partners and vendors

## Análisis

Los nombres coinciden con las directivas que Microsoft exige o recomienda a los **partners CSP** (Cloud Solution Provider) que administran clientes desde Partner Center con GDAP. Entre los requisitos obligatorios está exigir MFA a todos los administradores del tenant del partner.

**Hipótesis:** el tenant se configuró con una plantilla que simula un tenant de partner. Encaja con el perfil de DA Solutions Corp como posible proveedor de servicios gestionados (MSP).

## Riesgo detectado

Varias directivas exigen MFA o cambio de contraseña. Si la cuenta de emergencia no está excluida de todas, un incidente podría bloquearla justo cuando se necesita. Primero se corrigió la exclusión en **Require MFA for admins**, por ser la más crítica.

## Pendiente

1. Confirmar si las directivas son intencionadas o vienen heredadas de una plantilla.
2. Revisar las 9 una por una y excluir la cuenta de emergencia de todas las que exijan MFA o cambio de contraseña.
3. Valorar GDAP y Partner Center como área de práctica.

## Por qué y para qué

- **Por qué:** no se puede administrar con seguridad lo que no se entiende; unas directivas heredadas sin revisar son un riesgo de bloqueo y de comportamiento inesperado.
- **Para qué:** convertir un hallazgo en un caso de estudio real de seguridad de partners.

## Fuentes

- [Requisitos de seguridad de Partner Center](https://learn.microsoft.com/partner-center/security/security-requirements)
- [Procedimientos recomendados de seguridad para CSP](https://learn.microsoft.com/partner-center/security/csp-security-best-practices)
- [Administrar cuentas de acceso de emergencia](https://learn.microsoft.com/entra/identity/role-based-access-control/security-emergency-access)
