---
aliases: ["/en/research/"]
title: 'Research & Facilities'
summary: 'Design and Optimization of Intelligent Materials and Structures — three interconnected research directions.'
date: 2026-10-14
type: landing

sections:
  - block: markdown
    id: research-intro
    content:
      title: 'Research & Facilities'
      text: |-
        Zhao Lab works on the **design and optimization of intelligent materials and structures**.

        Rather than analysing a structure that has already been chosen, we ask the inverse question: given a target mechanical or multifunctional response, what geometry, material distribution, and external stimulus field will produce it? Answering this requires computational mechanics, optimization algorithms, fabrication, and measurement to be developed together.

        The three directions below are interconnected: the architected materials of (A) provide the design space, the coupled physics of (B) adds actuation and sensing, and the application studies of (C) test whether physically intelligent behaviour can be realized and controlled in practice.

  - block: content-collection
    id: research-areas
    content:
      count: 10
      filters:
        folders:
          - research
      sort_by: 'Weight'
      sort_ascending: true
    design:
      view: card

  - block: markdown
    id: facilities
    content:
      title: 'Experimental & Computational Facilities'
      text: |-
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem">
          <article style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- TODO: Replace this icon with a DIW printer or prototype photo and fill in the caption below. -->
              <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v5l-4 4h-4L6 8ZM12 12v3M5 18h14M3 21h18M6 8h12"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.25rem;line-height:1.35;margin:1rem 0 .65rem;overflow-wrap:anywhere">Fabrication & Experimental Platform</h3>
            <p style="font-size:1rem;line-height:1.65;margin:0">Our <strong>Direct Ink Writing (DIW) 4D Printing System</strong> uses gels, composites, and functional inks to print architected soft, magnetic, and stimuli-responsive materials. We build prototypes and test their actuation and mechanical response.</p>
          </article>
          <article style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- TODO: Replace this icon with a workstation or simulation photo and fill in the caption below. -->
              <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18v13H3ZM8 21h8M12 17v4M6 13l4-5 4 4 4-6"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.25rem;line-height:1.35;margin:1rem 0 .65rem;overflow-wrap:anywhere">Computational & Simulation Infrastructure</h3>
            <p style="font-size:1rem;line-height:1.65;margin:0">Our high-performance workstations run an in-house differentiable multiphysics software stack built with <strong>FEniCSx</strong> and <strong>JAX</strong>. We use adjoint-based topology optimization to design structures and material point method solvers to simulate fluid–structure interaction (MPM-FSI).</p>
          </article>
        </div>
---
