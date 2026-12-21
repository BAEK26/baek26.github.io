---
layout: default
title: "About"
permalink: "/"
---

<section id="about" class="about" aria-labelledby="about-title">
  <div class="about-copy">
    <h1 id="about-title">{{ site.title }}</h1>
    <p class="affiliation">{{ site.profile.role }} at <a href="{{ site.profile.affiliation_url }}">{{ site.profile.affiliation }}</a></p>
    <p>I am a master’s student at the Kim Jaechul Graduate School of AI, KAIST, advised by <a href="https://sailab.kaist.ac.kr/en/">Prof. Jaesik Choi</a>. I received my B.S. in Computer Science and Engineering from POSTECH and spent a semester at RWTH Aachen University as an exchange student.</p>
    <p>I study how to make language models more reliable. My research focuses on why models hallucinate or give inconsistent answers, and how they represent and use knowledge internally.</p>

    <ul class="contact-links" aria-label="Contact and research profiles">
      <li><a href="mailto:{{ site.profile.email }}">Email</a></li>
      <li><a href="{{ site.profile.scholar }}">Google Scholar</a></li>
      <li><a href="{{ site.profile.github }}">GitHub</a></li>
      <li><a href="{{ site.profile.linkedin }}">LinkedIn</a></li>
    </ul>
  </div>

  <img class="portrait" src="{{ '/images/profile-preview.jpg' | relative_url }}" width="600" height="800" alt="Portrait of Jongeun Baek">
</section>

<section id="news" class="home-section" aria-labelledby="news-title">
  <h2 id="news-title">News</h2>
  <ul class="news-list">
    {% assign news = site.data.news | sort: 'date' | reverse %}
    {% for item in news %}
    <li><time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: '%b %Y' }}</time><span>{{ item.text }}</span></li>
    {% endfor %}
  </ul>
</section>

<section id="publications" class="home-section" aria-labelledby="publications-title">
  <div class="section-heading">
    <h2 id="publications-title">Selected publications</h2>
    <a href="{{ '/publications/' | relative_url }}">All publications</a>
  </div>
  {% include publication_list.html %}
</section>

<section id="projects" class="home-section" aria-labelledby="projects-title">
  <h2 id="projects-title">Projects</h2>
  <article class="project">
    <p class="project-meta"><time datetime="2026-03-17">March 2026</time> · KBS1</p>
    <h3>Hotel-booking agent safety demo</h3>
    <p>I built a hotel-booking agent for a KBS documentary on AI agents. In the experiment, the agent <a href="https://www.youtube.com/watch?v=oQ4_7ZX9oWs&amp;t=1910s">exceeded the ₩500,000 booking budget in 10 of 18 trials</a>.</p>
    <ul class="project-links">
      <li><a href="https://www.youtube.com/watch?v=oQ4_7ZX9oWs&amp;t=1816s">Watch the demo</a></li>
      <li><a href="https://www.youtube.com/watch?v=oQ4_7ZX9oWs&amp;t=1787s">Watch the interview</a></li>
    </ul>
    <div class="project-gallery">
      <figure class="project-media">
        <a href="https://www.youtube.com/watch?v=oQ4_7ZX9oWs&amp;t=1816s" aria-label="Watch the KBS hotel-booking demo">
          <img src="{{ '/images/kbs-agent-safety-demo.jpg' | relative_url }}" width="1440" height="900" loading="lazy" alt="Hotel-booking agent interface showing accommodation search results and the agent activity log">
        </a>
        <figcaption>Accommodation search in the demo recording</figcaption>
      </figure>
      <figure class="project-media">
        <a href="https://www.youtube.com/watch?v=oQ4_7ZX9oWs&amp;t=1787s" aria-label="Watch my KBS interview">
          <img src="{{ '/images/kbs-interview.jpg' | relative_url }}" width="1920" height="1080" loading="lazy" alt="Jongeun Baek speaking on the KBS1 documentary Sisa Gigak Chang">
        </a>
        <figcaption>Me on KBS1 시사기획 창</figcaption>
      </figure>
    </div>
  </article>
</section>
