---
title: ''
summary: 'Zhao Lab at Great Bay University — design and optimization of intelligent materials and structures.'
date: 2026-10-14
type: landing

sections:
  - block: lab-hero
    id: hero
    content:
      eyebrow: 'At Great Bay University · School of Advanced Engineering'
      title: '[Zhao Lab]'
      motto: 'Designing Matter, Enabling Intelligence.'
      subtitle_lines:
        - 'Entropy pulls the universe toward disorder. We design the opposite.'
        - 'At the boundary of physics and computation, we encode order into matter and autonomy into form.'
      primary_action:
        text: 'Explore our research'
        url: '/research/'
        style: 'solid'
      secondary_action:
        text: 'Join the lab'
        url: '/openings/'
        style: 'outline'
      media:
        type: 'image'
        src: 'research/hero-banner.jpg'
        alt: 'Zhao Lab research banner: inverse design, multiphysics, and intelligent materials'
    design:
      layout: 'banner'
      size: 'default'
      alignment: 'center'

  - block: lab-intro
    id: welcome
    content:
      title: 'Zhi Zhao'
      role: 'Assistant Professor · School of Advanced Engineering, Great Bay University'
      intro: 'Zhao Lab designs intelligent materials and structures for soft robotics and biomedical devices. We combine computational mechanics, additive manufacturing, and experimental testing. We work closely with industry partners to solve engineering challenges in product design, manufacturing, and testing.'
      news: 'Latest News'
      all_news: 'All news'
      history:
        - ['2025–2026', 'Postdoctoral Researcher, University of Illinois Urbana-Champaign (UIUC)']
        - ['2019–2025', 'PhD in Civil Engineering, UIUC']
        - ['2012–2019', 'BS and MS in Civil Engineering, Tongji University']

  - block: research-papers
    id: research
    content:
      title: 'Research Areas & Selected Publications'
      examples:
        architected-materials:
          caption: Movie S1 · Black shows the tensile test and red shows the simulation during loading and unloading.
          work: We optimize two soft layers and their connecting pins for a target stress–strain curve. We then compare the predicted stress drops with the tensile test results.
          summary: Starting from a desired response, we ask where to place material and how to connect the parts. We combine topology optimization with nonlinear mechanics and multiphysics simulations to control how structures deform and buckle under mechanical loads and magnetic fields.
        multifunctional-materials:
          caption: Fig. 3 · The measured center displacement was about 5.7 mm. The average charge swing was 432 pC per cycle.
          work: We optimize a multilayer film for both out-of-plane motion and charge output. The sequence shows the design domain, optimized Design 2-2 and measurements under a cyclic magnetic field.
          summary: Intelligence can emerge from mechanics. We study how structures adapt and use topology optimization to encode responses in their geometry and magnetization. In a soft gripper, flexible fingers conform to an object while a controller uses deformation signals to adjust grip force.
        physical-intelligence:
          caption: Movie S1 · Simulation on the left, experiment on the right. The maps show horizontal and vertical displacement.
          work: We optimize robot geometry and magnetization to stretch and compress isolated tissue along two axes. We then apply a magnetic field and measure how different parts of the tissue move.
          summary: We develop soft robots and biomedical devices that adapt to contact with objects and living tissues. Our work spans flexible materials, wireless actuation and sensing for tasks such as delicate grasping, assistive motion and tissue stimulation.

  - block: markdown
    id: openings
    content:
      title: 'Join & Collaborate'
      text: |-
        <div class="lab-opportunities">
          <div><h3>Openings</h3><p>We welcome applicants for graduate study, research assistant positions, and postdoctoral appointments across engineering, materials science, and computing.</p><a href="openings/">View openings →</a></div>
          <div><h3>Academic Collaboration</h3><p>We welcome researchers interested in interdisciplinary projects, joint grant proposals and co-supervision of students.</p><a href="contact/">Contact the lab →</a></div>
          <div id="industry-opportunities"><h3>Industry Partnerships</h3><p>We welcome partners across industries to discuss research challenges, develop products, improve processes, test designs, and train students together.</p><a href="industry/">Explore partnerships →</a></div>
        </div>
        <p style="text-align:center;font-size:1rem">Applications and inquiries · <a href="mailto:zhaoz@gbu.edu.cn">zhaoz@gbu.edu.cn</a></p>

  - block: markdown
    id: funding
    content:
      title: 'Funding'
      text: |-
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.25rem;text-align:center">
        <figure style="margin:0;padding:1.25rem;border:1px solid #dbe4ee;border-radius:1rem;background:white"><img src="uploads/gbu-logo.png" alt="Great Bay University" style="width:100%;max-width:19rem;height:6rem;object-fit:contain;margin:0 auto" loading="lazy"><figcaption style="margin:.75rem 0 0;color:#244464;font-size:1rem"><strong>Research Funding</strong></figcaption></figure>
        <figure style="margin:0;padding:1.25rem;border:1px solid #dbe4ee;border-radius:1rem;background:white"><img src="uploads/wanghe-logo.png" alt="Wanghe" style="width:100%;max-width:19rem;height:6rem;object-fit:contain;margin:0 auto" loading="lazy"><figcaption style="margin:.75rem 0 0;color:#244464;font-size:1rem"><strong>Industry Partnership Funding</strong></figcaption></figure>
        </div>
        <p style="text-align:center">We thank Great Bay University and Wanghe for supporting our research.</p>
---
