FROM node:22-bookworm-slim

RUN corepack enable

WORKDIR /app

# Install dependencies first for better build caching.
# Keep COPY instructions single-source for E2B Dockerfile parsing compatibility.
COPY package.json ./
COPY pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copy project files only; this template does not require build-time compilation.
COPY . .
