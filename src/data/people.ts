import type { Person, PersonLink, PeopleGroup, LabAlumniCohort } from './types';

// Faculty biographies follow their university profiles; portraits were supplied by the lab.
export const faculty: Person[] = [
  {
    name: 'Qiuguo Zhu (朱秋国)',
    role: 'Professor, Zhejiang University',
    bio: 'Qiuguo Zhu is a Professor in the College of Control Science and Engineering at Zhejiang University. His research focuses on legged robotics and learning and control for intelligent robots, spanning humanoid and quadrupedal systems with an emphasis on locomotion and perception in complex environments.',
    image: '/images/people/zhuqiuguo.jpg',
    imageCrop: { x: 0, y: 0, size: 531, width: 531, height: 711 },
    links: [
      {
        label: 'University profile',
        icon: 'website',
        href: 'https://person.zju.edu.cn/0011353/0.html',
      },
      { label: 'Email', icon: 'email', href: 'mailto:qgzhu@zju.edu.cn' },
    ],
  },
  {
    name: 'Jun Wu (吴俊)',
    role: 'Professor, Zhejiang University',
    bio: 'Jun Wu is a Professor in the College of Control Science and Engineering at Zhejiang University. His research focuses on planning and control for humanoid robots, multi-agent systems, and networked control, with applications to robot motion and coordinated autonomy.',
    image: '/images/people/wujun.jpg',
    imageCrop: { x: 0, y: 0, size: 531, width: 531, height: 711 },
    links: [
      { label: 'University profile', icon: 'website', href: 'https://person.zju.edu.cn/0094198' },
      { label: 'Email', icon: 'email', href: 'mailto:junwuapc@zju.edu.cn' },
    ],
  },
];

const links = (email: string, homepage?: string, github?: string): PersonLink[] => [
  ...(homepage ? [{ label: 'Personal page', icon: 'website' as const, href: homepage }] : []),
  ...(email.includes('@')
    ? [{ label: 'Email', icon: 'email' as const, href: `mailto:${email}` }]
    : []),
  ...(github ? [{ label: 'GitHub', icon: 'github' as const, href: github }] : []),
];

