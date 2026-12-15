# Continuidad: conservación en Vault y exportación de datos — Google Workspace

**Fecha:** 09/12/2026 · **Dominio:** dasolutionscorp.com · **Fase 6:** continuidad

## Contexto

En Google Workspace, si un usuario o un administrador borra un correo o un archivo y se vacía la papelera, el dato desaparece. También puede perderse por un error de configuración o porque alguien entre en la cuenta. Antes de aplicar nada se revisó, en modo de solo lectura, qué conservación, copias y opciones de recuperación había.

## Qué se hizo

1. **Reglas de conservación predeterminadas en Google Vault**, de duración **indefinida** y sin acción de borrado, para **Gmail** y **Drive**. Vault conserva los datos aunque el usuario los elimine.
2. **Exportación completa de los datos de la organización**, como copia de continuidad con fecha.

## Precauciones

- Google advierte que una regla de conservación mal configurada puede **purgar datos de forma irreversible**. Por eso se eligió «indefinida» y no un periodo con borrado al vencer.
- Requisito del responsable: **ningún coste** en Google Cloud ni servicios de pago adicionales.

## Por qué y para qué

- **Por qué:** la papelera no es una copia de seguridad, y Workspace no guarda versiones antiguas indefinidamente por sí solo.
- **Para qué:** poder recuperar correo y archivos tras un borrado accidental o malicioso, y tener una copia completa fuera de la plataforma.

## Pendiente

- Descargar la exportación y guardarla cifrada fuera del ordenador.
- Definir una copia periódica que no genere costes.

## Fuentes

- [Cómo funciona la conservación en Google Vault](https://support.google.com/vault/answer/2990828)
- [Configurar Vault para tu organización](https://support.google.com/vault/answer/2584132)
