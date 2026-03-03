# Asset Architecture

This project separates runtime assets from raw uploads:

- `public/brand/`: brand assets used by the app UI.
- `public/logos/`: federation and partner logo assets rendered in pages/components.
- `public/events/highlights/`: event cover images used in cards/bento sections.
- `public/events/capturas/`: event capture gallery images.
- `public/sponsors/`: sponsor/partner media used in sponsor sections.
- `assets/images/raw-uploads/`: source files uploaded manually (not used directly by routes).

## Rules

1. Do not keep image files in repository root.
2. Runtime images must live under `public/` and be referenced with absolute web paths (for example `/events/highlights/file.jpg`).
3. Keep raw/unprocessed files under `assets/images/raw-uploads/`.
4. Use kebab-case filenames for new runtime assets.
5. If an asset is replaced but keeps the same path, use version query params in code when cache busting is needed (for example `logo.png?v=20260303`).
