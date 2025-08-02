FROM node:22-alpine AS base

FROM base AS build
WORKDIR /app
COPY nest-cli.json package*.json tsconfig*.json ./
RUN npm ci --ignore-scripts
COPY ./src ./src
RUN npm run build

FROM base
WORKDIR /app
ENV NODE_ENV=production
COPY .env ./.env
COPY --chown=root:root --chmod=755 --from=build /app/dist ./dist
COPY --chown=root:root --chmod=755 --from=build /app/node_modules ./node_modules
USER node

CMD ["node", "dist/main.js"]