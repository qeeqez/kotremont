# Design

## Artwork

Use a forest-green to terracotta gradient and references to the site's construction theme. Keep the existing slogan prominent and place the original logo on a light tile for contrast. Use the site's Manrope font and Russian location label. Keep the headline and logo inside the center area for small or cropped previews.

## Asset pipeline

Use `public/og-image.svg` as the source for `public/og-image.png`. The SVG references the adjacent `logo.svg` directly. Render with `rsvg-convert` and Manrope available to Fontconfig. The asset retains its existing URL and dimensions for Open Graph and Twitter metadata.
