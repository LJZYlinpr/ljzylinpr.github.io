---
layout: home
permalink: /
title: ""
author_profile: false
redirect_from:
  - /about/
  - /about.html
focus:
  - key: cell
    title: Virtual cell modeling
    caption: Virtual cell
    alt: Conceptual illustration of a cell with a blue nucleus and a translucent membrane.
    description: I combine gene networks and multi-omics data to model how cells respond to change.
    url: /#virtual-cell
  - key: tissue
    title: Spatial omics
    caption: Spatial omics
    alt: Three aligned tissue sections illustrating spatial reconstruction.
    description: I reconstruct tissues in 3D to study how neighboring cells organize and interact.
    url: /research/#ai
  - key: network
    title: AI for scientific discovery
    caption: AI for discovery
    alt: An abstract network of connections between ideas in the scientific literature.
    description: I build AI agents that read papers, plan analyses, and write code for research.
    url: https://github.com/LJZYlinpr/Bio-Opt
---

<section class="hero" aria-labelledby="intro-title">
  <div class="intro">
    <p class="eyebrow">AI &amp; Computational Biology</p>
    <h1 id="intro-title">Understanding life,<br><em>one cell at a time.</em></h1>
    <p class="bio">I&rsquo;m <strong>{{ site.name }}</strong>, a PhD student in Biology at <a href="https://en.westlake.edu.cn/">{{ site.author.employer }}</a>. I build interpretable AI to study how cells work and how they organize into tissues.</p>
    <div class="actions">
      <a class="primary" href="#research">Explore research {% include arrow.html %}</a>
      <a href="{{ site.author.googlescholar | escape }}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/></svg>
        Google Scholar
      </a>
      <a href="https://github.com/{{ site.author.github }}">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7A11.6 11.6 0 0 0 8.3 23.3c.6.1.8-.3.8-.6V20c-3.2.7-3.9-1.3-3.9-1.3-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.5-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.5-2.8 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.6c0 .3.2.7.8.6A11.6 11.6 0 0 0 12 .7Z"/></svg>
        GitHub
      </a>
    </div>
  </div>
  <div class="gallery" role="group" aria-label="Research illustrations" aria-roledescription="carousel">
    <div class="gallery__slides" aria-live="polite" aria-atomic="true">
      {% for item in page.focus %}
      <figure{% unless forloop.first %} hidden{% endunless %}>
        <img src="{{ '/images/research-' | append: item.key | append: '.webp' | relative_url }}" alt="{{ item.alt }}" width="1536" height="1024" fetchpriority="{% if forloop.first %}high{% else %}low{% endif %}">
        <figcaption><span>Fig. 0{{ forloop.index }}</span>{{ item.caption }}</figcaption>
      </figure>
      {% endfor %}
    </div>
    <div class="gallery__controls">
      <button type="button" aria-label="Previous illustration">{% include arrow.html %}</button>
      <button type="button" aria-label="Next illustration">{% include arrow.html %}</button>
    </div>
  </div>
</section>

<section class="block" id="research">
  <header class="block__head">
    <h2>Research focus</h2>
    <a class="more" href="{{ '/research/' | relative_url }}">All research {% include arrow.html %}</a>
  </header>
  <div class="directions">
    {% for item in page.focus %}
    <a class="direction direction--{{ item.key }}" href="{{ item.url | relative_url }}">
      <div class="direction__head">
        <svg class="topic-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          {% case item.key %}
          {% when 'cell' %}<path d="M6 8C12 1 20 3 25 7S31 19 25 25 12 30 7 25 1 14 6 8Z"/><circle cx="14" cy="17" r="5"/><path d="M19 9h.2M23 15h.2M21 22h.2M10 10h.2" stroke-width="2.8"/>
          {% when 'tissue' %}<path d="m3 10 13-7 13 7-13 7zM3 16l13 7 13-7M3 22l13 7 13-7"/>
          {% when 'network' %}<circle cx="16" cy="16" r="4"/><circle cx="7" cy="6" r="3"/><circle cx="26" cy="9" r="3"/><circle cx="22" cy="26" r="3"/><circle cx="5" cy="23" r="2.5"/><path d="m9 8 4 5m6 1 4-3m-5 9 2.5 4M7 22l5.5-4M10 6l13 2M25 12l-2.5 11M6 9l-1 11"/>
          {% endcase %}
        </svg>
        <h3>{{ item.title }}</h3>
        {% include arrow.html %}
      </div>
      <p>{{ item.description }}</p>
    </a>
    {% endfor %}
  </div>
</section>

