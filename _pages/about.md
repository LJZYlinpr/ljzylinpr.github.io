---
layout: home
permalink: /
title: ""
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="hero">
  <canvas class="hero__net" id="heroNet" aria-hidden="true"></canvas>
  <div class="hero__text">
    <p class="kicker">PhD Student in Biology &middot; Westlake University</p>
    <h1 class="hero__title">I build <b>interpretable AI</b> for biology, to understand life <b>one cell at a time</b>.</h1>
    <p class="hero__lead">
      Working across virtual-cell modeling, gene regulatory networks, and spatial multi-omics,
      with the goal of turning complex biological measurements into models we can read.
    </p>
    <p class="hero__links">
      <a class="arrow-link" href="/research/">Research <span aria-hidden="true">&rarr;</span></a>
      <a class="quiet" href="mailto:{{ site.author.email }}">Email</a>
      <a class="quiet" href="{{ site.author.googlescholar }}">Google Scholar</a>
      <a class="quiet" href="https://github.com/{{ site.author.github }}">GitHub</a>
    </p>
  </div>
  <pre class="hero__code" id="heroCode" aria-hidden="true"><span class="ln">from Cell import virtual_cell</span>
<span class="ln">from GRN import regulatory_network</span>
<span class="ln">from SpatialOmics import tissue</span>
<span class="ln"></span>
<span class="ln">cell = virtual_cell.load("human")</span>
<span class="ln">state = tissue.measure(cell, omics="spatial")</span>
<span class="ln">network = regulatory_network.infer(state)</span>
<span class="ln">program = network.perturb("gene_x")</span>
<span class="ln"></span>
<span class="ln">if program.keeps_identity():</span>
<span class="ln">    program.explain()  # interpretable AI for biology</span></pre>
</section>

<section class="block" id="about" data-reveal>
  <header class="block__head">
    <p class="kicker">About</p>
    <h2 class="display">Curiosity across disciplines.</h2>
  </header>
  <div class="prose">
    <p>
      I am currently studying Biology at Westlake University and working across computational and experimental life-science settings.
      My training bridges algorithmic thinking and biological questions, especially where large-scale omics data can inform cell-state understanding.
    </p>
    <p>
      Before starting my PhD, I completed dual undergraduate training at Shandong University in Life Sciences and Computer Science and Technology.
      I am especially motivated by problems where AI can help build mechanistic and testable models for living systems.
    </p>
    <p class="prose__note">
      Affiliations:
      <a href="https://aicb.lab.westlake.edu.cn/index.htm">Artificial Intelligence &amp; Computational Biology Lab</a> &middot;
      <a href="https://lifesciences.westlake.edu.cn/labs/hongtao-yu/cell-biology-laboratory/lab-home/">Cell Biology Laboratory</a>
    </p>
  </div>
</section>

<section class="block" id="research" data-reveal>
  <header class="block__head">
    <p class="kicker">Research</p>
    <h2 class="display">How does a cell compute?</h2>
  </header>
  <div class="themes">
    <article class="theme">
      <div class="theme__text">
        <span class="theme__no">01</span>
        <h3 class="theme__title">AI for cells, development, and behavior</h3>
        <p>Representation learning and sequence models that read cell state from imaging, transcriptomic, and neural data.</p>
        <a class="arrow-link" href="/research/#ai">Papers and introductions <span aria-hidden="true">&rarr;</span></a>
      </div>
      <figure class="theme__fig"><img src="/images/2.png" alt="Graphical abstract of EmbryoTempoFormer: clip-based developmental tempo inference" loading="lazy"></figure>
    </article>
    <article class="theme">
      <div class="theme__text">
        <span class="theme__no">02</span>
        <h3 class="theme__title">Microbial diversity and genomics</h3>
        <p>Novel taxa from marine and coastal sediments, characterized with phylogenetics, comparative genomics, and phenotypic assays.</p>
        <a class="arrow-link" href="/research/#microbes">Papers and introductions <span aria-hidden="true">&rarr;</span></a>
      </div>
      <figure class="theme__fig"><img src="/images/4.png" alt="First page of the Zhengella sedimenti and Phycobacter sedimenti paper" loading="lazy"></figure>
    </article>
    <article class="theme">
      <div class="theme__text">
        <span class="theme__no">03</span>
        <h3 class="theme__title">Micro- and nanoplastics in the ocean</h3>
        <p>How plastic particles, their eco-coronas, and co-contaminants affect neurobehavior and sensory systems in marine fish.</p>
        <a class="arrow-link" href="/research/#toxicology">Papers and introductions <span aria-hidden="true">&rarr;</span></a>
      </div>
      <figure class="theme__fig"><img src="/images/6.png" alt="First page of the eco-corona visual toxicity paper in Environmental Science &amp; Technology Letters" loading="lazy"></figure>
    </article>
  </div>
</section>

<section class="block" id="news" data-reveal>
  <header class="block__head">
    <p class="kicker">News</p>
    <h2 class="display">Recently.</h2>
  </header>
  <ol class="news">
    <li><span class="news__no">01</span><time datetime="2026-05-03">2026.05.03</time><p>My first Westlake-involved project was submitted to <em>Nature Neuroscience</em>.</p></li>
    <li><span class="news__no">02</span><time datetime="2025-11-15">2025.11.15</time><p>Joined the Cell Biology Laboratory at Westlake University.</p></li>
    <li><span class="news__no">03</span><time>2025.11</time><p>Participated in a second visit in Prof. Ziqing Li's group and worked on virtual-cell GRN regulation prediction.</p></li>
    <li><span class="news__no">04</span><time datetime="2025-09-25">2025.09.25</time><p>Joined the External Relations Group of the Institute for Future Humans.</p></li>
    <li><span class="news__no">05</span><time datetime="2025-09-08">2025.09.08</time><p>Started a lab rotation in Prof. Hongtao Yu's group.</p></li>
    <li><span class="news__no">06</span><time>2025.08.22-24</time><p>Attended The First International Conference on AI &amp; Biotechnology at Harbin Institute of Technology.</p></li>
    <li><span class="news__no">07</span><time datetime="2025-08-22">2025.08.22</time><p>Officially began my PhD journey at Westlake University.</p></li>
    <li><span class="news__no">08</span><time>2025.07.21-24</time><p>Participated in QBio 2025: Emergent Orders in Living Systems Across Scales at Peking University.</p></li>
    <li><span class="news__no">09</span><time datetime="2025-06-30">2025.06.30</time><p>Graduated from Shandong University.</p></li>
    <li><span class="news__no">10</span><time>2025.03</time><p>Joined the Artificial Intelligence &amp; Computational Biology Lab at Westlake University as a visiting student.</p></li>
    <li><span class="news__no">11</span><time datetime="2024-12-10">2024.12.10</time><p>Received the pre-admission offer from Westlake University.</p></li>
    <li><span class="news__no">12</span><time>2023.07.05-09</time><p>Participated in the 14th National Symposium on Microbial Resources at Shandong University.</p></li>
  </ol>
</section>

<section class="block" id="education" data-reveal>
  <header class="block__head">
    <p class="kicker">Education</p>
    <h2 class="display">Where I trained.</h2>
  </header>
  <ul class="edu">
    <li><time>2025 &ndash; Present</time><div><h3>Westlake University</h3><p>Ph.D. student in Biology. Hangzhou, China.</p></div></li>
    <li><time>Graduated 2025</time><div><h3>Shandong University</h3><p>Life Sciences and Computer Science &amp; Technology. Jinan, China.</p></div></li>
  </ul>
</section>
