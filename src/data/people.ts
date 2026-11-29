import type { Person, PersonLink, PeopleGroup, Alumnus } from './types';

// Faculty biographies follow their university profiles; portraits were supplied by the lab.
export const faculty: Person[] = [
  {
    name: 'Qiuguo Zhu (朱秋国)',
    role: 'Professor, Zhejiang University',
    roleZh: '浙江大学教授',
    bio: 'Qiuguo Zhu is a Professor in the College of Control Science and Engineering at Zhejiang University. His research focuses on legged robotics and learning and control for intelligent robots, spanning humanoid and quadrupedal systems with an emphasis on locomotion and perception in complex environments.',
    bioZh:
      '朱秋国是浙江大学控制科学与工程学院教授，主要研究足式机器人及智能机器人的学习与控制，涵盖人形与四足机器人系统，重点关注复杂环境中的运动与感知。',
    image: '/images/people/zhuqiuguo.jpg',
    imageCrop: { x: 0, y: 0, size: 531, width: 531, height: 711 },
    links: [
      {
        label: 'University profile',
        labelZh: '浙江大学个人主页',
        icon: 'website',
        href: 'https://person.zju.edu.cn/0011353/0.html',
      },
      { label: 'Email', labelZh: '电子邮箱', icon: 'email', href: 'mailto:qgzhu@zju.edu.cn' },
    ],
  },
  {
    name: 'Jun Wu (吴俊)',
    role: 'Professor, Zhejiang University',
    roleZh: '浙江大学教授',
    bio: 'Jun Wu is a Professor in the College of Control Science and Engineering at Zhejiang University. His research focuses on planning and control for humanoid robots, multi-agent systems, and networked control, with applications to robot motion and coordinated autonomy.',
    bioZh:
      '吴俊是浙江大学控制科学与工程学院教授，主要研究人形机器人的规划与控制、多智能体系统和网络化控制，面向机器人运动与协同自主行为等应用。',
    image: '/images/people/wujun.jpg',
    imageCrop: { x: 0, y: 0, size: 531, width: 531, height: 711 },
    links: [
      {
        label: 'University profile',
        labelZh: '浙江大学个人主页',
        icon: 'website',
        href: 'https://person.zju.edu.cn/0094198',
      },
      { label: 'Email', labelZh: '电子邮箱', icon: 'email', href: 'mailto:junwuapc@zju.edu.cn' },
    ],
  },
];

const links = (email: string, homepage?: string, github?: string): PersonLink[] => [
  ...(homepage
    ? [{ label: 'Personal page', labelZh: '个人主页', icon: 'website' as const, href: homepage }]
    : []),
  ...(email.includes('@')
    ? [{ label: 'Email', labelZh: '电子邮箱', icon: 'email' as const, href: `mailto:${email}` }]
    : []),
  ...(github
    ? [{ label: 'GitHub', labelZh: 'GitHub', icon: 'github' as const, href: github }]
    : []),
];

