import type { ResearchArea } from './types';
import { publications } from './publications.ts';

// Topics are assigned once in publications.ts; both pages share the same chronological order.
const areas: Omit<ResearchArea, 'publications'>[] = [
  {
    id: 'locomotion',
    title: 'Perceptive Locomotion',
    titleZh: '感知驱动的运动',
    shortTitle: 'Perceptive Locomotion',
    shortTitleZh: '感知驱动的运动',
    description:
      'We integrate onboard perception with learning-based control to enable agile, robust legged locomotion in complex, unstructured environments.',
    descriptionZh:
      '我们将机载感知与基于学习的控制相结合，实现足式机器人在复杂非结构化环境中的敏捷、鲁棒运动。',
  },
  {
    id: 'navigation',
    title: 'Autonomous Navigation & Exploration',
    titleZh: '自主导航与探索',
    shortTitle: 'Navigation & Exploration',
    shortTitleZh: '导航与探索',
    description:
      'We develop spatial representations, planning methods, and learned policies for goal-directed navigation and coordinated exploration in unknown environments.',
    descriptionZh: '我们研究空间表征、规划方法与学习策略，实现未知环境中面向目标的导航与协同探索。',
  },
  {
    id: 'manipulation',
    title: 'Vision-Language-Action for Manipulation',
    titleZh: '面向操作的视觉—语言—动作模型',
    shortTitle: 'VLA manipulation',
    shortTitleZh: '视觉—语言—动作操作',
    description:
      'We develop vision-language-action models that connect visual understanding and language instructions with robot actions for generalizable manipulation across objects, tasks, and environments.',
    descriptionZh:
      '我们研究视觉—语言—动作模型，将视觉理解和语言指令与机器人动作相连接，实现跨物体、跨任务和跨环境泛化的操作。',
  },
  {
    id: 'whole-body',
    title: 'Humanoid Whole-Body Control',
    titleZh: '人形机器人全身控制',
    shortTitle: 'Whole-body control',
    shortTitleZh: '全身控制',
    description:
      'We develop whole-body control methods that coordinate the legs, torso, and arms for balanced, agile humanoid motion and physical interaction.',
    descriptionZh:
      '我们研究协调双腿、躯干与双臂的全身控制方法，实现人形机器人平衡、敏捷的运动与物理交互。',
  },
  {
    id: 'control',
    title: 'Robust Locomotion & Adaptation',
    titleZh: '鲁棒运动与自适应',
    shortTitle: 'Locomotion & adaptation',
    shortTitleZh: '运动与自适应',
    description:
      'We develop learning-based controllers that use proprioception and state estimation to achieve stable, efficient locomotion and adapt to disturbances and changing dynamics.',
    descriptionZh:
      '我们研究基于学习的控制器，利用本体感知与状态估计实现稳定、高效的运动，并适应外部扰动和动力学变化。',
  },
];

export const research: ResearchArea[] = areas.map((area) => ({
  ...area,
  publications: publications
    .filter((paper) => paper.topics[0] === area.id)
    .map((paper) => paper.id),
}));

// Keep both languages together when editing the page introduction.
export const researchIntroduction = {
  paragraph1:
    'Our research connects perception, learning, planning, and control to enable autonomous movement and interaction in complex, unstructured environments. We develop methods that bring together sensory information, task objectives, and robot dynamics to produce agile, robust, and adaptable behavior.',
  paragraph1Zh:
    '我们融合感知、学习、规划与控制，研究机器人在复杂非结构化环境中的自主运动与交互。通过结合感知信息、任务目标和机器人动力学，我们开发能够实现敏捷、鲁棒且具备适应能力的机器人行为的方法。',
  paragraph2:
    'Our five research themes address complementary aspects of this challenge: using perception to guide locomotion, navigating and exploring unknown spaces, grounding language and vision in manipulation, coordinating humanoid whole-body motion, and adapting locomotion to disturbances and changing dynamics.',
  paragraph2Zh:
    '我们的五个研究方向从相互补充的角度应对这一挑战：以感知引导运动，在未知空间中导航与探索，将语言与视觉理解落实为操作行为，协调人形机器人的全身运动，以及使运动控制适应扰动和动力学变化。',
  paragraph3:
    'Across these themes, we emphasize the connection between intelligent decision-making and reliable physical execution. Our long-term objective is to integrate these capabilities into autonomous robots that generalize across tasks and environments and coordinate movement with purposeful interaction.',
  paragraph3Zh:
    '贯穿这些研究方向，我们重视智能决策与可靠物理执行的结合。我们的长期目标是将这些能力融入自主机器人，使其能够跨任务、跨环境泛化，并将移动与面向目标的交互相协调。',
};
