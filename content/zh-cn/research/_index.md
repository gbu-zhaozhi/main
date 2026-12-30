---
title: '研究与平台'
summary: '智能材料与结构的设计优化——三个相互关联的研究方向。'
date: 2026-10-14
type: landing

sections:
  - block: markdown
    id: research-intro
    content:
      title: '研究与平台'
      text: |-
        Zhao Lab 的研究聚焦**智能材料与结构的设计优化**。

        与“分析一个既定构型”不同，我们关注其逆问题：给定一个目标力学响应或多功能响应，应当如何设计几何构型、材料分布与外部激励场？回答这一问题，需要将计算力学、优化算法、制备工艺与实验测量协同发展。

        下述三个方向相互关联：（A）构筑材料与力学超材料提供设计空间，（B）多功能材料与结构引入驱动与传感，（C）物理智能与先进应用检验这些物理智能行为能否被真正实现与控制。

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
      title: '实验与计算平台'
      text: |-
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem">
          <article style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- TODO: Replace this icon with a DIW printer or prototype photo and fill in the caption below. -->
              <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v5l-4 4h-4L6 8ZM12 12v3M5 18h14M3 21h18M6 8h12"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.25rem;line-height:1.35;margin:1rem 0 .65rem;overflow-wrap:anywhere">制备与实验平台</h3>
            <p style="font-size:1rem;line-height:1.65;margin:0"><strong>直写式（DIW）4D 打印系统</strong>可用凝胶、复合材料和功能墨水制备具有特定内部结构的软材料、磁性材料和刺激响应材料。我们还可制作原型，测试其驱动性能和力学响应。</p>
          </article>
          <article style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- TODO: Replace this icon with a workstation or simulation photo and fill in the caption below. -->
              <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18v13H3ZM8 21h8M12 17v4M6 13l4-5 4 4 4-6"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.25rem;line-height:1.35;margin:1rem 0 .65rem;overflow-wrap:anywhere">计算与仿真平台</h3>
            <p style="font-size:1rem;line-height:1.65;margin:0">高性能工作站搭载基于 <strong>FEniCSx</strong> 与 <strong>JAX</strong> 自主开发的可微多物理场软件。我们利用伴随法开展拓扑优化，并采用物质点法模拟流体与结构之间的相互作用（MPM-FSI）。</p>
          </article>
        </div>
---