// Current members imported from info.xlsx. Missing photos and links remain intentionally absent.
export const peopleGroups: PeopleGroup[] = [
  {
    id: 'postdocs',
    title: 'Postdocs',
    titleZh: '博士后',
    members: [
      {
        name: 'Ash Wan (万耀城)',
        interests: 'Robot Navigation',
        interestsZh: '机器人导航',
        image: '/images/people/ash-wan.jpg',
        links: links(
          'yaw_sang94@hotmail.com',
          'https://scholar.google.com/citations?user=FQfXLUEAAAAJ&hl=en',
          'https://github.com/AshWan13',
        ),
      },
    ],
  },
  {
    id: 'phd-students',
    title: 'PhD Students',
    titleZh: '博士研究生',
    members: [
      {
        name: 'Qianshi Wang (王谦实)',
        year: 2025,
        interests: 'Reinforcement Learning, Humanoid',
        interestsZh: '强化学习、人形机器人',
        image: '/images/people/wangqianshi.jpg',
        imageCrop: { x: 1260, y: 1060, size: 1680, width: 5568, height: 3712 },
        links: links('wang1qian2shi3@163.com'),
      },
      {
        name: 'Ruiqi Yu (于瑞骐)',
        year: 2024,
        interests: 'Humanoid & legged robot learning, perceptive locomotion, whole-body control',
        interestsZh: '人形与足式机器人学习、感知驱动的运动、全身控制',
        image: '/images/people/yuruiqi.jpg',
        imageCrop: { x: 820, y: 1580, size: 960, width: 2212, height: 3930 },
        links: links(
          'yrq@zju.edu.cn',
          'https://scholar.google.com.tw/citations?user=Tp8vRJUAAAAJ&hl=zh-CN&oi=ao',
        ),
      },
      {
        name: 'Liang Wang (王亮)',
        year: 2025,
        interests: 'Legged robotics; locomotion and navigation; whole-body control',
        interestsZh: '足式机器人、运动与导航、全身控制',
        image: '/images/people/wang-liang.jpg',
        links: links(
          '3210102182@zju.edu.cn',
          'https://myoooofall.github.io/',
          'https://github.com/myoooofall',
        ),
      },
      {
        name: 'Jing Wang (王菁)',
        year: 2026,
        interests: 'Motion Control',
        interestsZh: '运动控制',
        image: '/images/people/wang-jing.jpg',
        imageCrop: { x: 0, y: 482, size: 1276, width: 1276, height: 1758 },
        links: links('w.j@zju.edu.cn'),
      },
      {
        name: 'Shuailong Mou (牟帅龙)',
        year: 2026,
        interests: 'Humanoid Robots, Reinforcement Learning',
        interestsZh: '人形机器人、强化学习',
        image: '/images/people/mou-shuailong.jpg',
        links: links('slmou@zju.edu.cn'),
      },
      {
        name: 'Kunyi Tang (汤坤逸)',
        year: 2026,
        interests: 'Manipulation, Agents, JEPA',
        interestsZh: '机器人操作、智能体、JEPA',
        image: '/images/people/tang-kunyi.jpg',
        links: links(
          'walavave@gmail.com',
          'https://oionus.github.io/',
          'https://github.com/oionus',
        ),
      },
      {
        name: 'Tian Mu (穆天)',
        year: 2024,
        interests: 'Humanoid Robots, Perception-Control Integration, Embodied Intelligence',
        interestsZh: '人形机器人、感知控制一体化、具身智能',
        image: '/images/people/mu-tian.jpg',
        imageCrop: { x: -30, y: 0, size: 700, width: 640, height: 853 },
        links: links('tianmuyaonuli@gmail.com'),
      },
    ],
  },
  {
    id: 'master-students',
    title: 'Master Students',
    titleZh: '硕士研究生',
    members: [
      {
        name: 'Dong Xie (谢东)',
        year: 2025,
        interests: 'Humanoid Loco-Manipulation; reinforcement learning',
        interestsZh: '人形机器人移动操作、强化学习',
        image: '/images/people/xie-dong.jpg',
        links: links('seanxd0727@163.com'),
      },
      {
        name: 'Wei Liu (刘炜)',
        year: 2026,
        interests: 'Humanoid Robots, Reinforcement Learning, Human-Robot Collaboration',
        interestsZh: '人形机器人、强化学习、人机协作',
        image: '/images/people/liu-wei.jpg',
        links: links('mavrick1806@gmail.com'),
      },
      {
        name: 'Dachuang Wei (魏大创)',
        year: 2024,
        interests: 'Navigation / AI Agent',
        interestsZh: '导航、AI 智能体',
        links: links('22460230@zju.edu.cn'),
      },
      {
        name: 'Shupei Gong (龚树培)',
        year: 2025,
        interests: 'Reinforcement Learning for VLA Models, VLA Interpretability, AI Agents',
        interestsZh: 'VLA 模型的强化学习、VLA 可解释性、AI 智能体',
        image: '/images/people/gong-shupei.jpg',
        links: links('gongsp@zju.edu.cn', undefined, 'https://github.com/ffifdyop'),
      },
      {
        name: 'Yuan Hao (蒿远)',
        year: 2025,
        interests: 'Whole-Body Control, Perceptive Locomotion, Embodied Skill Learning',
        interestsZh: '全身控制、感知驱动的运动、具身技能学习',
        image: '/images/people/hao-yuan.jpg',
        links: links('22532003@zju.edu.cn'),
      },
      {
        name: 'Shuai Wang (王率)',
        year: 2025,
        interests: 'Humanoid robot, whole-body control',
        interestsZh: '人形机器人、全身控制',
        links: links('wshuai@zju.edu.cn'),
      },
      {
        name: 'Haojie Zhang (章昊杰)',
        year: 2025,
        interests: 'Robotic Manipulation, VLA',
        interestsZh: '机器人操作、VLA',
        image: '/images/people/zhang-haojie.jpg',
        links: links('22532038@zju.edu.cn'),
      },
      {
        name: 'Yiwen Wang (王艺文)',
        year: 2024,
        interests: 'Humanoid Robots, Reinforcement Learning',
        interestsZh: '人形机器人、强化学习',
        image: '/images/people/wang-yiwen.jpg',
        imageCrop: { x: 260, y: 200, size: 420, width: 960, height: 640 },
        links: links('22432025@zju.edu.cn'),
      },
      {
        name: 'Shuaichen Zhang (张帅辰)',
        year: 2025,
        interests: 'Humanoid Robots, Vision-Language-Action Models',
        interestsZh: '人形机器人、视觉—语言—动作模型',
        image: '/images/people/zhang-shuaichen.jpg',
        links: links('rgzsc246@126.com'),
      },
      {
        name: 'Dawei Zhang (张大为)',
        year: 2024,
        interests: 'RL, whole-body control',
        interestsZh: '强化学习、全身控制',
        links: links('22460226@zju.edu.cn'),
      },
      {
        name: 'Xinyu Feng (冯新宇)',
        year: 2024,
        interests: 'Humanoid Whole-Body Control',
        interestsZh: '人形机器人全身控制',
        links: links('2073432742@qq.com'),
      },
      {
        name: 'Xiang Sun (孙翔)',
        year: 2026,
        interests: 'Motion Control',
        interestsZh: '运动控制',
        image: '/images/people/sun-xiang.jpg',
        imageCrop: { x: 12, y: 16, size: 624, width: 648, height: 640 },
        links: links('22632124zju.edu.cn'),
      },
      {
        name: 'Xinyi Li (李欣怡)',
        year: 2026,
        interests: 'Humanoid Motion Control, Sensorimotor Integration',
        interestsZh: '人形机器人运动控制、感知运动一体化',
        image: '/images/people/li-xinyi.jpg',
        imageCrop: { x: 190, y: 620, size: 900, width: 1280, height: 1920 },
        links: links('22632009@zju.cn'),
      },
      {
        name: 'Zetong Jing (荆则通)',
        year: 2024,
        interests: 'Perceptive Locomotion, Imitation Learning',
        interestsZh: '感知驱动的运动、模仿学习',
        links: links('jzt22460224@163.com'),
      },
      {
        name: 'Zhexu Ren (任哲谞)',
        year: 2024,
        interests: 'Robotic Manipulation',
        interestsZh: '机器人操作',
        image: '/images/people/ren-zhexu.jpg',
        links: links('545242836@qq.com', undefined, 'https://github.com/rzxmax'),
      },
    ],
  },
];

