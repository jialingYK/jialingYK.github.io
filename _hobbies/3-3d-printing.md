---
title: 3D Printing
show: true
order: 3
# Photos live in /images/3dprint/. Set `original: true` for models I designed myself.
photos:
- src: /images/3dprint/hello-kitty-organizer.jpg
  caption: Hello Kitty makeup organizer and brush holder
- src: /images/3dprint/pokeball-pikachu-charmander.jpg
  caption: Pok&eacute; Ball Pikachu and Charmander
- src: /images/3dprint/ring-tray.jpg
  caption: Plaid ring tray
- src: /images/3dprint/moon-box.jpg
  caption: Crescent moon jewelry box
  crop: center 85%   # which part of the photo the square thumbnail keeps
- src: /images/3dprint/apple-phone-tv.jpg
  caption: Apple-shaped phone stand, styled as a little TV
- src: /images/3dprint/bills-chain.jpg
  caption: Buffalo Bills chain for game day
- src: /images/3dprint/hello-kitty-tray.jpg
  caption: Hello Kitty trinket tray
- src: /images/3dprint/printing-in-progress.jpg
  caption: On the print bed
---
<p>
    I recently got a 3D printer and have been printing small, mostly practical things for everyday use.
    Some are community models; others I designed and modeled myself.
</p>
<div class="row print-gallery">
    {% for photo in page.photos %}
    <figure class="col-6 col-md-4 col-lg-3 figure mb-3">
        <a href="{{ photo.src | relative_url }}" target="_blank">
            <img src="{{ photo.src | relative_url }}" class="figure-img rounded" alt="{{ photo.caption | strip_html }}" loading="lazy"{% if photo.crop %} style="object-position: {{ photo.crop }};"{% endif %}>
        </a>
        <figcaption class="figure-caption">
            {{ photo.caption }}{% if photo.original %} <span class="text-muted">(original design)</span>{% endif %}
        </figcaption>
    </figure>
    {% endfor %}
</div>
