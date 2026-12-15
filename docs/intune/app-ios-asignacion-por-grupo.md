# Aplicación iOS asignada por grupo de seguridad — Intune

**Fecha:** 07/10/2026 · **Tenant:** dasolutionscorp.com · **Estado:** configurado; inscripción del dispositivo pendiente

## Contexto

Primer caso práctico de gestión de aplicaciones móviles: publicar una aplicación de productividad de la App Store para los usuarios autorizados de la organización, controlando quién la ve en el Portal de empresa.

## Qué se hizo

1. **Aplicación de la tienda iOS añadida en Intune** con los metadatos completos: versión mínima iOS 18.0, categoría Productividad, marcada como destacada, URL de información y de privacidad, y propietario «IT — DA Solutions Corp».
2. **Grupo de seguridad de Entra ID** creado para los usuarios autorizados a usar la aplicación.
3. **Asignación al grupo como «Disponible para dispositivos inscritos»**: la aplicación aparece en el Portal de empresa y el usuario decide cuándo instalarla.

## Por qué y para qué

- **Por qué por grupo:** asignar a grupos y no a usuarios sueltos hace que dar o quitar acceso sea cuestión de añadir o quitar un miembro, y deja claro quién tiene qué.
- **Por qué «Disponible» y no «Obligatoria»:** es una herramienta opcional; no tiene sentido instalarla a la fuerza.
- **Para qué:** practicar el ciclo completo de aplicaciones gestionadas (añadir, describir, asignar y publicar) que se usa en cualquier despliegue de Intune.

## Pendiente

1. Crear y subir el **certificado push MDM de Apple**, imprescindible para inscribir dispositivos iOS/iPadOS (caduca cada año y hay que renovarlo).
2. **Inscribir el iPhone** y comprobar que la aplicación aparece en el Portal de empresa.
3. Añadir una directiva de cumplimiento para el dispositivo inscrito.

## Fuentes

- [Obtener un certificado push MDM de Apple](https://learn.microsoft.com/intune/device-enrollment/apple/create-mdm-push-certificate)
- [Guía de inscripción de dispositivos Apple en Intune](https://learn.microsoft.com/intune/device-enrollment/apple/guide-ios-ipados)
