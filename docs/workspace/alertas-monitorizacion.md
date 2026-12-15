# Alertas y monitorización — Google Workspace

**Fecha:** 09/12/2026 · **Dominio:** dasolutionscorp.com · **Fase 5:** protección y monitorización

## Contexto

Primero se hizo una **auditoría de solo lectura** de la seguridad de Gmail, las reglas de alerta y los controles de API, para proponer solo lo que faltaba. Requisito: que las alertas lleguen a la cuenta de trabajo diaria, sin tener que cambiar de cuenta para verlas.

## Qué se activó

### Reglas de alerta del sistema (con aviso por correo)

| Regla | Qué detecta |
|---|---|
| User granted Admin privilege | Se concede un privilegio de administrador |
| User's Admin privilege revoked | Se retira un privilegio de administrador |
| User deleted | Se elimina un usuario |
| User suspended (by admin) | Un administrador suspende una cuenta |
| Email settings changed | Se cambia la configuración del correo |

Varias de estas reglas vienen desactivadas por defecto. Son las que avisan de cambios de privilegios o de configuración que un atacante haría después de entrar.

### Seguridad de Gmail

- Protección frente a correo **no autenticado** que suplanta dominios.
- Protección frente a **tipos de adjunto anómalos**.

## Qué se dejó sin aplicar (solo informativo)

- **Protección de enlaces para IMAP**.
- **Cerrar la entrega directa en Exchange Online.**

Los dos podían interferir con la coexistencia de correo ya configurada ([ver](../correo/coexistencia-workspace-exchange.md)). Se documentan para revisarlos si cambia la arquitectura.

## Por qué y para qué

- **Por qué:** en una organización con un solo administrador nadie más ve los cambios; las alertas hacen de segundo par de ojos.
- **Para qué:** enterarse enseguida de cualquier cambio de privilegios o de configuración del correo, sea legítimo o no.

## Fuentes

- [Ver y editar reglas definidas por el sistema](https://support.google.com/a/answer/3230421)
