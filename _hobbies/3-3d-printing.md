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
- src: /images/3dprint/apple-phone-tv.jpg
  alt: Apple-shaped phone stand
- src: /images/3dprint/bills-coaster-chain.jpg
  alt: Buffalo Bills coaster and chain
- src: /images/3dprint/hello-kitty-tray.jpg
  alt: Hello Kitty trinket tray
- src: /images/3dprint/printing-in-progress.jpg
  alt: A print in progress
originals:
- src: /images/3dprint/ring-tray.jpg
  alt: Plaid ring tray
- src: /images/3dprint/moon-box.jpg
  alt: Crescent moon jewelry box
  crop: center 85%
# Screenshot of the AI-assisted modeling process; leave empty to hide it.
ai_screenshot:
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
    <div class="col-6 col-md-4 mb-3">
        <a href="{{ photo.src | relative_url }}" target="_blank">
            <img src="{{ photo.src | relative_url }}" class="rounded" alt="{{ photo.alt }}" loading="lazy"{% if photo.crop %} style="object-position: {{ photo.crop }};"{% endif %}>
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
    {% if page.ai_screenshot %}
    <div class="col-12 mb-3">
        <a href="{{ page.ai_screenshot | relative_url }}" target="_blank">
            <img src="{{ page.ai_screenshot | relative_url }}" class="rounded w-100" alt="Modeling a design with AI tools" loading="lazy" style="aspect-ratio: auto;">
        </a>
    </div>
    {% endif %}
</div>