// Current members imported from info.xlsx. Missing photos and links remain intentionally absent.
export const peopleGroups: PeopleGroup[] = [
  {
    id: 'postdocs',
    title: 'Postdocs',
    members: [
      {
        name: 'Ash Wan (万耀城)',
        interests: 'Robot Navigation',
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
    members: [
      {
        name: 'Qianshi Wang (王谦实)',
        year: 2025,
        interests: 'Reinforcement Learning, Humanoid',
        image: '/images/people/wangqianshi.jpg',
        imageCrop: { x: 1400, y: 1200, size: 1400, width: 5568, height: 3712 },
        links: links('wang1qian2shi3@163.com'),
      },
      {
        name: 'Ruiqi Yu (于瑞骐)',
        year: 2024,
        interests: 'Humanoid & legged robot learning, perceptive locomotion, whole-body control',
        image: '/images/people/yuruiqi.jpg',
        imageCrop: { x: 900, y: 1660, size: 800, width: 2212, height: 3930 },
        links: links(
          'yrq@zju.edu.cn',
          'https://scholar.google.com.tw/citations?user=Tp8vRJUAAAAJ&hl=zh-CN&oi=ao',
        ),
      },
      {
        name: 'Liang Wang (王亮)',
        year: 2025.9,
        interests: 'Legged robotics; locomotion and navigation; whole-body control',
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
        image: '/images/people/wang-jing.jpg',
        imageCrop: { x: 0, y: 482, size: 1276, width: 1276, height: 1758 },
        links: links('w.j@zju.edu.cn'),
      },
      {
        name: 'Shuailong Mou (牟帅龙)',
        year: 2026,
        interests: 'Humanoid Robots, Reinforcement Learning',
        image: '/images/people/mou-shuailong.jpg',
        links: links('slmou@zju.edu.cn'),
      },
      {
        name: 'Kunyi Tang (汤坤逸)',
        year: 2026,
        interests: 'Manipulation, Agents, JEPA',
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
        image: '/images/people/mu-tian.jpg',
        links: links('tianmuyaonuli@gmail.com'),
      },
    ],
  },
  {
    id: 'master-students',
    title: 'Master Students',
    members: [
      {
        name: 'Dong Xie (谢东)',
        year: 2025,
        interests: 'Humanoid Loco-Manipulation; reinforcement learning',
        image: '/images/people/xie-dong.jpg',
        links: links('seanxd0727@163.com'),
      },
      {
        name: 'Wei Liu (刘炜)',
        year: 2026,
        interests: 'Humanoid Robots, Reinforcement Learning, Human-Robot Collaboration',
        image: '/images/people/liu-wei.jpg',
        links: links('mavrick1806@gmail.com'),
      },
      {
        name: 'Dachuang Wei (魏大创)',
        year: 2024,
        interests: 'Navigation / AI Agent',
        links: links('22460230@zju.edu.cn'),
      },
      {
        name: 'Shupei Gong (龚树培)',
        year: 2025,
        interests: 'Reinforcement Learning for VLA Models, VLA Interpretability, AI Agents',
        image: '/images/people/gong-shupei.jpg',
        links: links('gongsp@zju.edu.cn', undefined, 'https://github.com/ffifdyop'),
      },
      {
        name: 'Yuan Hao (蒿远)',
        year: 2025,
        interests: 'Whole-Body Control, Perceptive Locomotion, Embodied Skill Learning',
        image: '/images/people/hao-yuan.jpg',
        links: links('22532003@zju.edu.cn'),
      },
      {
        name: 'Shuai Wang (王率)',
        year: 2025,
        interests: 'Humanoid robot, whole-body control',
        links: links('wshuai@zju.edu.cn'),
      },
      {
        name: 'Haojie Zhang (章昊杰)',
        year: 2025,
        interests: 'Robotic Manipulation, VLA',
        image: '/images/people/zhang-haojie.jpg',
        links: links('22532038@zju.edu.cn'),
      },
      {
        name: 'Yiwen Wang (王艺文)',
        year: 2024,
        interests: 'Humanoid Robots, Reinforcement Learning',
        image: '/images/people/wang-yiwen.jpg',
        imageCrop: { x: 190, y: 50, size: 560, width: 960, height: 640 },
        links: links('22432025@zju.edu.cn'),
      },
      {
        name: 'Shuaichen Zhang (张帅辰)',
        year: 2025,
        interests: 'Humanoid Robots, Vision-Language-Action Models',
        image: '/images/people/zhang-shuaichen.jpg',
        links: links('rgzsc246@126.com'),
      },
      {
        name: 'Dawei Zhang (张大为)',
        year: 2024,
        interests: 'RL, whole-body control',
        links: links('22460226@zju.edu.cn'),
      },
      {
        name: 'Xinyu Feng (冯新宇)',
        year: 2024,
        interests: 'Humanoid Whole-Body Control',
        links: links('2073432742@qq.com'),
      },
      {
        name: 'Xiang Sun (孙翔)',
        year: 2026,
        interests: 'Motion Control',
        image: '/images/people/sun-xiang.jpg',
        imageCrop: { x: 12, y: 16, size: 624, width: 648, height: 640 },
        links: links('22632124zju.edu.cn'),
      },
      {
        name: 'Xinyi Li (李欣怡)',
        year: 2026,
        interests: 'Humanoid Motion Control, Sensorimotor Integration',
        image: '/images/people/li-xinyi.jpg',
        links: links('22632009@zju.cn'),
      },
      {
        name: 'Zetong Jing (荆则通)',
        year: 2024,
        interests: 'Perceptive Locomotion, Imitation Learning',
        links: links('jzt22460224@163.com'),
      },
      {
        name: 'Zhexu Ren (任哲谞)',
        year: 2024,
        interests: 'Robotic Manipulation',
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

// Chengyang Yue uses the common surname reading; Mustofa has no Chinese name.
// Former members transcribed from the lab history board in rw/, one column per board column.
export const alumniCohorts: LabAlumniCohort[] = [
  {
    id: 'alumni-column-1',
    members: [
      'Chao Li (李超)',
      'Xuechao Jia (贾学超)',
      'Chengjie Lyu (吕铖杰)',
      'Jieyu Lei (雷杰宇)',
      'Yichao Mao (毛翊超)',
      'Yidong Zhao (赵逸栋)',
      'Chunliang Wang (王春亮)',
      'Yaliang Wang (王亚亮)',
      'Jiang Yi (易江)',
      'Yili Hong (洪伊丽)',
      'Haoxian Wu (伍浩贤)',
      'Chuan Li (李川)',
      'Weinan Wu (吴伟男)',
      'Binxin Wang (王斌鑫)',
      'Yang Li (李阳)',
      'Kun Zhou (周坤)',
      'Dongdong Yu (余冬冬)',
      'Lisen Jin (金礼森)',
    ],
  },
  {
    id: 'alumni-column-2',
    members: [
      'Yun Liu (留云)',
      'Pengcheng Wang (王鹏程)',
      'Chu Wang (王楚)',
      'Yida Li (李奕达)',
      'Tuo Shi (石拓)',
      'Bo Peng (彭勃)',
      'Chaofeng Jiang (姜朝峰)',
      'Youling Zhang (张有陵)',
      'Mustofa',
      'Jing Xu (徐静)',
      'Jiwen Shi (史继文)',
      'Peizheng Yuan (袁培正)',
      'Peng Zou (邹鹏)',
      'Qingbiao Li (李庆标)',
      'Zunwang Ma (马尊旺)',
      'Peng Gao (高鹏)',
      'Qingteng Zhao (赵庆腾)',
      'Mengqi Dai (戴梦奇)',
    ],
  },
  {
    id: 'alumni-column-3',
    members: [
      'Sihan Zhang (张思涵)',
      'Taotao Huang (黄涛涛)',
      'Jianshu Dong (董建树)',
      'Pei Wang (王裴)',
      'Duo Xu (许铎)',
      'Yitao Zhu (朱一韬)',
      'Yuxia Wang (王裕霞)',
      'Chaojie Yan (颜超杰)',
      'Zhicheng Wang (王志成)',
      'Peng Zhu (竺鹏)',
      'Jiaxuan Zhang (张家轩)',
      'Taiwen Yang (杨太文)',
      'Yafei Li (李亚飞)',
      'Cenqin Li (李岑芹)',
      'Chengyang Yue (乐呈阳)',
      'Jinpeng Niu (牛锦鹏)',
    ],
  },
  {
    id: 'alumni-column-4',
    members: [
      'Ruikai Dai (戴瑞凯)',
      'Yixiao Zheng (郑一笑)',
      'Chao Yang (杨超)',
      'Shangbin Jia (贾尚斌)',
      'Zhifei Shen (申志飞)',
      'Yizhang Wen (文宜璋)',
      'Bohao Zhang (张亳豪)',
      'Shihao Liang (梁世豪)',
      'Kunzhao Ren (任坤照)',
      'Wandi Wei (韦婉笛)',
      'Yaojie Shen (沈尧杰)',
      'Shixin Luo (罗世鑫)',
      'Songbo Li (李松波)',
      'Yinuo Yu (俞一诺)',
      'Tianhao Zhao (赵天豪)',
    ],
  },
  {
    id: 'alumni-column-5',
    members: [
      'Yuzhu Su (苏昱竹)',
      'Yanwei Hu (胡鄢伟)',
      'Jiaqi Zhang (张家齐)',
      'Di Meng (孟荻)',
      'Chaoyu Xue (薛超予)',
      'Peizhuo Li (李培卓)',
    ],
  },
];
