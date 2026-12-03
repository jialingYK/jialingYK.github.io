---
title: 3D Printing
show: true
order: 3
# Photos live in /images/3dprint/. `alt` is only read by screen readers;
# `crop` picks which part of the photo the square thumbnail keeps.
photos:
- src: /images/3dprint/hello-kitty-organizer.jpg
  alt: Hello Kitty makeup organizer and brush holder
- src: /images/3dprint/pokeball-pikachu-charmander.jpg
  alt: Poke Ball Pikachu and Charmander
- src: /images/3dprint/ring-tray.jpg
  alt: Plaid ring tray (original design)
- src: /images/3dprint/moon-box.jpg
  alt: Crescent moon jewelry box (original design)
  crop: center 85%
- src: /images/3dprint/apple-phone-tv.jpg
  alt: Apple-shaped phone stand
- src: /images/3dprint/bills-coaster-chain.jpg
  alt: Buffalo Bills coaster and chain
- src: /images/3dprint/hello-kitty-tray.jpg
  alt: Hello Kitty trinket tray
- src: /images/3dprint/printing-in-progress.jpg
  alt: A print in progress
---
<p>
    I recently got a 3D printer and have been printing small, mostly practical things for everyday use.
    Most are community models; the plaid ring tray and the crescent moon jewelry box are my own designs.
</p>
<div class="row print-gallery">
    {% for photo in page.photos %}
    <div class="col-6 col-md-4 col-lg-3 mb-3">
        <a href="{{ photo.src | relative_url }}" target="_blank">
            <img src="{{ photo.src | relative_url }}" class="rounded" alt="{{ photo.alt }}" loading="lazy"{% if photo.crop %} style="object-position: {{ photo.crop }};"{% endif %}>
        </a>
    </div>
    {% endfor %}
</div>
