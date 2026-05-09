# Credicore — Handoff Completo

> Motor de créditos personales y BNPL construido desde cero basado en el blueprint del handoff.
> Fecha: 2026-05-09 | Versión: 0.1.0

---

## 1. Qué es esto

**Credicore** es un motor de créditos personales y BNPL para fintech argentino. Tiene dos productos:

- **PP (Préstamo Personal)**: crédito a cuotas fijas para usuarios de app
- **BNPL (Buy Now Pay Later)**: crédito en punto de venta para comercios adheridos

El sistema origina, administra, cobra y reporta. No es la app del usuario final.

---

## 2. Stack completo

| Capa | Tecnología |
|---|---|
| Runtime backend | Node.js 20 + TypeScript strict |
| Framework | Fastify v4 |
| ORM | Prisma |
| DB | PostgreSQL 15 (`NUMERIC(18,4)` para todo lo financiero) |
| Cálculo financiero | decimal.js — **NUNCA** `number`/`float` |
| Package manager | pnpm |
| Frontend BO | React 19 + TypeScript + TanStack Query + React Router + Axios |
| Tests | Playwright (E2E browser + API REST) |
| Email | AWS SES (stub) |
| Mensajería | WIZE (stub) |
| Cobranza | Coinag API Bank (stub) |

---

## 3. Estructura

```
credicore/
├── CLAUDE.md
├── HANDOFF.md
├── prisma/
│   ├── schema.prisma
│   ├── seed.ts
│   └── migrations/
├── src/
│   ├── app.ts
│   ├── index.ts
│   ├── config/env.ts
│   ├── lib/decimal.ts
│   ├── lib/errors.ts
│   ├── middlewares/auth.ts
│   ├── middlewares/roles.ts
│   └── modules/
├── bo/
│   ├── src/
│   │   ├── lib/api.ts
│   │   ├── lib/format.ts
│   │   ├── lib/auth.ts
│   │   ├── lib/toast.ts
│   │   ├── components/Layout.tsx
│   │   └── pages/
│   ├── tests/
│   │   ├── setup/auth.setup.ts
│   │   └── api/
│   └── vite.config.ts
├── Dockerfile
├── docker-compose.yml
├── railway.toml
└── vercel.json
```

---

## 4. Convenciones financieras

| Concepto | Regla |
|---|---|
| Montos | SIEMPRE `Decimal` (decimal.js) |
| TNA en input | En % (85 = 85%) → almacenada 0.8500 |
| API response tasas | String 4 decimales % (`"85.0000"`) |
| API response montos | String 2 decimales (`"100000.00"`) |
| DB | `NUMERIC(18,4)` financiero |
| Mora | Solo capital vencido (no intereses) |

---

## 5. Deploy

- `git push main` → Railway backend + Vercel BO automáticamente
- Pre-push hook incrementa versión en `bo/src/version.ts`
- **No hay entorno local activo** — todo va directo a producción

---

## 6. Preferencias del usuario

- **Idioma**: español rioplatense
- **Commit + push inmediato** después de cambios
- **Respuestas cortas**: sin resumen
- **Sin comentarios obvios en código**
- **Sin features extra**: exactamente lo solicitado

---

*Nuevo proyecto creado 2026-05-09. Listo para continuar desarrollo.*
