# Marca corporativa en Entra ID, Microsoft 365 y Teams

**Fecha:** 28/10/2026 · **Tenant:** dasolutionscorp.com · **Procedimiento interno:** DAS-PRO-IDC-001

## Contexto

Una página de inicio de sesión con la marca de la empresa ayuda a que los usuarios reconozcan el portal legítimo y detecten antes una página falsa. Además, da una imagen coherente en todos los servicios. Los recursos gráficos están en el repositorio público [dasolutionscorp-brand](https://github.com/Elancastro/dasolutionscorp-brand).

## Qué se hizo

### 1. Inicio de sesión de Entra ID (Personalización de marca de empresa)
- Favicon, imagen de fondo de 1920×1080 y color de fondo #0B2240.
- Plantilla de pantalla completa, sin encabezado.
- Logotipo de banner de 245×36 y logotipos cuadrados de 240×240.
- Sugerencia de usuario con el formato nombre@dasolutionscorp.com y texto corporativo.
- **Verificado** abriendo el portal de aplicaciones con el dominio como pista de inicio de sesión.

### 2. Tema de Microsoft 365 (Configuración de la organización › Perfil › Temas personalizados)
- Logotipo predeterminado con texto dorado (menos de 10 KB) y logotipo alternativo para el modo oscuro, servido desde una URL pública HTTPS del repositorio de marca.
- Colores: barra #FFFFFF, texto #0B2240 y acento #8C6A2A.
- Pie de Copilot Chat con la etiqueta «Administrado por».
- Tema bloqueado para que los usuarios no lo cambien.

### 3. Tienda de aplicaciones de Teams (Aplicaciones de Teams › Personalizar tienda)
- Logotipo de 240×60, fondo #0B2240 y texto #FFFFFF.
- Puede tardar hasta 24 horas en verse.

## Accesibilidad

El acento dorado se eligió comprobando antes el contraste con el fondo: **4,99:1**, por encima del 4,5:1 que exige WCAG AA para texto normal.

## Por qué y para qué

- **Por qué:** la marca en el inicio de sesión es una señal de confianza; si falta o cambia, el usuario puede sospechar de una página falsa.
- **Para qué:** una identidad visual coherente en Entra ID, Microsoft 365 y Teams, documentada en un procedimiento controlado.

## Fuentes

- [Configurar la marca de empresa en Microsoft Entra ID](https://learn.microsoft.com/entra/fundamentals/how-to-customize-branding)
- [Personalizar el tema de Microsoft 365](https://learn.microsoft.com/microsoft-365/admin/setup/customize-your-organization-theme)
- [Personalizar la tienda de aplicaciones de Teams](https://learn.microsoft.com/microsoftteams/customize-your-app-store)
