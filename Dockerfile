# syntax=docker/dockerfile:1

# ---- Stage 1: build the static bundle ----
FROM node:24-alpine3.23 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
# Everything VITE_* ends up in the public bundle. Never pass secrets here.
# The browser calls the API with relative /api URLs, proxied by nginx at runtime.
RUN npm run build

# ---- Stage 2: serve with unprivileged nginx (non root, port 8080) ----
FROM nginxinc/nginx-unprivileged:1.30-alpine AS runtime
# Runtime config: nginx renders /etc/nginx/templates/*.template with envsubst at start.
# VITE_API_URL is only used by the Vite dev proxy; in the container use API_UPSTREAM.
# NGINX_RESOLVER: 127.0.0.11 is Docker's DNS; override on other platforms.
ENV API_UPSTREAM=http://api:8000 \
    NGINX_RESOLVER=127.0.0.11
COPY docker/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1
