# syntax=docker/dockerfile:1

# Debian slim: glibc so prebuilt native deps (sharp/libvips, swc, esbuild) work,
# and it matches the Node 20 ubuntu-latest runner in .github/workflows/pages.yml.
# ---- shared install base ----
FROM node:20-bookworm-slim AS base
WORKDIR /app
COPY package.json yarn.lock ./
RUN --mount=type=cache,target=/usr/local/share/.cache/yarn \
    yarn install --frozen-lockfile

# ---- dev: hot-reload server (source is bind-mounted at run time) ----
FROM base AS dev
COPY . .
EXPOSE 3000
CMD ["yarn", "start", "--host", "0.0.0.0", "--port", "3000"]

# ---- build: static output, reuses the existing deploy script ----
FROM base AS build
COPY . .
RUN ./deploy

# ---- serve: static files via nginx (musl is fine here, nothing native runs) ----
FROM nginx:1.27-alpine AS serve
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
