# ANIME STUDIO AI

A local-first 2D anime series production workspace added to Open Generative AI.

## Current phase
Phase 1 provides an /anime-studio dashboard for series creation, a series bible, episode planning, production-stage tracking, and JSON export. Projects are stored in the current browser's local storage.

## Budget and safety
The budget ceiling is $0 CAD. Paid cloud APIs are blocked by default, unverified providers are rejected, and no generation API is called by this phase. Autopilot is intentionally disabled until local generation, hardware checks, and approval controls are implemented.

## Run
Follow the repository's existing setup instructions, then open http://localhost:3000/anime-studio.

## Roadmap
1. Persistent project storage and complete story, character, and location bibles.
2. Scene and shot editor with storyboard asset management.
3. Hardware detection and local image-generation adapters.
4. Local animation/video pipeline, only where compatible hardware is available.
5. Voice, music, sound design, editing, subtitles, and export orchestration.
