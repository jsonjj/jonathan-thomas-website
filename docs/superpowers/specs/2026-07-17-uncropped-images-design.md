# Uncropped Portfolio Images

## Goal

Display every portfolio image completely at its original aspect ratio on desktop, tablet, and mobile.

## Root Cause

The source images use 4:3 and 16:9 ratios. Shared CSS currently forces them into 4:5, 16:11, 4:3, and 1:1 frames with `object-fit: cover`. Project hover scaling enlarges images inside overflow-hidden frames, clipping their outer edges even when the frame ratio matches.

## Design

- Let every hero, project, and About image determine its own rendered height from its intrinsic ratio.
- Use `width: 100%` and `height: auto` for all content images.
- Remove forced `aspect-ratio` declarations from image elements.
- Remove `object-fit: cover` from content images.
- Remove project-image hover scaling.
- Keep existing borders, 8px corners, backgrounds, and responsive layout widths.
- Do not crop, stretch, regenerate, or otherwise modify the source image files.

## Responsive Behavior

Images remain full width within their existing grid column. When grids collapse, the complete image scales proportionally to the available mobile width.

## Verification

- Add a regression test asserting that content-image rules use `height: auto` and do not use `object-fit: cover`.
- Confirm all source images remain valid and preserve their intrinsic dimensions.
- Confirm the existing site test suite passes.
- Confirm the CSS parses and the Git diff contains no whitespace errors.
