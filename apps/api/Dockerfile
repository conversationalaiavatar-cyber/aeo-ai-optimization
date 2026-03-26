FROM node:20-alpine AS base
WORKDIR /app
RUN corepack enable

COPY package.json pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN pnpm install --filter @aeo/api... --frozen-lockfile=false

COPY . .
RUN pnpm --filter @aeo/api build

EXPOSE 4000
CMD ["pnpm", "--filter", "@aeo/api", "start"]

