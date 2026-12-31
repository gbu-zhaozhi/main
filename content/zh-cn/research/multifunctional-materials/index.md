---
title: '信息物理智能：嵌入式感知与自适应控制'
summary: '智能在机械中涌现。我们研究如何将材料与结构自身的物理智能同嵌入式感知和反馈控制相结合。以软体夹爪为例，柔性夹指会顺着物体轮廓自然贴合，控制器再根据传感信号调节抓力。'
diagram_alt: '控制器向软体夹爪发送指令，传感信号反馈给控制器'
date: 2026-10-14
weight: 30
show_date: false
show_date_updated: false
share: false
profile: false
image:
  placement: 2
tags:
  - 磁-力耦合
  - 力-电耦合
  - 可编程驱动
  - 传感

authors:
  - me
---
**智能在机械中涌现。** 材料和结构凭借自身的几何形状、刚度和变形特性，直接适应环境变化。我们把这种能力称为**物理智能**。当它与嵌入式感知和反馈控制协同工作时，便构成了我们所研究的**信息物理智能**。

以磁控软体夹爪为例，设想它要抓住草莓，又不能把果实压伤。

- **材料如何适应？** 磁场使夹爪弯曲。接触草莓后，柔软的夹指顺着果实的轮廓变形，无需控制器逐点指定弯曲的角度。
- **算法如何调节？** 传感器把夹指的变形转成电信号。嵌入式控制器据此估计接触状态，调整磁场，让夹爪收紧或放松。新的变形又产生下一次反馈。

**智能体现在两者如何配合。** 夹指的形状和软硬程度决定它怎样贴合物体，也影响传感器能测到什么。我们研究如何一起设计材料结构、磁化分布和传感方式，让器件本身承担一部分适应任务，减轻控制器的负担。

## 研究内容

- **磁-力耦合。** 通过微结构与磁化图案编程硬磁、软磁材料在外加磁场下的变形。
- **磁-电-力耦合响应。** 协同设计力学变形与电学输出的磁驱动软材料构筑结构，使单一结构兼具驱动与传感功能。
- **可编程驱动。** 设计磁化图案与几何构型，使同一结构在不同外加磁场下产生不同运动。
- **实验表征。** 搭建磁驱动与电学测量平台，将预测的耦合响应与实测结果相互校核。

## 代表性成果

- **Dual-programmable architected magnetic soft materials: tuning mechano-electric responses by inverse design**，*Advanced Functional Materials*，36(44), e00068（2026）。
- **Multiphysics topology optimization of magnetic materials with continuous magnetization orientations**，*Mechanics of Materials*，198, 105089（2024）。
- **Encoding reprogrammable properties into magneto-mechanical materials via topology optimization**，*npj Computational Materials*，9(57), 1–11（2023）。

完整列表请见[论文发表](/publications/)页面。
