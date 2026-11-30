# joinfedisport.org

The website about Fedisport: what it is, the servers in the network, how to run one.
Made with [Hugo](https://gohugo.io); pages are Markdown in `content/`, the landing page
is `layouts/index.html`, styles `assets/css/site.css`.

```sh
docker run --rm -it -v $PWD:/src -p 1313:1313 ghcr.io/gohugoio/hugo:v0.139.4 server --bind 0.0.0.0
```

Links (docs, Discord, donations) are in `hugo.toml` → `[params]`. Every push to main
builds `ghcr.io/oculos/joinfedisport` (nginx, no access log); the cluster serves it.

Suggestions and fixes welcome as pull requests.
