---
title: '实验设备与计算平台'
summary: '三维磁场与充磁、材料制备与打印、机器人测试、嵌入式控制及多物理场计算。'
type: landing

sections:
  - block: markdown
    id: facilities
    content:
      title: '实验与计算平台'
      text: |-
        <h2 style="margin:1.8rem 0 1rem;font-size:1.35rem;line-height:1.35">计算仿真</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem;align-items:start">
          <article id="workstation" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18v13H3ZM8 21h8M12 17v4M6 13l4-5 4 4 4-6"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">高性能计算工作站</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">本地计算节点 · FEniCSx 与 JAX</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">自研可微多物理场软件支持基于伴随法的大规模拓扑优化、接触仿真，以及基于物质点法的大变形流固耦合（MPM-FSI）模拟。</p>
          </article>
        </div>
        <h2 style="margin:1.8rem 0 1rem;font-size:1.35rem;line-height:1.35">材料制备</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem;align-items:start">
          <article id="materials" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8M10 3v7L3 20q0 1 1 1h16q1 0 1-1L14 10V3M7 15h10M10 18h1"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">软材料制备平台</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">磁粉配料设备、行星式脱泡机、干燥烤箱与磁力加热搅拌台</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">用于硅胶、水凝胶和功能墨水的配料、混合、脱泡与热固化，以及磁性复合材料的制备。</p>
          </article>
        </div>
        <h2 style="margin:1.8rem 0 1rem;font-size:1.35rem;line-height:1.35">增材制造</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem;align-items:start">
          <article id="diw" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v5l-4 4h-4L6 8ZM12 12v3M5 18h14M3 21h18M6 8h12"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">直写式 4D 打印系统</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">森工科技 · 直接墨水书写（DIW）</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">直接挤出剪切变稀墨水、水凝胶、磁响应弹性体和生物膜材料，制备具有孔隙梯度的复杂结构和可响应外部刺激而变形的器件原型。</p>
          </article>
          <article id="dual-nozzle" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h7v6l-3 3H6L3 9ZM14 3h7v6l-3 3h-1l-3-3ZM6.5 12v3M17.5 12v3M3 20h18M6 17h12"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">双喷头多材料 3D 打印机</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">拓竹 · Bambu Lab H2D</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">快速制作刚性模具、实验支架、装配与充磁夹具，以及多材料辅助结构。</p>
          </article>
        </div>
        <h2 style="margin:1.8rem 0 1rem;font-size:1.35rem;line-height:1.35">磁场驱动与充磁</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem;align-items:start">
          <article id="coils" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a5 10 0 1 0 .01 0M2 12a10 5 0 1 0 0-.01M5 5l14 14M4 8V4h4"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">三维圆形亥姆霍兹线圈</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">SeeweTek 晟为精仪 · MFG-1300-170-200</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">产生可控的三维交变、旋转和渐变磁场，用于硬磁软体机器人的无线驱动与运动控制，以及磁响应器件测试。</p>
            <details style="margin-top:1rem;border-top:1px solid #d6e1ed;padding-top:.8rem;font-size:.95rem;line-height:1.55"><summary style="cursor:pointer;font-weight:600;color:#205688">技术参数</summary>
              <p style="margin:.6rem 0 0">X、Y、Z 轴线圈内径分别为 450、290、170 mm。</p>
              <p style="margin:.6rem 0 0">2 Hz 下，单轴中心最大磁通密度 ≥20 mT，三轴矢量和 ≥34.64 mT。</p>
              <p style="margin:.6rem 0 0">均匀区直径 60 mm，磁场不均匀度 ≤1%。</p>
              <p style="margin:.6rem 0 0">配备四通道函数发生器和 3 台恒流功率放大器，最高峰值输出为 20 A、1600 W。</p>
            </details>
          </article>
          <article id="magnetizer" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h6v10a3 3 0 0 0 6 0V4h6v10a9 9 0 0 1-18 0ZM3 9h6M15 9h6"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">高压电容式充磁机</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">深圳鹏永源 · MAG 系列</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">利用瞬态强磁场为掺有钕铁硼（NdFeB）磁粉的软材料和器件充磁，按设计设定磁化方向。</p>
          </article>
        </div>
        <h2 style="margin:1.8rem 0 1rem;font-size:1.35rem;line-height:1.35">自动化测试</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem;align-items:start">
          <article id="robot" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h13M6 21v-4h7v4M9 17L5 9M12 17L8 8M4 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M10 5l8 3v3L9 8M18 11v3M18 14l-3 2v2M18 14l3 2v2"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">协作机械臂</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">桌面级协作机械臂</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">辅助自动取放样品、定位传感器和探头、执行重复测试，并用于机器人系统集成验证。</p>
          </article>
        </div>
        <h2 style="margin:1.8rem 0 1rem;font-size:1.35rem;line-height:1.35">电子控制</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1.25rem;align-items:start">
          <article id="electronics" style="min-width:0;border:1px solid #d6e1ed;border-radius:1rem;padding:clamp(1rem,3vw,1.6rem);box-shadow:0 3px 12px #1538580a">
            <figure style="margin:0">
              <!-- Optional equipment photograph and figcaption can replace this icon. -->
              <svg aria-hidden="true" width="52" height="52" viewBox="0 0 24 24" style="display:block;padding:10px;background:#eaf2fc;color:#174c87;border-radius:14px" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>
              <!-- <figcaption>Photo caption</figcaption> -->
            </figure>
            <h3 style="font-size:1.2rem;line-height:1.35;margin:1rem 0 .45rem;overflow-wrap:anywhere">电子与嵌入式实验平台</h3>
            <p style="font-size:.94rem;line-height:1.55;margin:0 0 .75rem;color:#285981;font-weight:600">直流稳压电源、信号发生器、面包板及调试工具</p>
            <p style="font-size:1rem;line-height:1.65;margin:0">搭建嵌入式控制电路，调理传感器信号，调试固件并验证驱动硬件。</p>
          </article>
        </div>
---
