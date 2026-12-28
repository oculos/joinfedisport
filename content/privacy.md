---
title: "Privacy"
eyebrow: "This website"
description: "What joinfedisport.org and api.joinfedisport.org keep."
---

This is about **joinfedisport.org** and the service behind it, **api.joinfedisport.org**,
including connecting Garmin Connect.
Each Fedisport server has its own privacy notice, from the people who run it.

## This website

No cookies, no analytics, no trackers, no third-party fonts or scripts. The server that
delivers these pages keeps no logs of who visits.

## The update check

Every Fedisport server asks api.joinfedisport.org once a day whether a newer version is
out. It sends only the version it runs. Nothing about who asked is kept.

## The Fedisport network

When the admin of a server chooses to join, the network keeps the server's domain, a
contact email (confirmed by a link), whether to list the server on this website, and what
the server's own public NodeInfo says (its name, description, number of people, and
whether it takes sign-ups). The email is used only to tell admins about Fedisport
releases and security fixes, and isn't shared. This is done with the admin's consent
(GDPR art. 6(1)(a)), given when they join.

Leaving deletes all of it: the button in the server's Admin → Site, or the link in any
email from the network. Servers that can't be reached for 60 days are removed.

## Connecting Garmin Connect

People on [fedisport.no](https://fedisport.no) and [fedisport.eu](https://fedisport.eu)
can connect their Garmin Connect account, so that new activities from their Garmin
devices come in by themselves. api.joinfedisport.org receives them from Garmin and
passes them on. Those two servers and this service are run by the same people.

**What is used, and how.** With your consent, given when you connect (GDPR art. 6(1)(a)):

- Your **Garmin connection**: the access tokens Garmin issues, and the user number
  Garmin gives this service for you. Used only to receive your activities and to
  disconnect when you ask. Kept encrypted.
- Your **activities**: the recording (FIT, GPX or TCX file) and what Garmin sends with
  it: name, description, sport, device, start time, duration and distance. Each one is
  kept encrypted only until your Fedisport server has received it, then deleted from
  here. Something your server can't receive is deleted after at most 7 days.

Nothing else from your Garmin account is read: no health, sleep or wellness data. This
service never learns your name, email or Fedisport handle; your server knows you by a
random token.

**Who receives it.**

- **Your Fedisport server** (fedisport.no or fedisport.eu), where the activity becomes
  yours and is shared the way you chose when connecting. What happens there is in that
  server's own privacy notice: [fedisport.no](https://fedisport.no/terms),
  [fedisport.eu](https://fedisport.eu/terms).
- **Hosting:** none. Everything runs on our own servers in our own rack at the
  University of Oslo, in Norway. The university provides space, power and the network
  connection; it doesn't run the servers, and traffic is encrypted until it reaches
  them.
- No one else. Garmin data is **not sold**, not shared with anyone for their own use,
  not used for advertising or profiling, and **not processed by AI systems** or used
  to train, evaluate or improve them.

**Your control.**

- **Disconnect** at any time: in your Fedisport server's Settings → Connected services,
  or in Garmin Connect. Either way the connection is removed at Garmin and everything
  this service held for you is deleted. Deleting your Fedisport account does the same.
- **See, correct, export or delete** your activities on your Fedisport server: edit or
  delete them there, and export them from Settings → Your data. This service holds nothing
  of yours beyond the connection and activities on their way.
- Turning off activity sharing in Garmin Connect pauses the connection: nothing comes
  in until you turn it on again.

## Questions

Ask on [Discord](https://discord.gg/MRva9wBr8S).
