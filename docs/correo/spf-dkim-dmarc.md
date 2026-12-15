# SPF, DKIM y DMARC — dasolutionscorp.com

**Fecha:** 07/12/2026 · **Área:** correo · **DNS:** Squarespace

## Contexto

Desde agosto de 2026 el dominio publicaba DMARC en **p=none** (solo observación) y recibía informes agregados. El objetivo era pasar a una política que proteja de verdad el dominio contra la suplantación, sin bloquear correo legítimo. También es un requisito previo para BIMI (logotipo en la bandeja de entrada).

## Análisis

Se revisaron **22 informes DMARC (agosto–diciembre de 2026)** para saber qué servidores envían en nombre del dominio. Además de Google Workspace, apareció **Exchange Online** como remitente legítimo, porque el dominio también está en el tenant de Microsoft 365. Ese correo fallaba la autenticación.

## Opciones valoradas

- **A.** Autorizar solo a Google y dejar que el correo de Exchange falle DMARC.
- **B.** Autorizar también a Microsoft 365 como remitente legítimo. **(elegida)**

## Qué se hizo

1. **SPF:** se añadió `include:spf.protection.outlook.com` junto al include de Google.
2. **DKIM:** se publicaron los dos registros CNAME de Exchange Online y se activó la firma; se mantiene la clave de Google de 2048 bits.
3. **DMARC:** se pasó de `p=none` a `p=quarantine` con `pct=10`, manteniendo los informes agregados.

```
v=DMARC1; p=quarantine; pct=10; rua=mailto:<buzón de informes>
```

## Por qué y para qué

- **Por qué gradual:** Microsoft recomienda empezar en p=none, subir a cuarentena aumentando el porcentaje por fases y terminar en p=reject, para no bloquear correo legítimo.
- **Para qué:** que los servidores de destino traten como sospechoso el correo que suplanta al dominio, y tener datos para decidir cada subida.

## Próximos pasos

- Revisar los informes y subir `pct` por fases (25 → 50 → 75 → 100).
- Pasar a `p=reject` cuando los informes estén limpios.

## Fuentes

- [Configurar DMARC para validar el dominio del remitente](https://learn.microsoft.com/defender-office-365/email-authentication-dmarc-configure)
- [Configurar SPF](https://learn.microsoft.com/defender-office-365/email-authentication-spf-configure)
- [Configurar DKIM](https://learn.microsoft.com/defender-office-365/email-authentication-dkim-configure)
