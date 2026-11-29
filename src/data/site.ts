export const site = {
  name: 'Robotics & Machine Intelligence Lab',
  shortName: 'RMI Lab',
  chineseName: '机器人与机器智能实验室',
  school: 'College of Control Science and Engineering',
  schoolZh: '控制科学与工程学院',
  university: 'Zhejiang University',
  universityZh: '浙江大学',
  location: 'Hangzhou, China',
  locationZh: '中国杭州',
  description:
    'We study how robots perceive, learn, and move in the real world, bringing together robot dynamics, learning-based control, and autonomous navigation.',
  descriptionZh:
    '我们融合机器人动力学、基于学习的控制与自主导航，研究机器人如何在真实世界中感知、学习和运动。',
  youtube: 'https://www.youtube.com/@RoboticsMachineIntelligenceLab',
  github: '', // Add the official lab account URL when it is available.
};

export const navigation = [
  { key: 'home', label: 'Home', labelZh: '首页', path: '/' },
  { key: 'research', label: 'Research', labelZh: '研究方向', path: '/research/' },
  { key: 'publications', label: 'Publications', labelZh: '论文成果', path: '/publications/' },
  { key: 'people', label: 'People', labelZh: '团队成员', path: '/people/' },
  { key: 'media', label: 'Media', labelZh: '研究视频', path: '/media/' },
] as const;
