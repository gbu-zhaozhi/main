---
title: '信息物理智能：结构响应与反馈控制'
summary: '智能在机械中涌现。我们探索材料和结构自适应的物理机制，用拓扑优化把响应方式编码进几何构型与磁化分布。以软体夹爪为例，夹指靠自身柔性贴合物体，控制器再根据变形信号调节抓力。'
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
**智能在机械中涌现。** 柔性结构接触物体时，会凭借自身形状和刚度直接做出响应，像一种机械反射。我们研究这种**物理智能**背后的机制，并用拓扑优化将所需的响应编码进材料布局和磁化分布。当结构的变形成为控制器的输入，而控制器又反过来调节结构的运动时，两者就形成了**信息物理智能**的反馈回路。

以磁控软体夹爪为例，设想它要抓住草莓，又不能把果实压伤。

- **材料如何适应？** 磁场使夹爪弯曲。接触草莓后，柔软的夹指顺着果实的轮廓变形，无需控制器逐点指定弯曲的角度。
- **算法如何调节？** 传感器把夹指的变形转成电信号。控制器据此估计接触状态，调整磁场，让夹爪收紧或放松。新的变形又产生下一次反馈。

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
