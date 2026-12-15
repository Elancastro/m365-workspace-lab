# Cuentas de acceso de emergencia (break-glass)

**Fecha:** 11/09/2026 (Microsoft 365) y 07–09/12/2026 (Google Workspace) · **Tenant:** dasolutionscorp.com

## Contexto

Si la única cuenta de administración queda bloqueada (fallo de MFA, error en una directiva de Acceso Condicional, pérdida del dispositivo), la organización se queda sin forma de administrar su entorno. Microsoft recomienda tener cuentas de emergencia **solo en la nube**, con rol de **Administrador global asignado de forma permanente**, que no pertenezcan a una persona concreta y que se usen solo en una emergencia.

## Qué se hizo

### Microsoft 365 / Entra ID
1. Se creó una cuenta de emergencia solo en la nube con una contraseña larga generada aleatoriamente, guardada en un gestor de contraseñas fuera del entorno.
2. Se le asignó **Administrador global de forma activa y permanente** desde Privileged Identity Management. No se asignó como apta, porque una cuenta de emergencia tiene que funcionar sin pasos de activación.
3. Se excluyó de la directiva **Phishing-resistant multifactor authentication for admins**.

### Google Workspace
1. Se creó un segundo **superadministrador de emergencia con Cloud Identity Free**, sin licencia de Workspace, en una unidad organizativa propia.
2. Se protegió con llave de acceso y códigos de respaldo guardados fuera del ordenador.

## Hallazgo y corrección

Al revisar las exclusiones de la directiva de MFA para administradores apareció también la **cuenta de administración diaria**. Ocurre cuando la directiva se crea con esa cuenta, para evitar que se bloquee en el momento. Pero deja al administrador habitual sin MFA resistente al phishing.

**Corrección:** se quitó la cuenta diaria de las exclusiones y solo quedó excluida la de emergencia.

## Por qué y para qué

- **Por qué:** es un requisito previo antes de crear directivas de Acceso Condicional propias; un error en una directiva no debe dejar el tenant sin administración.
- **Para qué:** garantizar el acceso de recuperación y, al mismo tiempo, que la cuenta de uso diario quede protegida por la MFA más fuerte.

## Decisión documentada

En Google Workspace, la cuenta de uso diario sigue siendo superadministradora por decisión propia: el riesgo está aceptado y compensado con verificación en dos pasos sin SMS y con alertas de administración ([ver](../workspace/seguridad-cuentas-2sv.md)).

## Pendiente

- Replicar la cuenta de emergencia y la corrección de exclusiones en atechnologylabs.com, campusdev.org y datadigitallab.com.
- Microsoft recomienda **dos** cuentas de emergencia y alertas cada vez que se usen; valorar la segunda cuenta y la alerta de inicio de sesión.
- Comprobar periódicamente (al menos cada 90 días) que la cuenta sigue funcionando.

## Fuentes

- [Administrar cuentas de acceso de emergencia en Microsoft Entra ID](https://learn.microsoft.com/entra/identity/role-based-access-control/security-emergency-access)
- [Directivas de Acceso Condicional administradas por Microsoft](https://learn.microsoft.com/entra/identity/conditional-access/managed-policies)
