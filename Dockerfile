FROM node:20-alpine

WORKDIR /app

RUN npm install -g pnpm

COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY prisma ./prisma/
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

RUN npx prisma generate

CMD ["sh", "-c", "npx prisma migrate deploy || true && node dist/index.js"]
