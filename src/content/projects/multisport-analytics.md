---
title: "Memo's Multisport Analytics"
description: "An interactive D3 dashboard of a decade of my triathlon training: 1,399 swim, bike and run sessions across 22,263 km."
date: "2026-06-15"
draft: false
tags:
  - D3.js
  - Python
  - Pandas
  - Data Visualization
demoUrl: "/multisport"
demoLabel: "Open the dashboard"
---

A personal project that pulls ten years of triathlon training out of Strava and into one explorable interface. It moves past static weekly summaries to show how volume, consistency and pace changed from year to year.

## What it shows

- **Training volume**: annual hours stacked by discipline, so the swim/bike/run balance is visible at a glance.
- **Consistency**: a monthly heatmap from 2015 to 2026. Gaps and streaks jump out immediately.
- **Performance**: running pace and cycling speed, year over year.

Every figure recomputes as you filter by year, month or discipline.

## How it's built

The raw Strava export is aggregated at build time by a small Node script, so only the aggregates ship to the browser: no per-activity rows, notes, weather or gear. The charts are hand-built with D3.