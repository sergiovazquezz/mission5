# Podium Picks Landing Page

The landing page for: Pick a Grand Prix from the 2025 season, save your podium prediction, and
reveal the results to see what you got right.

## Use of AI

I used the Codex CLI.

- Add a dark mode using tailwind as well as localStorage and taking into account the users default
  preferences.
- Add a drop down animation to the Track Notes section. Take into account reduced motion
  preferences.

## Autopsy

1. I used the system preference as the default theme and saved manual choices in localStorage. The
   page matches the users system theme on the first visit and remembers their choice after a reload.

2. I used html elements `<details>` and `<summary>` for the track notes. The browser handles
   opening, closing, so there is no React state to manage.
