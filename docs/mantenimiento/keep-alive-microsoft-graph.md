# Mantener activos los tenants E5 Developer con Microsoft Graph

**Fechas:** desde el 24/11/2026 · **Tenants:** los 4

## Contexto

Las suscripciones del **Microsoft 365 Developer Program** duran como máximo 90 días. Microsoft decide si las renueva de forma automática según la **actividad de desarrollo** que detecta en el tenant; iniciar sesión sin más no basta. Si no se renueva, hay 30 días para migrar datos, otros 30 en los que solo entra el administrador y el día 60 se borra todo.

Perder un tenant supondría perder toda la configuración documentada en este repositorio.

## Qué se hace

### 1. Consultar la fecha real de renovación

Con el Explorador de Graph, iniciando sesión como administrador y con el permiso delegado mínimo **Organization.Read.All**:

```http
GET https://graph.microsoft.com/v1.0/directory/subscriptions
```

La propiedad `nextLifecycleDateTime` indica cuándo pasará la suscripción al siguiente estado si no se renueva.

| Tenant | Próximo ciclo |
|---|---|
| datadigitallab.com | 14/01/2027 |
| atechnologylabs.com | 25/01/2027 |
| dasolutionscorp.com | 30/01/2027 |
| campusdev.org | 02/02/2027 |

### 2. Generar actividad de desarrollo de solo lectura

```http
GET https://graph.microsoft.com/v1.0/me
GET https://graph.microsoft.com/v1.0/organization
GET https://graph.microsoft.com/v1.0/users
GET https://graph.microsoft.com/v1.0/sites
```

- En **datadigitallab.com** hay además una aplicación registrada de un solo tenant, solo con permisos delegados de lectura y consentimiento de administrador, para tener actividad de desarrollo real (registro de aplicación y OAuth).
- En los otros tres se usa solo el Explorador de Graph, sin registrar aplicaciones.

### 3. Calendario de avisos

Una tarea programada avisa cada dos semanas y **15 días antes de cada renovación**. Solo avisa; no entra en los tenants. Cada sesión de mantenimiento se registra en la bitácora.

## Decisiones de diseño

- **Solo lectura:** el mantenimiento no debe cambiar la configuración de los tenants.
- **Mínimo privilegio:** Organization.Read.All es el permiso mínimo que documenta Microsoft para consultar las suscripciones.
- **Nada de tráfico artificial automatizado:** Microsoft no publica qué actividad cuenta, así que se prioriza el uso real de las API.

## Fuentes

- [Preguntas frecuentes del Microsoft 365 Developer Program](https://learn.microsoft.com/office/developer-program/microsoft-365-developer-program-faq)
- [Graph: List subscriptions (directory)](https://learn.microsoft.com/graph/api/directory-list-subscriptions)
