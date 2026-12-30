---
title: ''
summary: 'Zhao Lab——大湾区大学，智能材料与结构的设计优化。'
date: 2026-10-14
type: landing

sections:
  - block: lab-hero
    id: hero
    content:
      eyebrow: '大湾区大学 · 先进工程学院'
      title: '[Zhao Lab]'
      motto: 'Designing Matter, Enabling Intelligence.'
      motto_sub: '设计物质，赋予智能'
      text: '**智能材料与结构的设计优化。** 我们发展面向力学及多物理场问题的逆向设计框架，将理论计算、增材制造制备与实验表征紧密结合。'
      primary_action:
        text: '了解研究方向'
        url: '/zh-cn/research/'
        style: 'solid'
      secondary_action:
        text: '加入课题组'
        url: '/zh-cn/openings/'
        style: 'outline'
      media:
        type: 'image'
        src: 'research/hero-banner.jpg'
        alt: 'Zhao Lab 研究视觉：逆向设计、多物理场与智能材料'
    design:
      layout: 'banner'
      size: 'default'
      alignment: 'center'

  - block: lab-intro
    id: welcome
    content:
      title: '赵志'
      role: '大湾区大学先进工程学院 · 助理教授、研究员'
      intro: '赵志课题组研究智能材料与结构的设计优化，结合计算力学、增材制造与实验测试，探索软体机器人和生物医疗器件的设计与应用。'
      news: '最新动态'
      all_news: '全部新闻'
      history:
        - ['2026 至今', '大湾区大学先进工程学院，助理教授、研究员']
        - ['2025–2026', '伊利诺伊大学厄巴纳-香槟分校（UIUC），博士后']
        - ['2019–2025', 'UIUC，土木工程博士']
        - ['2012–2019', '同济大学，土木工程学士、硕士']

  - block: focus-areas
    id: research
    content:
      title: '研究方向'
      subtitle: '三个相互关联的研究方向'
      text: '每个方向均设有独立页面，介绍研究内涵、代表性方法与相关论文。'
      items:
        - name: '构筑材料与力学超材料'
          description: '设计具有可编程非线性响应、多稳态、屈曲与可调力学性能的材料与结构。'
          image: 'research/area-b.jpg'
          url: '/zh-cn/research/architected-materials/'
          cta_text: '了解更多'
          topics:
            - 力学超材料
            - 多稳态
            - 屈曲
            - 可编程响应
        - name: '多功能材料与结构'
          description: '研究磁-力耦合与磁-电-力耦合、可编程驱动、传感与多功能力学系统。'
          image: 'research/area-c.jpg'
          url: '/zh-cn/research/multifunctional-materials/'
          cta_text: '了解更多'
          topics:
            - 磁-力耦合
            - 力-电耦合
            - 可编程驱动
            - 传感
        - name: '物理智能与先进应用'
          description: '探索融合力学适应性、驱动与传感的智能结构、软体机器人系统与生物医疗器件。'
          image: 'research/area-d.jpg'
          url: '/zh-cn/research/physical-intelligence/'
          cta_text: '了解更多'
          topics:
            - 智能结构
            - 软体机器人
            - 生物医疗器件
    design:
      layout: 'cards'

  - block: content-collection
    id: publications
    content:
      title: '代表性论文'
      text: '课题组精选论文。完整列表请见[论文发表](/publications/)页面。'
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
      title: '招生与合作'
      text: |-
        <div class="lab-opportunities">
          <div><h3>招生招聘</h3><p>欢迎力学、机械、土木、机器人、材料、计算机等专业的同学和研究人员申请研究助理、硕博研究生及博士后岗位。</p><a href="openings/">查看招生信息 →</a></div>
          <div id="industry-opportunities"><h3>校企合作</h3><p>欢迎各行业企业与我们交流研发需求，共同开展技术攻关、产品设计、工艺改进、测试验证与人才培养。</p><a href="industry/">了解合作项目 →</a></div>
        </div>
        <p style="text-align:center;font-size:1rem">申请与合作咨询 · <a href="mailto:zhaoz@gbu.edu.cn">zhaoz@gbu.edu.cn</a></p>

  - block: markdown
    id: funding
    content:
      title: '基金支持'
      text: |-
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.25rem;text-align:center">
        <figure style="margin:0;padding:1.25rem;border:1px solid #dbe4ee;border-radius:1rem;background:white"><img src="../uploads/gbu-logo.png" alt="大湾区大学" style="width:100%;max-width:19rem;height:6rem;object-fit:contain;margin:0 auto" loading="lazy"><figcaption style="margin:.75rem 0 0;color:#244464;font-size:1rem"><strong>科研资助</strong></figcaption></figure>
        <figure style="margin:0;padding:1.25rem;border:1px solid #dbe4ee;border-radius:1rem;background:white"><img src="../uploads/wanghe-logo.png" alt="东莞市望核科技有限公司" style="width:100%;max-width:19rem;height:6rem;object-fit:contain;margin:0 auto" loading="lazy"><figcaption style="margin:.75rem 0 0;color:#244464;font-size:1rem"><strong>校企合作资助</strong></figcaption></figure>
        </div>
        <p style="text-align:center">衷心感谢大湾区大学和东莞市望核科技有限公司对课题组的支持。</p>
---
