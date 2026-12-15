# Auditoría inicial de Entra ID — dasolutionscorp.com

**Fecha:** 10–11/09/2026 · **Tipo:** documentación retroactiva (solo lectura)

## Contexto

Antes de crear directivas propias, se revisó qué había en el tenant y por qué. La regla del laboratorio es **auditar antes de cambiar**: no se configura nada sobre una base que no se entiende.

## Qué se revisó y qué se encontró

### Roles y administradores
- La cuenta de administración diaria solo tiene el rol **Administrador global**, asignado directamente.
- No hay asignaciones aptas (PIM) ni caducadas.
- El aviso «Administrador global y 1 rol más» no indicaba ningún privilegio oculto: en Asignaciones activas solo aparece Administrador global.

### Usuarios
- 18 cuentas en total, todas explicadas:
  - 16 usuarios ficticios que el **Microsoft 365 Developer Program** crea automáticamente en el sandbox instantáneo (con buzones y datos de Teams de ejemplo).
  - La cuenta de administración y la cuenta de emergencia.
- **Conclusión:** no hay cuentas no autorizadas. Los usuarios de ejemplo se mantienen porque sirven para practicar Exchange, Teams y SharePoint con datos.

### Grupos
- 14 grupos en la nube (13 de Microsoft 365, 1 de seguridad, 1 dinámico) y ninguno sincronizado desde local.
- Coinciden con el paquete de datos de ejemplo del sandbox (equipos de Teams de muestra).

### Acceso Condicional
- Solo había 2 directivas de línea base de Microsoft: **Block legacy authentication** y **Phishing-resistant multifactor authentication for admins**.
- Ninguna directiva personalizada.
- Es el punto de partida normal de un tenant nuevo. Estas directivas no sustituyen a las que hay que diseñar según ubicación, dispositivo, aplicación o riesgo.

## Por qué y para qué

- **Por qué:** un administrador que hereda un tenant tiene que conocer su punto de partida (privilegios, identidades y controles) antes de cambiarlo.
- **Para qué:** dejar una línea base documentada con la que comparar los cambios posteriores y detectar cualquier cosa inesperada.

## Siguiente paso derivado

Crear la cuenta de acceso de emergencia antes de diseñar directivas propias: ver [cuenta-emergencia.md](cuenta-emergencia.md).

## Fuentes

- [Directivas de Acceso Condicional administradas por Microsoft](https://learn.microsoft.com/entra/identity/conditional-access/managed-policies)
- [Preguntas frecuentes del Microsoft 365 Developer Program](https://learn.microsoft.com/office/developer-program/microsoft-365-developer-program-faq)
