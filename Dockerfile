# syntax=docker/dockerfile:1

FROM node:22-alpine AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5003

COPY server/package*.json ./server/
RUN npm ci --omit=dev --prefix server

COPY --chown=node:node server/ ./server/
COPY --from=client-build /app/client/dist ./client/dist
RUN chown -R node:node /app/server /app/client

USER node
EXPOSE 5003

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5003) + '/api/health').then(r => { if (!r.ok) process.exit(1); }).catch(() => process.exit(1));"

CMD ["node", "server/src/index.js"]
