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
    <img class="hero__avatar" src="/images/linpeiran.jpg" alt="Peiran Lin" width="104" height="104">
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

<section class="block vcell" id="virtual-cell" data-reveal>
  <header class="block__head">
    <p class="kicker">Virtual Cell</p>
    <h2 class="display">A cell you can read.</h2>
  </header>
  <div class="vcell__stage">
    <canvas id="vcellCanvas" role="img" aria-label="Animated schematic of a virtual cell. Open chromatin in the nucleus releases transcripts into the cytoplasm, where proteins are made and a metabolic pathway runs. A ring of documents around the cell feeds prior knowledge in, and a marker circling the cell runs the analysis loop, which can perturb a gene."></canvas>
  </div>
  <ul class="vcell__layers" aria-label="Layers of the model">
    <li><button type="button" class="vcell__layer" data-layer="atac" aria-pressed="false"><span class="vcell__no">01</span>ATAC</button></li>
    <li><button type="button" class="vcell__layer" data-layer="rna" aria-pressed="false"><span class="vcell__no">02</span>Transcriptome</button></li>
    <li><button type="button" class="vcell__layer" data-layer="protein" aria-pressed="false"><span class="vcell__no">03</span>Proteome</button></li>
    <li><button type="button" class="vcell__layer" data-layer="metabolite" aria-pressed="false"><span class="vcell__no">04</span>Metabolome</button></li>
    <li><button type="button" class="vcell__layer" data-layer="literature" aria-pressed="false"><span class="vcell__no">05</span>Literature</button></li>
    <li><button type="button" class="vcell__layer" data-layer="analysis" aria-pressed="false"><span class="vcell__no">06</span>Automated analysis</button></li>
  </ul>
  <p class="vcell__caption" id="vcellCaption">Chromatin accessibility, transcripts, proteins and metabolites, read together with what the literature knows and an analysis loop that perturbs and explains.</p>
  <div class="vcell__foot">
    <button type="button" class="vcell__btn" id="vcellPerturb">Perturb gene_x</button>
    <p class="vcell__note">Schematic illustration, not real data. Select a layer to isolate it.</p>
  </div>
</section>