for (const group of peopleGroups) {
  group.members.sort(
    (left, right) =>
      (left.year ?? Number.POSITIVE_INFINITY) - (right.year ?? Number.POSITIVE_INFINITY),
  );
}

// Mustofa has no Chinese name. Records retain board order here for source checking.
// YYYY or YYYY-MM preserves the source precision; omitted dates/degrees are unknown.
// Degree estimates follow the user's duration rule and are stored explicitly, not inferred at runtime.
// See docs/ALUMNI_WHITEBOARD.md for the transcription, corrections, and uncertainty notes.
export const alumni: Alumnus[] = [
  // Whiteboard column 1.
  { name: 'Chao Li (李超)', startDate: '2012', endDate: '2015-12' },
  { name: 'Xuechao Jia (贾学超)', startDate: '2012', endDate: '2015-03' },
  { name: 'Chengjie Lyu (吕铖杰)', startDate: '2012', endDate: '2015-03' },
  { name: 'Jieyu Lei (雷杰宇)', startDate: '2012', endDate: '2015-03' },
  {
    name: 'Yichao Mao (毛翊超)',
    startDate: '2012',
    endDate: '2018',
    degree: 'phd',
    degreeBasis: 'duration',
  },
  { name: 'Yidong Zhao (赵逸栋)', startDate: '2012', endDate: '2016-03' },
  { name: 'Chunliang Wang (王春亮)', startDate: '2012', endDate: '2013-06' },
  { name: 'Yaliang Wang (王亚亮)', startDate: '2012', endDate: '2014-08' },
  { name: 'Jiang Yi (易江)', startDate: '2013-02', endDate: '2017-03' },
  { name: 'Yili Hong (洪伊丽)', startDate: '2013-01', endDate: '2014-06' },
  {
    name: 'Haoxian Wu (伍浩贤)',
    startDate: '2013-08',
    endDate: '2016-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Chuan Li (李川)', startDate: '2013-09', endDate: '2017-03' },
  { name: 'Weinan Wu (吴伟男)', startDate: '2013-09', endDate: '2017-03' },
  { name: 'Binxin Wang (王斌鑫)', startDate: '2013-09', endDate: '2014-06' },
  {
    name: 'Yang Li (李阳)',
    startDate: '2014-09',
    endDate: '2017-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Kun Zhou (周坤)',
    startDate: '2014-09',
    endDate: '2017-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Dongdong Yu (余冬冬)',
    startDate: '2014-09',
    endDate: '2017-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Lisen Jin (金礼森)', startDate: '2014-11' },
  // Whiteboard column 2.
  {
    name: 'Yun Liu (留云)',
    startDate: '2015-03',
    endDate: '2018-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Pengcheng Wang (王鹏程)',
    startDate: '2015-08',
    endDate: '2018-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Chu Wang (王楚)',
    startDate: '2015-09',
    endDate: '2018-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Yida Li (李奕达)', startDate: '2015-07', endDate: '2019-05' },
  { name: 'Tuo Shi (石拓)', startDate: '2015-09', endDate: '2019-04' },
  { name: 'Bo Peng (彭勃)', startDate: '2016-10', endDate: '2020-04' },
  { name: 'Chaofeng Jiang (姜朝峰)', startDate: '2016-10', endDate: '2020-05' },
  { name: 'Youling Zhang (张有陵)', startDate: '2016-01', endDate: '2018-06' },
  { name: 'Mustofa', startDate: '2016-10', endDate: '2021-09' },
  {
    name: 'Jing Xu (徐静)',
    startDate: '2017-03',
    endDate: '2025',
    degree: 'phd',
    degreeBasis: 'duration',
  },
  {
    name: 'Jiwen Shi (史继文)',
    startDate: '2017-02',
    endDate: '2020-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Peizheng Yuan (袁培正)', startDate: '2016-09', endDate: '2017-06' },
  {
    name: 'Peng Zou (邹鹏)',
    startDate: '2017-08',
    endDate: '2020-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Qingbiao Li (李庆标)', startDate: '2017-06', endDate: '2017-09' },
  {
    name: 'Zunwang Ma (马尊旺)',
    startDate: '2017-07',
    endDate: '2020-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Peng Gao (高鹏)' },
  {
    name: 'Qingteng Zhao (赵庆腾)',
    startDate: '2018-03',
    endDate: '2021-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Mengqi Dai (戴梦奇)' },
  // Whiteboard column 3.
  {
    name: 'Sihan Zhang (张思涵)',
    startDate: '2018-03',
    endDate: '2021-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Taotao Huang (黄涛涛)',
    startDate: '2018-07',
    endDate: '2021-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Jianshu Dong (董建树)', startDate: '2017-10', endDate: '2019-06' },
  { name: 'Pei Wang (王裴)', startDate: '2018-07', endDate: '2022-04' },
  {
    name: 'Duo Xu (许铎)',
    startDate: '2019-06',
    endDate: '2022-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Yitao Zhu (朱一韬)',
    startDate: '2019-07',
    endDate: '2022-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Yuxia Wang (王裕霞)',
    startDate: '2019-09',
    endDate: '2022-06',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Chaojie Yan (颜超杰)',
    startDate: '2019-07',
    endDate: '2022-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Zhicheng Wang (王志成)',
    startDate: '2018-10',
    endDate: '2026-06',
    degree: 'phd',
    degreeBasis: 'confirmed',
  },
  {
    name: 'Peng Zhu (竺鹏)',
    startDate: '2019-06',
    endDate: '2023-06',
    degree: 'master',
    degreeBasis: 'confirmed',
  },
  { name: 'Jiaxuan Zhang (张家轩)', startDate: '2019-02', endDate: '2023-03' },
  { name: 'Taiwen Yang (杨太文)', startDate: '2018-10', endDate: '2023-03' },
  {
    name: 'Yafei Li (李亚飞)',
    startDate: '2019-09',
    endDate: '2022-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Cenqin Li (李岑芹)', startDate: '2019-09', endDate: '2024-06' },
  {
    name: 'Chengyang Zhang (张呈阳)',
    startDate: '2020-07',
    endDate: '2023-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Jinpeng Niu (牛锦鹏)',
    startDate: '2020-08',
    endDate: '2023-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  // Whiteboard column 4.
  {
    name: 'Ruikai Dai (戴瑞凯)',
    startDate: '2021-07',
    endDate: '2024-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Yixiao Zheng (郑一笑)',
    startDate: '2021-07',
    endDate: '2024-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Chao Yang (杨超)', startDate: '2020-10', endDate: '2024-04' },
  {
    name: 'Shangbin Jia (贾尚斌)',
    startDate: '2021-07',
    endDate: '2024-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Zhifei Shen (申志飞)',
    startDate: '2021-07',
    endDate: '2024-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Yizhang Wen (文宜璋)',
    startDate: '2020-09',
    endDate: '2023-04',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Bohao Zhang (张亳豪)',
    startDate: '2021-07',
    endDate: '2024-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Shihao Liang (梁世豪)',
    startDate: '2020-09',
    endDate: '2023-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Kunzhao Ren (任坤照)',
    startDate: '2022-09',
    endDate: '2025-06',
    degree: 'master',
    degreeBasis: 'duration',
  },
  { name: 'Wandi Wei (韦婉笛)', startDate: '2020-10', endDate: '2025-03' },
  {
    name: 'Yaojie Shen (沈尧杰)',
    startDate: '2023-07',
    endDate: '2026-06',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Shixin Luo (罗世鑫)',
    startDate: '2023-07',
    endDate: '2026-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Songbo Li (李松波)',
    startDate: '2023-07',
    endDate: '2026-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Yinuo Yu (俞一诺)',
    startDate: '2023-07',
    endDate: '2026-06',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Tianhao Zhao (赵天豪)',
    startDate: '2022-09',
    endDate: '2025-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  // Whiteboard column 5.
  {
    name: 'Yuzhu Su (苏昱竹)',
    startDate: '2022-09',
    endDate: '2025-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Yanwei Hu (胡鄢伟)',
    startDate: '2023-07',
    endDate: '2026-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Jiaqi Zhang (张家齐)',
    startDate: '2023-07',
    endDate: '2026-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Di Meng (孟荻)',
    startDate: '2023-08',
    endDate: '2026-06',
    degree: 'master',
    degreeBasis: 'duration',
  },
  {
    name: 'Chaoyu Xue (薛超予)',
    startDate: '2021-07',
    endDate: '2024-03',
    degree: 'master',
    degreeBasis: 'duration',
  },
];

// Graduation year descending, Ph.D. first within each year, then stable board order.
// Months are displayed but do not reorder members within a year. Undated entries stay last.
alumni.sort((left, right) => {
  const leftYear = left.endDate?.slice(0, 4) ?? '';
  const rightYear = right.endDate?.slice(0, 4) ?? '';
  return (
    rightYear.localeCompare(leftYear) ||
    (leftYear ? Number(right.degree === 'phd') - Number(left.degree === 'phd') : 0)
  );
});