<section class="block" id="publications">
  <header class="block__head">
    <h2>Selected publications</h2>
    <a class="more" href="{{ '/research/#ai' | relative_url }}">All papers {% include arrow.html %}</a>
  </header>
  <ul class="publications">
    <li><a href="{{ '/research/#etf' | relative_url }}"><time>2026</time><h3>EmbryoTempoFormer: measuring developmental tempo in zebrafish</h3><span>Artificial Intelligence in the Life Sciences</span>{% include arrow.html %}</a></li>
    <li><a href="{{ '/research/#shimia' | relative_url }}"><time>2026</time><h3><i>Shimia fortis</i> sp. nov., isolated from marine sediment</h3><span>Current Microbiology</span>{% include arrow.html %}</a></li>
    <li><a href="{{ '/research/#zhengella' | relative_url }}"><time>2025</time><h3>Two new coastal bacteria: <i>Zhengella</i> and <i>Phycobacter</i></h3><span>Antonie van Leeuwenhoek</span>{% include arrow.html %}</a></li>
    <li><a href="{{ '/research/#visual' | relative_url }}"><time>2025</time><h3>Eco-coronas and the visual toxicity of plastics in marine medaka</h3><span>Environmental Science &amp; Technology Letters</span>{% include arrow.html %}</a></li>
    <li><a href="{{ '/research/#counselor' | relative_url }}"><time>2024</time><h3>A virtual psychological counselor combining EEG and language models</h3><span>ICBioMed 2023</span>{% include arrow.html %}</a></li>
    <li><a href="{{ '/research/#neuro' | relative_url }}"><time>2024</time><h3>Neurobehavioral effects of plastics and triphenyltin in marine medaka</h3><span>Environmental Pollution</span>{% include arrow.html %}</a></li>
  </ul>
</section>

<section class="block vcell" id="virtual-cell">
  <div>
    <p class="eyebrow">Interactive model</p>
    <h2>Inside a virtual cell</h2>
    <ul class="vcell__layers" aria-label="Layers of the model">
      <li><button type="button" class="vcell__layer" data-layer="atac" aria-pressed="false"><span class="vcell__no">01</span>ATAC</button></li>
      <li><button type="button" class="vcell__layer" data-layer="rna" aria-pressed="false"><span class="vcell__no">02</span>Transcriptome</button></li>
      <li><button type="button" class="vcell__layer" data-layer="protein" aria-pressed="false"><span class="vcell__no">03</span>Proteome</button></li>
      <li><button type="button" class="vcell__layer" data-layer="metabolite" aria-pressed="false"><span class="vcell__no">04</span>Metabolome</button></li>
      <li><button type="button" class="vcell__layer" data-layer="literature" aria-pressed="false"><span class="vcell__no">05</span>Literature</button></li>
      <li><button type="button" class="vcell__layer" data-layer="analysis" aria-pressed="false"><span class="vcell__no">06</span>Automated analysis</button></li>
    </ul>
    <p class="vcell__caption" id="vcellCaption" aria-live="polite">Choose a layer to see how different kinds of information fit together in a virtual cell.</p>
    <div class="vcell__foot">
      <button type="button" class="vcell__btn" id="vcellPerturb">Perturb gene_x</button>
      <p class="vcell__note">Illustration only, not experimental data.</p>
    </div>
  </div>
  <div class="vcell__stage">
    <canvas id="vcellCanvas" role="img" aria-label="Animated schematic of a cell, from accessible chromatin to transcripts, proteins, and metabolites."></canvas>
  </div>
</section>