<section class="block" id="about" data-reveal>
  <header class="block__head">
    <p class="kicker">About</p>
    <h2 class="display">Curiosity across disciplines.</h2>
  </header>
  <div class="prose">
    <p>
      I am currently pursuing a PhD in Biology at Westlake University, with research spanning three interconnected directions:
      <b>computational modeling of virtual cells</b>, <b>method development for spatial omics</b>, and <b>LLM-driven automated scientific research</b>.
      My work focuses on integrating artificial intelligence, computational methods, and biological knowledge to understand cellular states,
      reconstruct spatial organization, and accelerate scientific discovery.
    </p>
    <p>
      Before starting my PhD, I completed dual undergraduate training at Shandong University in Life Sciences and Computer Science and Technology.
      I am particularly interested in advancing AI-driven approaches that bridge computational modeling and experimental biology,
      enabling more mechanistic, predictive, and autonomous scientific discovery.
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
  <div class="directions">
    <article class="direction">
      <span class="direction__no">01</span>
      <h3 class="direction__title">Computational modeling of virtual cells</h3>
      <p>Models of cell state built on gene regulatory networks and multi-omics measurements, to simulate how a cell responds to perturbation.</p>
      <a class="arrow-link" href="/research/#ai">Papers and introductions <span aria-hidden="true">&rarr;</span></a>
    </article>
    <article class="direction">
      <span class="direction__no">02</span>
      <h3 class="direction__title">Spatial omics method development</h3>
      <p>Methods for spatial transcriptomics and 3D reconstruction, to map where cells sit and how they are organized in tissue.</p>
      <a class="arrow-link" href="/research/#ai">Papers and introductions <span aria-hidden="true">&rarr;</span></a>
    </article>
    <article class="direction">
      <span class="direction__no">03</span>
      <h3 class="direction__title">LLM-driven automated scientific research</h3>
      <p>Language-model agents that read the literature, plan analyses and run code, so that parts of research can run with less manual work.</p>
      <a class="arrow-link" href="https://github.com/LJZYlinpr/Bio-Opt">Bio-Opt on GitHub <span aria-hidden="true">&nearr;</span></a>
    </article>
  </div>
  <div class="papers-row">
    <p class="papers-row__label">Selected papers</p>
    <ul class="papers-row__list">
      <li><a href="/research/#etf"><figure class="papers-row__fig"><img src="/images/2.png" alt="Graphical abstract of EmbryoTempoFormer: clip-based developmental tempo inference from zebrafish time-lapse microscopy" loading="lazy"></figure><span class="papers-row__cap">EmbryoTempoFormer &middot; 2026</span></a></li>
      <li><a href="/research/#counselor"><figure class="papers-row__fig"><img src="/images/1.png" alt="Graphical abstract of the virtual psychological counselor framework" loading="lazy"></figure><span class="papers-row__cap">Virtual counselor &middot; 2024</span></a></li>
      <li><a href="/research/#zhengella"><figure class="papers-row__fig"><img src="/images/4.png" alt="First page of the Zhengella sedimenti and Phycobacter sedimenti paper" loading="lazy"></figure><span class="papers-row__cap">Zhengella &amp; Phycobacter &middot; 2025</span></a></li>
      <li><a href="/research/#shimia"><figure class="papers-row__fig"><img src="/images/3.png" alt="First page of the Shimia fortis paper in Current Microbiology" loading="lazy"></figure><span class="papers-row__cap">Shimia fortis &middot; 2026</span></a></li>
      <li><a href="/research/#visual"><figure class="papers-row__fig"><img src="/images/6.png" alt="First page of the eco-corona visual toxicity paper in Environmental Science &amp; Technology Letters" loading="lazy"></figure><span class="papers-row__cap">Eco-corona visual toxicity &middot; 2025</span></a></li>
      <li><a href="/research/#neuro"><figure class="papers-row__fig"><img src="/images/5.png" alt="First page of the neurobehavioral toxicity paper in Environmental Pollution" loading="lazy"></figure><span class="papers-row__cap">Neurobehavioral toxicity &middot; 2024</span></a></li>
    </ul>
    <a class="arrow-link" href="/research/">All papers and introductions <span aria-hidden="true">&rarr;</span></a>
  </div>
  <div class="undergrad">
    <div class="undergrad__text">
      <p class="undergrad__label">Undergraduate research</p>
      <p class="undergrad__path">Environmental toxicology &amp; microbiology <span aria-hidden="true">&rarr;</span> Bioinformatics analysis <span aria-hidden="true">&rarr;</span> AI &amp; computational biology</p>
      <p class="undergrad__note">The two lines I started with: novel taxa from marine and coastal sediments, and micro- and nanoplastic toxicity in marine fish.</p>
      <p class="undergrad__links">
        <a class="arrow-link" href="/research/#microbes">Microbial diversity and genomics <span aria-hidden="true">&rarr;</span></a>
        <a class="arrow-link" href="/research/#toxicology">Micro- and nanoplastics in the ocean <span aria-hidden="true">&rarr;</span></a>
      </p>
    </div>
  </div>
</section>

<section class="block" id="news" data-reveal>
  <header class="block__head">
    <p class="kicker">News</p>
    <h2 class="display">Recently.</h2>
  </header>
  <ol class="news">
    <li><span class="news__no">01</span><time datetime="2026-11-27">2026.11.27</time><p>Served as a volunteer at the &ldquo;Overseas-Returnee Alumni Revisit Westlake&rdquo; event and visited related companies on behalf of the Institute&rsquo;s External Relations Group.</p></li>
    <li><span class="news__no">02</span><time datetime="2026-11-25">2026.11.25</time><p>Organized an Institute delegation to visit Westlake Robotics Technology (Hangzhou) Co., Ltd.</p></li>
    <li><span class="news__no">03</span><time datetime="2026-11-22">2026.11.22</time><p>As team captain, took second prize in the skill category of the Mira Research Track at the Zhejiang University of Technology hackathon, along with a special award. Our open-source work <a href="https://github.com/LJZYlinpr/Bio-Opt">Bio-Opt</a> is under active maintenance.</p></li>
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
</section>

<section class="block" id="education" data-reveal>
  <header class="block__head">
    <p class="kicker">Education</p>
    <h2 class="display">Where I trained.</h2>
  </header>
  <ul class="edu">
    <li><time>2025 &ndash; Present</time><div><h3>Westlake University</h3><p>Ph.D. student in Biology. Hangzhou, China.</p></div></li>
    <li><time>Graduated 2025</time><div><h3>Shandong University</h3><p>Life Sciences and Computer Science &amp; Technology. Weihai, China.</p></div></li>
  </ul>
</section>
