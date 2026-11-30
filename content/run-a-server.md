---
title: "Run a server"
eyebrow: "For clubs, families, towns"
lede: "A Fedisport server for your running club, your family or your town: you decide who joins and what the rules are, and the data lives where you trust it."
description: "What it takes to run a Fedisport server, and how to start."
---

## What you need

- **A small server.** 4 GB of memory, 2 cores and 20 GB of disk are enough to start; 8 GB,
  4 cores and 40 GB+ on SSD are comfortable. A cheap VPS or a box at home both work.
- **A domain** for the server (say `run.example`) and one for sign-in (`auth.run.example`).
- **A reverse proxy** in front for TLS (nginx, Caddy, Traefik…).
- **Email** (any SMTP account), for password resets and invitations.
- **Docker** (compose), or a Kubernetes cluster.

## Start

```sh
docker run --rm ghcr.io/oculos/fedisport fedisport new-env --domain run.example --name "Run Club" > .env
docker compose up -d
docker compose exec web fedisport invite --note me     # the first account becomes admin
```

The [installation guide](https://docs.fedisport.org/admin/install/) goes through it step
by step: the settings, Keycloak, email, backups and upgrades.

## Then

- **Write your rules and terms.** Fedisport comes with a privacy notice written to follow
  the GDPR; fill in who you are.
- **Choose who can join:** by invitation (the default), anyone can ask and you approve,
  or open sign-ups with a proof-of-work check against bots.
- **Join the Fedisport network** from Admin → Site: hear about releases and security
  fixes, and be listed on [the servers page](/servers/) if you like.
- **Say hello** on [Discord](https://discord.gg/MRva9wBr8S): other admins are there.

## Being a good host

Running a server means looking after people's training data. Keep backups (Fedisport
comes with encrypted ones), upgrade when a security fix is out, and moderate: reports,
blocks and server blocks are built in. Start small, with people you know.
