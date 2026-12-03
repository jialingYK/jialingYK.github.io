---
title: "Side Project: A Music-Inspired World in Unity"
show: true
order: 2
# Screenshots shown inside the "Show screenshots" toggle. Use a new filename when replacing an image.
screenshots:
- src: /images/unity/seaside-overview.jpg
  alt: Overview of the seaside scene in the Unity editor
---
<p>
    I am currently exploring <a href="https://unity.com/" target="_blank">Unity</a> through a small side project:
    a 3D world inspired by artists I love, with a seaside scene, a train journey, and an underground music venue.
</p>
<p class="mb-0">
    Beyond learning scene design and interaction, I see it as a playground for exploring what becomes possible
    where AI, music, games, and VR meet.
</p>

<details class="media-toggle">
    <summary>Show screenshots</summary>
    <div class="row">
        {% for shot in page.screenshots %}
        <div class="col-12 mb-3">
            <a href="{{ shot.src | relative_url }}" target="_blank">
                <img src="{{ shot.src | relative_url }}" class="img-fluid rounded w-100" alt="{{ shot.alt }}" loading="lazy">
            </a>
        </div>
        {% endfor %}
    </div>
</details>
