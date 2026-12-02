# API Sargo Clip — construire depuis la racine du dépôt :
#   docker build -f server/Dockerfile -t sargo-clip-api .
FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /repo
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json tsconfig.base.json ./
COPY packages/api packages/api
COPY server server
RUN pnpm install --frozen-lockfile --filter @sargo/server... \
 && pnpm --filter @sargo/server build \
 && pnpm --filter @sargo/server deploy --prod --legacy /out

FROM node:22-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /out/node_modules ./node_modules
COPY --from=build /out/package.json ./package.json
COPY --from=build /repo/server/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "dist/index.js"]
