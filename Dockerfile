FROM node:24-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY apps ./apps
COPY prisma ./prisma
RUN npm run build && npm prune --omit=dev --ignore-scripts
USER node
EXPOSE 3100
CMD ["node","dist/main.js"]
