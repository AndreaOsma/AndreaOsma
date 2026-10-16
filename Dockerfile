FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# BuildKit secret: never persisted in a layer or the pushed buildcache (unlike a
# --build-arg, which would leak the token into image/cache history). Optional —
# the site build already falls back gracefully to unauthenticated GitHub API calls
# (60/hour instead of 5000/hour) if this secret isn't provided.
RUN --mount=type=secret,id=github_token \
    GITHUB_TOKEN="$(cat /run/secrets/github_token 2>/dev/null || true)" npm run build

FROM nginx:1.27.5-alpine
# Bust the buildx/registry cache so `apk upgrade` re-runs against the current Alpine
# repo when new OS CVEs are published — otherwise the cached layer (via --cache-from)
# keeps serving stale, still-vulnerable packages and Trivy's image scan blocks the
# deploy (same pattern as soberan's Dockerfile). Bump this date on a Trivy HIGH/CRITICAL.
ARG APK_CACHEBUST=2026-10-07
RUN apk update && apk upgrade --no-cache && echo "apk-cachebust=${APK_CACHEBUST}" >/dev/null
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
