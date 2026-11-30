FROM ghcr.io/gohugoio/hugo:v0.139.4 AS build
WORKDIR /src
COPY --chown=hugo:hugo . .
RUN hugo --minify --destination /tmp/public

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /tmp/public /usr/share/nginx/html
EXPOSE 8080
