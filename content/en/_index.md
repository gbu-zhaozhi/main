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
      text: 'We develop inverse design frameworks for mechanics and multiphysics problems, connecting theory, computation, additive manufacturing, and experimental validation — toward intelligent materials and structures.'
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
      intro: 'Zhao Lab designs intelligent materials and structures for soft robotics and biomedical devices. We combine computational mechanics, additive manufacturing, and experimental testing.'
      news: 'Latest News'
      all_news: 'All news'
      history:
        - ['2026–present', 'Assistant Professor, Great Bay University']
        - ['2025–2026', 'Postdoctoral Researcher, University of Illinois Urbana-Champaign (UIUC)']
        - ['2019–2025', 'PhD in Civil Engineering, UIUC']
        - ['2012–2019', 'BS and MS in Civil Engineering, Tongji University']

  - block: focus-areas
    id: research
    content:
      title: 'Research Areas'
      subtitle: 'Three interconnected directions'
      text: 'Each direction has a dedicated page with an overview, representative approaches, and related publications.'
      items:
        - name: 'Architected Materials and Metamaterials'
          description: 'Materials and structures with programmable nonlinear responses, multistability, buckling, and tunable mechanical properties.'
          image: 'research/area-b.jpg'
          url: '/research/architected-materials/'
          cta_text: 'Learn more'
          topics:
            - Metamaterials
            - Multistability
            - Buckling
            - Programmable response
        - name: 'Multifunctional Materials and Structures'
          description: 'Magneto-mechanical and magneto-electro-mechanical coupling, programmable actuation, sensing, and multifunctional mechanical systems.'
          image: 'research/area-c.jpg'
          url: '/research/multifunctional-materials/'
          cta_text: 'Learn more'
          topics:
            - Magneto-mechanics
            - Mechano-electric coupling
            - Actuation
            - Sensing
        - name: 'Physical Intelligence and Advanced Applications'
          description: 'Intelligent structures, soft robotic systems, and biomedical devices that combine mechanical adaptability, actuation, and sensing.'
          image: 'research/area-d.jpg'
          url: '/research/physical-intelligence/'
          cta_text: 'Learn more'
          topics:
            - Intelligent structures
            - Soft robotics
            - Biomedical devices
    design:
      layout: 'cards'

  - block: content-collection
    id: publications
    content:
      title: 'Featured Publications'
      text: 'Selected papers from the group. See the [Publications](/en/publications/) page for the complete list.'
      count: 4
      filters:
        folders:
          - publications
        featured_only: true
      sort_by: 'Date'
      sort_ascending: false
    design:
      view: citation

  - block: markdown
    id: openings
    content:
      title: 'Join & Collaborate'
      text: |-
        <div class="lab-opportunities">
          <div><h3>Openings</h3><p>We welcome applicants for graduate study, research assistant positions, and postdoctoral appointments across engineering, materials science, and computing.</p><a href="openings/">View openings →</a></div>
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