<section class="block" id="news">
  <header class="block__head"><h2>Recent news</h2></header>
  <ol class="news">
    <li><span class="news__no">01</span><time datetime="2026-11-27">2026.11.27</time><p>Served as a volunteer at the &ldquo;Overseas-Returnee Alumni Revisit Westlake&rdquo; event and visited related companies on behalf of the Institute&rsquo;s External Relations Group.</p></li>
    <li><span class="news__no">02</span><time datetime="2026-11-25">2026.11.25</time><p>Organized an Institute delegation to visit Westlake Robotics Technology (Hangzhou) Co., Ltd.</p></li>
    <li><span class="news__no">03</span><time datetime="2026-11-22">2026.11.22</time><p>As team captain, took second prize in the skill category of the Mira Research Track at the Zhejiang University of Technology hackathon, along with a special award. Our open-source work <a href="https://github.com/LJZYlinpr/Bio-Opt">Bio-Opt</a> is under active maintenance.</p></li>
  </ol>
  <details>
    <summary>Earlier updates</summary>
    <ol class="news" start="4">
    <li><span class="news__no">04</span><time datetime="2026-09-17">2026.09.17</time><p>My first co-first-author work at Westlake was submitted to <em>Vita</em> and is now under revision; I led the computational biology analysis, including 3D spatial transcriptome reconstruction.</p></li>
    <li><span class="news__no">05</span><time>2026.09.12-13</time><p>Joined an Institute delegation to Yucun village in Anji, Zhejiang, to study the &ldquo;Two Mountains&rdquo; concept and rural revitalization, and to explore possible collaboration in social governance.</p></li>
    <li><span class="news__no">06</span><time>2026.09-10</time><p>Organized the 2026&ndash;2027 recruitment for the Institute for Future Humans (Renmin University of China &ndash; Westlake University) and was appointed head of Westlake&rsquo;s External Relations Group, overseeing the Institute&rsquo;s external exchange and cooperation.</p></li>
    <li><span class="news__no">07</span><time datetime="2026-05-26">2026.05.26</time><p>Visited Westlake Xinchen to learn about emotion-companion AI robots.</p></li>
    <li><span class="news__no">08</span><time datetime="2025-11-15">2025.11.15</time><p>Joined the Cell Biology Laboratory at Westlake University.</p></li>
    <li><span class="news__no">09</span><time>2025.11</time><p>Participated in a second visit in Prof. Ziqing Li&rsquo;s group and worked on virtual-cell GRN regulation prediction.</p></li>
    <li><span class="news__no">10</span><time datetime="2025-09-25">2025.09.25</time><p>Joined the External Relations Group of the Institute for Future Humans.</p></li>
    <li><span class="news__no">11</span><time datetime="2025-09-08">2025.09.08</time><p>Started a lab rotation in Prof. Hongtao Yu&rsquo;s group.</p></li>
    <li><span class="news__no">12</span><time>2025.08.22-24</time><p>Attended The First International Conference on AI &amp; Biotechnology at Harbin Institute of Technology.</p></li>
    <li><span class="news__no">13</span><time datetime="2025-08-22">2025.08.22</time><p>Officially began my PhD journey at Westlake University.</p></li>
    <li><span class="news__no">14</span><time>2025.07.21-24</time><p>Participated in QBio 2025: Emergent Orders in Living Systems Across Scales at Peking University, and visited Tsinghua University.</p></li>
    <li><span class="news__no">15</span><time datetime="2025-06-30">2025.06.30</time><p>Graduated from Shandong University.</p></li>
    <li><span class="news__no">16</span><time datetime="2025-04-26">2025.04.26</time><p>Attended the Datawhale 2050 Learning Festival.</p></li>
    <li><span class="news__no">17</span><time datetime="2025-04-16">2025.04.16</time><p>Joined a visiting delegation from Zhejiang University and discussed possible applications of the automated-research tool DeepScientist.</p></li>
    <li><span class="news__no">18</span><time>2025.04</time><p>Attended an academic salon hosted by the Hezhuo Society at the Westlake BGI Caf&eacute;.</p></li>
    <li><span class="news__no">19</span><time datetime="2025-03-30">2025.03.30</time><p>Attended the first Westlake Summit on Mathematical Intelligent Pathology.</p></li>
    <li><span class="news__no">20</span><time datetime="2025-03-16">2025.03.16</time><p>Attended the AI+X event co-hosted by Datawhale and the Zhejiang University Artificial Intelligence Association.</p></li>
    <li><span class="news__no">21</span><time>2025.03</time><p>Joined the Artificial Intelligence &amp; Computational Biology Lab at Westlake University as a visiting student.</p></li>
    <li><span class="news__no">22</span><time datetime="2024-12-10">2024.12.10</time><p>Received the pre-admission offer from Westlake University.</p></li>
    <li><span class="news__no">23</span><time datetime="2024-08-19">2024.08.19</time><p>Visited Xige Biotech in Shenzhen to learn about organoid + AI approaches to innovative targeted drugs.</p></li>
    <li><span class="news__no">24</span><time>2023.07.05-09</time><p>Participated in the 14th National Symposium on Microbial Resources at Shandong University.</p></li>
    </ol>
  </details>
</section>

<section class="block profile" id="contact">
  <div>
    <img src="{{ '/images/' | append: site.author.avatar | relative_url }}" alt="{{ site.name }}" width="96" height="96" loading="lazy">
    <h2>{{ site.name }}</h2>
    <p>PhD student in Biology · {{ site.author.location }}</p>
    <a class="more" href="mailto:{{ site.author.email }}">{{ site.author.email }} {% include arrow.html %}</a>
  </div>
  <div id="education">
    <h3><a href="{{ '/education/' | relative_url }}">Education {% include arrow.html %}</a></h3>
    <p>Since 2025, I&rsquo;ve been pursuing my PhD at {{ site.author.employer }}, working with the <a href="https://aicb.lab.westlake.edu.cn/index.htm">Artificial Intelligence &amp; Computational Biology Lab</a> and the <a href="https://lifesciences.westlake.edu.cn/labs/hongtao-yu/cell-biology-laboratory/lab-home/">Cell Biology Laboratory</a>.</p>
    <p>I graduated from Shandong University in 2025, where I studied life sciences and computer science. My early research focused on <a href="{{ '/research/#microbes' | relative_url }}">marine microbes</a> and <a href="{{ '/research/#toxicology' | relative_url }}">environmental toxicology</a>.</p>
  </div>
</section>
