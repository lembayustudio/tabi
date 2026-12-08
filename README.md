# Tabi v1.3.4
Static mobile-first PWA. No runtime dependencies, external API, analytics or backend.

Serve this folder over HTTPS or localhost (e.g. `python -m http.server 8000`). Do not open index.html as file://. GitHub Pages: upload contents of this folder to repository root, then Settings > Pages > Deploy from a branch > main / root. All paths are relative. Never upload the private itinerary or backups. GitHub Pages is public.

Open site, import separately delivered itinerary.json on each family device and wait for Offline ready. Android: Install app / Add to Home screen; iPhone: Safari Share > Add to Home Screen. Offline cache applies to app shell; itinerary and user state are stored locally. Google Maps and source links may require internet. Clearing browser storage deletes data; export backups via More > Backup/Restore. No device sync. Status cycles Pending > Done > Skipped > Pending. Prayer times are static, source-labeled. Rate is manual. Original estimates are not combined. No live verification.

Release policy: every shipped app update must bump the public semantic version (patch for fixes and UI refinements, minor for compatible features, major for breaking changes), update the header and Notes version, append a dated changelog entry while retaining release history, update this README, and synchronize the service worker cache name and app cache check in the same commit. Keep the manifest identity and local storage keys stable. Preserve itinerary activity IDs for existing progress. Importing an itinerary replaces current itinerary but retains notes, expenses and status IDs; backup import replaces state after confirmation.

GitHub Pages enabled.
More > Edit details edits existing daily titles and activity details locally; IDs, dates and stored progress remain unchanged. Export a backup before large edits.

iOS standalone uses black-translucent status bar metadata and a red top safe-area strip; actual system bar rendering is device-dependent. Verify on installed iPhone web app.

More > Phrasebook includes 67 Japanese travel phrases in 8 categories, with Malay, romaji and Japanese search, copy and large display. Phrasebook data is bundled locally and precached; no API. Audio pronunciation is not included.

Phrasebook categories use a single horizontally scrollable row, with a partial next-chip cue on mobile.

Interface language: English for general UI, date labels and feedback; Malay for prayer content and phrase meanings. Personal itinerary and notes are not translated.

Upcoming activity card uses a compact editorial layout with contextual icons and full-card navigation.
