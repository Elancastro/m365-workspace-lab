# Laboratorio Microsoft 365 E5 + Google Workspace — DA Solutions Corp

Documentación pública de un laboratorio real de administración de sistemas: **4 tenants de Microsoft 365 E5 (Developer Program) con Entra ID P2** y **Google Workspace**, gestionados como si fueran el entorno de producción de una pequeña empresa.

Cada documento explica **qué se hizo, por qué y para qué**, con el resultado y las fuentes oficiales. También se documentan las decisiones de **no aplicar** algo o de revertirlo, porque forman parte del criterio de un administrador.

> Autor: **Elmer Castro (Elan)** · Técnico de soporte IT N2 · Madrid
> [LinkedIn](https://www.linkedin.com/in/elancastro) · [Perfil de GitHub](https://github.com/Elancastro)

## Entornos

| Dominio | Plataforma principal | Uso en el laboratorio |
|---|---|---|
| dasolutionscorp.com | Google Workspace + Microsoft 365 | Entorno corporativo dual: correo, identidad, seguridad y marca |
| atechnologylabs.com | Microsoft 365 | Escenario tipo partner (CSP) con Acceso Condicional preexistente |
| campusdev.org | Microsoft 365 | Sandbox para políticas experimentales (Acceso Condicional propio) |
| datadigitallab.com | Microsoft 365 | Desarrollo con Microsoft Graph y registro de aplicaciones |

Más detalle en [docs/00-arquitectura.md](docs/00-arquitectura.md).

## Índice

**Identidad (Entra ID)**
- [Auditoría inicial: roles, usuarios, grupos y Acceso Condicional](docs/identidad/auditoria-inicial-entra.md)
- [Cuentas de acceso de emergencia (break-glass)](docs/identidad/cuenta-emergencia.md)
- [Hallazgo: directivas de Acceso Condicional tipo CSP](docs/identidad/hallazgo-ca-tipo-csp.md)

**Correo**
- [Coexistencia Google Workspace + Exchange Online](docs/correo/coexistencia-workspace-exchange.md)
- [SPF, DKIM y DMARC: de p=none a cuarentena gradual](docs/correo/spf-dkim-dmarc.md)
- [Interoperabilidad de calendarios: evaluada y no aplicada](docs/correo/calendar-interop-no-aplicado.md)

**Google Workspace**
- [Seguridad de cuentas y verificación en dos pasos](docs/workspace/seguridad-cuentas-2sv.md)
- [Alertas y monitorización](docs/workspace/alertas-monitorizacion.md)
- [Continuidad: conservación en Vault y exportación](docs/workspace/continuidad-vault.md)

**Dispositivos (Intune)**
- [Aplicación iOS asignada por grupo de seguridad](docs/intune/app-ios-asignacion-por-grupo.md)

**Marca corporativa**
- [Personalización de Entra, Microsoft 365 y Teams](docs/marca/branding-entra-m365-teams.md)

**Mantenimiento**
- [Mantener activos los tenants E5 Developer con Microsoft Graph](docs/mantenimiento/keep-alive-microsoft-graph.md)

Lo pendiente está en [ROADMAP.md](ROADMAP.md).

## Método de trabajo

1. **Auditar antes de cambiar:** revisar qué hay y por qué antes de tocar nada.
2. **Verificar en la documentación oficial** (Microsoft Learn, Ayuda de Google Workspace) antes de aplicar.
3. **Registrar cada cambio** con contexto, acción, motivo, finalidad y resultado, según la [plantilla](plantillas/registro-de-cambio.md). El registro completo y privado está en Notion; aquí se publica una versión sin datos sensibles.
4. **No rebajar la seguridad por comodidad:** si una función exige abrir una excepción de seguridad, se evalúa y se documenta la decisión.

## Qué no se publica

Nombres de cuentas administrativas y de emergencia, identificadores de tenant, dominios *.onmicrosoft.com, credenciales, nombres de aplicaciones registradas e informes DMARC en bruto.
