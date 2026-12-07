# Technical Blueprint

## Purpose and scope
This repository presents Bellbird and publishes user documentation in Brazilian Portuguese, English, and Spanish.

## Site structure
- _config.yml defines Jekyll settings and publication paths.
- _layouts/ and _includes/ provide shared page structure and reusable fragments.
- index.html, en/, and es/ contain localized landing pages.
- manual/ contains user guidance for supported formats and conversion workflows.
- src/css/, src/js/, and src/assets/images/ contain shared styles, interactions, and imagery.
- sitemap.xml supports site discovery.

## Rendering and publication
Jekyll renders the root pages and localized content for the configured Pages branch. There is no separate publishing workflow in this repository. The site describes local document processing and the single-file LaTeX export supported by the application.

## Maintenance
Keep language routes, downloads, manuals, and feature descriptions consistent with the current application release.
