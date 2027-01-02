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
      subtitle_lines:
        - '万物趋于无序，设计赋予秩序。'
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
      intro: '赵志课题组研究智能材料与结构的设计优化，结合计算力学、增材制造与实验测试，探索软体机器人和生物医疗器件的设计与应用。我们与企业紧密合作，共同解决产品设计、制造和测试中的工程难题。'
      news: '最新动态'
      all_news: '全部新闻'
      history:
        - ['2025–2026', '伊利诺伊大学厄巴纳-香槟分校（UIUC），博士后']
        - ['2019–2025', 'UIUC，土木工程博士']
        - ['2012–2019', '同济大学，土木工程学士、硕士']

  - block: research-papers
    id: research
    content:
      title: '研究方向与代表性论文'
      examples:
        architected-materials:
          caption: 补充视频 S1 · 加载与卸载时，黑线为实验，红线为仿真。
          work: 从目标应力–应变曲线出发，我们优化两层软材料的形状和连接位置，再用拉伸实验检验仿真能否预测应力骤降的位置和幅度。
          summary: 我们从目标性能出发，反推材料应分布在哪里、不同部分应如何连接。结合非线性力学与多物理场仿真，我们研究如何通过拓扑优化控制结构在载荷和磁场作用下的变形与失稳。
        multifunctional-materials:
          caption: 论文图 3 · 实测中心位移约 5.7 mm，每周期平均电荷变化量为 432 pC。
          work: 我们同时优化薄膜的面外位移和输出电荷。图中展示了多层结构、优化后的设计 2-2，以及周期磁场下的实验结果。
          summary: 智能在机械中涌现。我们探索材料和结构自适应的物理机制，用拓扑优化把响应方式编码进几何构型与磁化分布。以软体夹爪为例，夹指靠自身柔性贴合物体，控制器再根据变形信号调节抓力。
        physical-intelligence:
          caption: 补充视频 S1 · 左侧为仿真，右侧为实验。彩色图显示水平和竖直位移。
          work: 为控制离体组织的双轴拉伸与压缩，我们协同优化软体机器人的形状与磁化方向，再用外部磁场驱动机器人，测量组织各处的位移。
          summary: 我们研究软体机器人与生物医学器件如何适应不同的接触条件。通过结合柔性材料、无线驱动与感知技术，探索精细抓取、运动辅助和组织刺激等应用。

  - block: markdown
    id: openings
    content:
      title: '招生与合作'
      text: |-
        <div class="lab-opportunities">
          <div><h3>招生招聘</h3><p>欢迎力学、机械、土木、机器人、材料、计算机等专业的同学和研究人员申请研究助理、硕博研究生及博士后岗位。</p><a href="openings/">查看招生信息 →</a></div>
          <div><h3>学术合作</h3><p>欢迎高校和科研院所的同行与我们交流研究想法，共同开展跨学科研究、联合申请项目、培养学生。</p><a href="contact/">联系课题组 →</a></div>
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
