---
title: "Seven Nights: A Horror Game You Can Play Here"
show: true
order: 2
# The game lives in /games/seven-nights/. Use a new filename when replacing an image.
screenshots:
- src: /images/seven-nights/lift-mart.webp
  alt: Lift Mart with two players. One sees the customer at the door, the other sees the customer's membership card.
  wide: true
- src: /images/seven-nights/doorway.webp
  alt: A resident in a red raincoat asks to be let into the lift
- src: /images/seven-nights/same-face.webp
  alt: Two identical figures in the hallway. Only one is real.
- src: /images/seven-nights/stare.webp
  alt: A long-necked figure that moves only when nobody is watching
- src: /images/seven-nights/payslip.webp
  alt: A payslip that rates how much each player resembles a mimic
---
<p>
    You run the lift on the night shift in a building that is about to come down. People ask to be let in. Some of them are not people.
    I made this for playing with a friend: each of you sees different clues, so you have to talk.
</p>
<a class="media-hero" href="{{ '/games/seven-nights/' | relative_url }}">
    <picture>
        <source media="(prefers-reduced-motion: reduce)" srcset="{{ '/images/seven-nights/poster.webp' | relative_url }}">
        <img src="{{ '/images/seven-nights/teaser.webp' | relative_url }}" class="img-fluid rounded w-100" width="720" height="480" alt="Clips from the game: the title screen, a stranger at the lift door, and something crawling down the hallway" loading="lazy">
    </picture>
</a>
<p class="mt-3">
    <a class="btn btn-play" href="{{ '/games/seven-nights/?lang=en' | relative_url }}">Play in the browser</a>
    <a class="btn btn-link" href="{{ '/games/seven-nights/?lang=zh' | relative_url }}" lang="zh">玩中文版</a>
</p>
<ul class="mb-2">
    <li><b>Seven Nights</b> is a story in seven short shifts. Check faces, shadows and room numbers, and keep the promises you make.</li>
    <li><b>Hunt night</b> is one shift of nine stops, with things that chase you.</li>
    <li><b>Lift Mart</b> is the silly one: a convenience store in a lift where some of the customers are pretending to be human.</li>
</ul>
<p class="small text-muted mb-0">
    One or two players, with jump scares. You can soften them with the Scares button. Written in C++ with AI coding tools and compiled to WebAssembly. The artwork is AI-generated.
</p>

<details class="media-toggle">
    <summary>Show screenshots</summary>
    <div class="row">
        {% for shot in page.screenshots %}
        <div class="{% if shot.wide %}col-12{% else %}col-md-6{% endif %} mb-3">
            <a href="{{ shot.src | relative_url }}" target="_blank">
                <img src="{{ shot.src | relative_url }}" class="img-fluid rounded w-100" alt="{{ shot.alt }}" loading="lazy">
            </a>
        </div>
        {% endfor %}
    </div>
</details>
