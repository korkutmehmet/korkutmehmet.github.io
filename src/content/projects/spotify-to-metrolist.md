---
title: "Spotify → Metrolist Migrator"
description: "A Python tool that moved 56 playlists off Spotify and onto YouTube Music for the Metrolist app: 4,370 of 4,387 tracks matched (99.6%)."
date: "2026-08-19"
draft: false
tags:
  - Python
  - Spotify API
  - YouTube Music
  - ytmusicapi
repoUrl: "https://github.com/korkutmehmet/spotify-to-metrolist"
---

A command-line tool for leaving Spotify without losing years of curated playlists. It pulls every playlist and track from the Spotify API, finds the best match for each song on YouTube Music (by result type and song length), and rebuilds the playlists there, where the Metrolist app picks them up automatically.

## The interesting part: rate limits

Bulk playlist creation looks like abuse to YouTube, so the pipeline is split in two:

1. A public, no-auth **search phase** that best-matches every track and caches the result.
2. A short authenticated **write burst** that creates the playlists from the cache.

Progress is checkpointed, so a rate-limit block or a crash only costs minutes, not the whole run.

I wrote up the whole story, including why I left Spotify, in [the blog post](/blog/spotify-to-metrolist).