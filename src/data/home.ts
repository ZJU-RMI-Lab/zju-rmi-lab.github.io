import { publications } from './publications.ts';

export const homeCover = {
  mission: 'Learning and control for robots that move, adapt, and interact.',
  missionZh: '让机器人学会运动、适应环境，并与真实世界交互。',
};

// Dates describe the news event: acceptance, paper release, or journal issue.
// SSR follows CReF in August; PUMA was accepted on June 25, after GUIDE
// appeared on June 9. LF2WB is a March release; START is the February issue.
const announcements = [
  {
    date: '2026-08',
    displayDate: 'Aug 2026',
    publicationId: 'yussr',
    venue: 'Conference on Robot Learning (CoRL) 2026',
    name: 'SSR',
    beforeName: '',
    beforeNameZh: '',
    afterName: ' has been accepted to the ',
    afterNameZh: ' 已被 ',
    afterVenue:
      ', advancing visually guided humanoid traversal across challenging real-world terrain.',
    afterVenueZh: ' 接收，推进视觉引导的人形机器人在具有挑战性的真实地形中的通行能力。',
  },
  {
    date: '2026-08',
    displayDate: 'Aug 2026',
    publicationId: 'hao2026cref',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    name: 'CReF',
    beforeName: '',
    beforeNameZh: '',
    afterName: ' is published in ',
    afterNameZh: ' 发表于 ',
    afterVenue:
      ', combining depth perception and proprioception for humanoid locomotion over complex terrain.',
    afterVenueZh: '，融合深度感知与本体感知，实现人形机器人在复杂地形上的运动。',
  },
  {
    date: '2026-06',
    displayDate: 'Jun 2026',
    publicationId: 'wang2026puma',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    name: 'PUMA',
    beforeName: '',
    beforeNameZh: '',
    afterName: ' has been accepted to ',
    afterNameZh: ' 已被 ',
    afterVenue:
      ', using visual foothold priors to enable agile quadruped parkour across complex terrain.',
    afterVenueZh: ' 接收，利用视觉落足点先验实现四足机器人在复杂地形中的敏捷跑酷。',
  },
  {
    date: '2026-06',
    displayDate: 'Jun 2026',
    publicationId: 'guide',
    venue: '',
    name: 'GUIDE',
    beforeName: 'We introduce ',
    beforeNameZh: '我们发布了 ',
    afterName:
      ', a new preprint on legged navigation that maintains directional awareness from onboard sensing after receiving the goal only once.',
    afterNameZh:
      ' 预印本：仅需接收一次目标，足式机器人即可通过机载感知持续保持方向感知能力，实现自主导航。',
    afterVenue: '',
    afterVenueZh: '',
  },
  {
    date: '2026-03',
    displayDate: 'Mar 2026',
    publicationId: 'luo2026look',
    venue: 'IEEE International Conference on Robotics and Automation (ICRA) 2026',
    name: 'LF2WB',
    beforeName: 'Our ',
    beforeNameZh: '我们的 ',
    afterName: ' paper, accepted to the ',
    afterNameZh: ' 论文已公开，并被 ',
    afterVenue:
      ', is now available, using terrain memory to enable backward locomotion with forward-facing vision.',
    afterVenueZh: ' 接收。该方法利用地形记忆，在仅具备前视视觉的情况下实现后退运动。',
  },
  {
    date: '2026-02',
    displayDate: 'Feb 2026',
    publicationId: 'yu2025start',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    name: 'START',
    beforeName: '',
    beforeNameZh: '',
    afterName: ' appears in the February issue of ',
    afterNameZh: ' 刊载于 ',
    afterVenue:
      ', using terrain reconstruction to enable precise locomotion across sparse footholds.',
    afterVenueZh: ' 二月刊，利用地形重建实现稀疏落足点上的精确运动。',
  },
];

// Keep News links aligned with the shared publication IDs; fall back only if a record is removed.
const publicationIds = new Set(publications.map((paper) => paper.id));
export const news = announcements.map((item) => ({
  ...item,
  href: publicationIds.has(item.publicationId)
    ? `/publications/#${item.publicationId}`
    : '/publications/',
}));

// Keep both languages together when editing the page introduction.
export const homeIntroduction = {
  beforeFaculty:
    'We are the Robotics & Machine Intelligence Lab in the College of Control Science and Engineering at Zhejiang University, led by Professors ',
  beforeFacultyZh: '我们是浙江大学控制科学与工程学院的机器人与机器智能实验室，由',
  qiuguoZhu: 'Qiuguo Zhu',
  qiuguoZhuZh: '朱秋国',
  facultyConjunction: ' and ',
  facultyConjunctionZh: '和',
  junWu: 'Jun Wu',
  junWuZh: '吴俊',
  afterFaculty:
    '. Our goal is to build robots that perceive and understand their surroundings, learn physical skills for agile movement and interaction, and act reliably in complex, unstructured environments.',
  afterFacultyZh:
    '两位教授带领。我们致力于构建能够感知和理解周围环境、学习敏捷运动与交互技能，并在复杂非结构化环境中可靠行动的机器人。',
  paragraph2:
    'We bring together perception, learning, planning, and control to advance perceptive locomotion, autonomous navigation and exploration, vision-language-action models for manipulation, humanoid whole-body control, and robust locomotion and adaptation. Across these directions, we develop methods that connect sensory information and task objectives with coordinated physical actions, enabling robots to respond to uncertainty, disturbances, and changing conditions.',
  paragraph2Zh:
    '我们融合感知、学习、规划与控制，推进感知驱动的运动、自主导航与探索、面向操作的视觉—语言—动作模型、人形机器人全身控制，以及鲁棒运动与自适应等研究。在这些方向中，我们探索将感知信息和任务目标转化为协调物理动作的方法，使机器人能够应对不确定性、外部扰动和环境变化。',
  paragraph3:
    'Our long-term goal is to create autonomous robots that transfer skills across tasks and environments, coordinate mobility and manipulation, and continually learn in the real world while carrying out useful work alongside people.',
  paragraph3Zh:
    '我们的长期目标是构建能够在不同任务和环境间迁移技能并实现协同移动与操作，在真实世界中持续学习、与人共同完成实际工作的自主机器人。',
};
