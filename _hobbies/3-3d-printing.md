---
title: 3D Printing
show: true
order: 3
# `thumb` is a square crop (images/3dprint/thumbs/) framed on the object;
# `src` is the full photo that opens on click. `alt` is only read by screen readers.
photos:
- thumb: /images/3dprint/thumbs/flower-vase.jpg
  src: /images/3dprint/flower-vase.jpg
  alt: Bouquet of printed orchids, poppy, lily and bellflowers in a faceted vase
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
- thumb: /images/3dprint/thumbs/bills-coaster-2.jpg
  src: /images/3dprint/bills-coaster.jpg
  alt: Buffalo Bills coaster
- thumb: /images/3dprint/thumbs/bills-chain-2.jpg
  src: /images/3dprint/bills-chain.jpg
  alt: Buffalo Bills chain
- thumb: /images/3dprint/thumbs/hello-kitty-tray.jpg
  src: /images/3dprint/hello-kitty-tray.jpg
  alt: Hello Kitty trinket tray
- thumb: /images/3dprint/thumbs/printing-in-progress.jpg
  src: /images/3dprint/printing-in-progress.jpg
  alt: A print in progress
# Original designs: each row pairs the printed photo with its Blender model.
# `crop` picks which part of the photo the square keeps.
# Tip: when replacing an image, use a new filename so browsers don't show a cached old copy.
designs:
- photo: /images/3dprint/ring-tray.jpg
  photo_alt: Plaid ring tray
  model: /images/3dprint/blender-ring-tray.jpg
  model_alt: Ring tray model in Blender
- photo: /images/3dprint/moon-box.jpg
  photo_alt: Crescent moon jewelry box
  photo_crop: center 85%
  model: /images/3dprint/blender-moon-box.jpg
  model_alt: Crescent moon jewelry box model in Blender
---
<style>
    /* Kept inline so photos never render at full size, even with a stale cached stylesheet */
    .print-gallery img { display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; }
</style>
<p class="mb-0">
    Lately I&rsquo;ve gotten into 3D printing. Most of what I print are small things for everyday use,
    like organizers, trays, and the occasional gift.
</p>
<details class="media-toggle">
<summary>Show photos</summary>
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
{% for design in page.designs %}
<div class="row print-gallery align-items-center">
    <div class="col-6 col-md-6 mb-3">
        <a href="{{ design.photo | relative_url }}" target="_blank">
            <img src="{{ design.photo | relative_url }}" class="rounded" alt="{{ design.photo_alt }}" loading="lazy"{% if design.photo_crop %} style="object-position: {{ design.photo_crop }};"{% endif %}>
        </a>
    </div>
    <div class="col-6 col-md-5 mb-3">
        <a href="{{ design.model | relative_url }}" target="_blank">
            <img src="{{ design.model | relative_url }}" class="rounded" alt="{{ design.model_alt }}" loading="lazy">
        </a>
    </div>
</div>
{% endfor %}
</details>
