---
title: 3D Printing
show: true
order: 3
# `thumb` is a square crop (images/3dprint/thumbs/) framed on the object;
# `src` is the full photo that opens on click. `alt` is only read by screen readers.
photos:
- thumb: /images/3dprint/thumbs/hello-kitty-organizer.jpg
  src: /images/3dprint/hello-kitty-organizer.jpg
  alt: Hello Kitty makeup organizer and brush holder
- thumb: /images/3dprint/thumbs/pikachu.jpg
  src: /images/3dprint/pokeball-pikachu-charmander.jpg
  alt: Poke Ball Pikachu
- thumb: /images/3dprint/thumbs/charmander.jpg
  src: /images/3dprint/pokeball-pikachu-charmander.jpg
  alt: Poke Ball Charmander
- thumb: /images/3dprint/thumbs/apple-phone-tv.jpg
  src: /images/3dprint/apple-phone-tv.jpg
  alt: Apple-shaped phone stand
- thumb: /images/3dprint/thumbs/bills-coaster.jpg
  src: /images/3dprint/bills-coaster-chain.jpg
  alt: Buffalo Bills coaster
- thumb: /images/3dprint/thumbs/bills-chain.jpg
  src: /images/3dprint/bills-coaster-chain.jpg
  alt: Buffalo Bills chain
- thumb: /images/3dprint/thumbs/hello-kitty-tray.jpg
  src: /images/3dprint/hello-kitty-tray.jpg
  alt: Hello Kitty trinket tray
- thumb: /images/3dprint/thumbs/printing-in-progress.jpg
  src: /images/3dprint/printing-in-progress.jpg
  alt: A print in progress
# Original designs are shown larger, from the full photo; `crop` picks which part the square keeps.
originals:
- src: /images/3dprint/ring-tray.jpg
  alt: Plaid ring tray
- src: /images/3dprint/moon-box.jpg
  alt: Crescent moon jewelry box
  crop: center 85%
# Screenshots of the modeling / slicing process, shown below the original designs.
screenshots:
- src: /images/3dprint/blender-ring-tray.jpg
  alt: Ring tray model in Blender
- src: /images/3dprint/bambu-studio-plate.jpg
  alt: Coasters and keychains laid out in Bambu Studio
---
<style>
    /* Kept inline so photos never render at full size, even with a stale cached stylesheet */
    .print-gallery img { display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; }
</style>
<p>
    Lately I&rsquo;ve gotten into 3D printing. Most of what I print are small things for everyday use,
    like organizers, trays, and the occasional gift.
</p>
<div class="row print-gallery">
    {% for photo in page.photos %}
    <div class="col-6 col-md-4 col-lg-3 mb-3">
        <a href="{{ photo.src | relative_url }}" target="_blank">
            <img src="{{ photo.thumb | relative_url }}" class="rounded" alt="{{ photo.alt }}" loading="lazy">
        </a>
    </div>
    {% endfor %}
</div>

<h6 class="mt-3 mb-3">My own designs</h6>
<div class="row print-gallery">
    {% for photo in page.originals %}
    <div class="col-6 mb-3">
        <a href="{{ photo.src | relative_url }}" target="_blank">
            <img src="{{ photo.src | relative_url }}" class="rounded" alt="{{ photo.alt }}" loading="lazy"{% if photo.crop %} style="object-position: {{ photo.crop }};"{% endif %}>
        </a>
    </div>
    {% endfor %}
    {% for shot in page.screenshots %}
    <div class="col-6 mb-3">
        <a href="{{ shot.src | relative_url }}" target="_blank">
            <img src="{{ shot.src | relative_url }}" class="rounded" alt="{{ shot.alt }}" loading="lazy" style="aspect-ratio: 4 / 3;">
        </a>
    </div>
    {% endfor %}
</div>
