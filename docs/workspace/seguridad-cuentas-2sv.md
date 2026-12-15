# Seguridad de cuentas y verificación en dos pasos — Google Workspace

**Fechas:** 07–09/12/2026 · **Dominio:** dasolutionscorp.com

## Contexto

Forma parte de la puesta a punto del entorno corporativo en Workspace, que se hizo en seis fases: arquitectura, autenticación del correo, seguridad de cuentas, organización del buzón, protección y continuidad. Este documento es la fase 3.

## Qué se hizo

1. **Superadministrador de emergencia** sin licencia de Workspace (Cloud Identity Free), en una unidad organizativa propia y protegido con llave de acceso y códigos de respaldo guardados fuera del ordenador. Ver [cuentas de emergencia](../identidad/cuenta-emergencia.md).
2. **Verificación en dos pasos sin SMS ni llamada.** Se dejaron solo métodos más resistentes, porque los códigos por SMS o voz se pueden interceptar o desviar con un duplicado de SIM.
3. **Correo de recuperación del administrador** cambiado a una cuenta personal que sí existe y se controla (el anterior apuntaba a una dirección que no existía).
4. **Códigos de respaldo regenerados** y guardados de forma segura.

## Decisión documentada: riesgo aceptado

Google recomienda que los superadministradores usen una cuenta distinta para el trabajo diario. Aquí la cuenta diaria sigue siendo superadministradora, por decisión del responsable del entorno (cambiar de cuenta para cada tarea no compensa en una organización de una persona).

**Medidas que compensan el riesgo:**
- Verificación en dos pasos sin métodos débiles.
- Superadministrador de emergencia independiente.
- Alertas por correo sobre cambios de privilegios y de configuración ([ver](alertas-monitorizacion.md)).

Documentar un riesgo aceptado y sus controles compensatorios es tan importante como aplicar la recomendación.

## Por qué y para qué

- **Por qué:** la cuenta de administración es el objetivo de más valor de una organización; si cae, cae todo.
- **Para qué:** que un robo de contraseña no baste para entrar y que exista una vía de recuperación si se pierde el acceso.

## Fuentes

- [Prácticas recomendadas de seguridad para cuentas de administrador](https://support.google.com/a/answer/9011373)
- [Implementar la verificación en dos pasos](https://support.google.com/a/answer/9176657)
