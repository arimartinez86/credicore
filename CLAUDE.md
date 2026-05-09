# Credicore — Contexto Principal

Motor de créditos personales y BNPL construido para fintech.

## Stack

- **Backend**: Node.js 20 + TypeScript + Fastify v4 + Prisma + PostgreSQL
- **Frontend BO**: React 19 + TypeScript + TanStack Query + React Router + Axios
- **Tests**: Playwright (E2E browser + API REST)
- **Package manager**: pnpm

## Convenciones

- **Idioma**: español rioplatense
- **Montos**: SIEMPRE `Decimal` (decimal.js), NUNCA `number` o `float`
- **API responses**:
  - Tasas: string 4 decimales en % (`"85.0000"`)
  - Montos: string 2 decimales (`"100000.00"`)
- **DB**: `NUMERIC(18,4)` para todo lo financiero
- **Commits**: tipo(scope): descripción + Co-authored-by trailer

## Deploy

- `git push main` → Railway deploya backend + Vercel deploya BO automáticamente
- Pre-push hook incrementa versión en `bo/src/version.ts`
- No existe entorno local activo

## Documentación

Ver `HANDOFF.md` para detalles técnicos, APIs, tests y errores conocidos.
