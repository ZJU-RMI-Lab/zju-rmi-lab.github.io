import type { Publication } from './types';
import { newestPublicationFirst } from '../lib/publication-order.mjs';

const records: Publication[] = [
  {
    id: 'hao2026cref',
    title: 'CReF: Cross-Modal and Recurrent Fusion for Depth-Conditioned Humanoid Locomotion',
    authors: ['Yuan Hao', 'Ruiqi Yu', 'Shixin Luo', 'Guoteng Zhang', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2026,
    date: '2026-10-01',
    venue: 'IEEE Robotics and Automation Letters',
    status: 'published',
    topics: ['locomotion'],
    paper: 'https://doi.org/10.1109/lra.2026.3723339',
    pdf: 'https://cometlogic.github.io/cref/res/paper/CReF_final.pdf',
    project: 'https://cometlogic.github.io/cref/',
    supplement: 'https://cometlogic.github.io/cref/res/videos/web/cref.mp4',
    summary:
      'CReF combines depth and proprioception through cross-modal attention and gated recurrent fusion to enable humanoids to traverse complex terrain with zero-shot transfer to real-world environments.',
    citation:
      '@article{hao2026cref,\n  title={{CReF: Cross-Modal and Recurrent Fusion for Depth-Conditioned Humanoid Locomotion}},\n  author={Hao, Yuan and Yu, Ruiqi and Luo, Shixin and Zhang, Guoteng and Wu, Jun and Zhu, Qiuguo},\n  journal={IEEE Robotics and Automation Letters},\n  year={2026},\n  doi={10.1109/lra.2026.3723339}\n}',
    doi: '10.1109/lra.2026.3723339',
    sources: [
      'https://api.crossref.org/works/10.1109/lra.2026.3723339',
      'https://arxiv.org/abs/2603.29452',
      'https://cometlogic.github.io/cref/',
    ],
  },
  {
    id: 'wang2026puma',
    title:
      'PUMA: Perception-Driven Unified Foothold Prior for Mobility Augmented Quadruped Parkour',
    authors: [
      'Liang Wang',
      'Kanzhong Yao',
      'Yang Liu',
      'Weikai Qin',
      'Jun Wu',
      'Zhe Sun',
      'Qiuguo Zhu',
    ],
    year: 2026,
    date: '2026-09-01',
    venue: 'IEEE Robotics and Automation Letters',
    status: 'published',
    topics: ['locomotion'],
    paper: 'https://doi.org/10.1109/lra.2026.3711844',
    pdf: 'https://arxiv.org/pdf/2601.15995',
    project: 'https://puma-parkour.github.io/',
    supplement: 'https://puma-parkour.github.io/static/videos/puma-final-final-final.mp4',
    summary:
      'PUMA learns perception-driven polar foothold priors within a single-stage reinforcement learning framework, enabling agile quadruped parkour across challenging discrete terrains in simulation and on hardware.',
    citation:
      '@article{wang2026puma,\n  title={PUMA: Perception-driven Unified Foothold Prior for Mobility Augmented Quadruped Parkour},\n  author={Wang, Liang and Yao, Kanzhong and Liu, Yang and Qin, Weikai and Wu, Jun and Sun, Zhe and Zhu, Qiuguo},\n  journal={IEEE Robotics and Automation Letters},\n  year={2026},\n  publisher={IEEE},\n  doi={10.1109/lra.2026.3711844}\n}',
    doi: '10.1109/lra.2026.3711844',
    sources: [
      'https://api.crossref.org/works/10.1109/lra.2026.3711844',
      'https://arxiv.org/abs/2601.15995',
      'https://arxiv.org/html/2601.15995',
      'https://puma-parkour.github.io/',
    ],
  },
  {
    id: 'luo2026look',
    title:
      'Look Forward to Walk Backward: Efficient Terrain Memory for Backward Locomotion with Forward Vision',
    authors: [
      'Shixin Luo',
      'Songbo Li',
      'Yuan Hao',
      'Yaqi Wang',
      'Jun Zheng',
      'Jun Wu',
      'Qiuguo Zhu',
    ],
    year: 2026,
    date: '2026-06-01',
    venue: '2026 IEEE International Conference on Robotics and Automation (ICRA)',
    status: 'published',
    topics: ['locomotion'],
    paper: 'https://doi.org/10.1109/icra57385.2026.11696282',
    pdf: 'https://arxiv.org/pdf/2603.03138',
    video: 'https://www.youtube.com/watch?v=qWLktK1teIo',
    summary:
      'LF2WB stores forward-view depth and proprioceptive information in a compact associative memory, enabling collision-free backward locomotion over complex terrain without rear-facing vision.',
    citation:
      '@inproceedings{luo2026look,\n  title={{Look Forward to Walk Backward: Efficient Terrain Memory for Backward Locomotion with Forward Vision}},\n  author={Luo, Shixin and Li, Songbo and Hao, Yuan and Wang, Yaqi and Zheng, Jun and Wu, Jun and Zhu, Qiuguo},\n  booktitle={2026 IEEE International Conference on Robotics and Automation (ICRA)},\n  year={2026},\n  doi={10.1109/icra57385.2026.11696282}\n}',
    doi: '10.1109/icra57385.2026.11696282',
    sources: [
      'https://api.crossref.org/works/10.1109/icra57385.2026.11696282',
      'https://arxiv.org/abs/2603.03138',
      'https://arxiv.org/html/2603.03138',
    ],
  },
  {
    id: 'yussr',
    title: 'SSR: Scaling Surefooted and Symmetric Humanoid Traversal Toward the Open World',
    authors: ['Ruiqi Yu', 'Yiwen Wang', 'Yuan Hao', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2026,
    date: '2026-11',
    venue: '10th Conference on Robot Learning (CoRL)',
    status: 'published',
    topics: ['locomotion'],
    paper: 'https://doi.org/10.48550/arXiv.2605.30770',
    pdf: 'https://arxiv.org/pdf/2605.30770',
    video: 'https://www.youtube.com/watch?v=thCaJvXeVTg',
    project: 'https://ssr-humanoid.github.io/',
    image: '/images/ssr-cover.jpg',
    imageWidth: 1920,
    imageHeight: 1080,
    summary:
      'SSR combines imagined foothold guidance, latent-space symmetry augmentation, and terrain-specific motion priors to achieve stable, coordinated humanoid traversal across varied terrain and long outdoor routes.',
    citation:
      '@inproceedings{yussr,\n  title={{SSR: Scaling Surefooted and Symmetric Humanoid Traversal Toward the Open World}},\n  author={Yu, Ruiqi and Wang, Yiwen and Hao, Yuan and Wu, Jun and Zhu, Qiuguo},\n  booktitle={10th Conference on Robot Learning (CoRL)},\n  year={2026}\n}',
    doi: '10.48550/arXiv.2605.30770',
    sources: [
      'https://ssr-humanoid.github.io/',
      'https://arxiv.org/abs/2605.30770',
      'https://nosb-robotics.com/en/news.html',
    ],
  },
  {
    id: 'yu2025start',
    title: 'START: Traversing Sparse Footholds With Terrain Reconstruction',
    authors: [
      'Ruiqi Yu',
      'Qianshi Wang',
      'Hongyi Li',
      'Zheng Jun',
      'Zhicheng Wang',
      'Jun Wu',
      'Qiuguo Zhu',
    ],
    year: 2026,
    date: '2026-02-01',
    venue: 'IEEE Robotics and Automation Letters',
    status: 'published',
    topics: ['locomotion'],
    paper: 'https://doi.org/10.1109/lra.2025.3645649',
    pdf: 'https://arxiv.org/pdf/2512.13153',
    video: 'https://www.youtube.com/watch?v=j85qVv_kVyI',
    image: '/images/start.jpg',
    imageWidth: 480,
    imageHeight: 360,
    summary:
      'START reconstructs local terrain heightmaps from onboard vision and proprioception in a single-stage learning framework, enabling precise quadruped foot placement and zero-shot traversal of sparse, irregular footholds.',
    citation:
      '@article{yu2025start,\n  title={Start: Traversing sparse footholds with terrain reconstruction},\n  author={Yu, Ruiqi and Wang, Qianshi and Li, Hongyi and Jun, Zheng and Wang, Zhicheng and Wu, Jun and Zhu, Qiuguo},\n  journal={IEEE Robotics and Automation Letters},\n  volume={11},\n  number={2},\n  pages={2194--2201},\n  year={2026},\n  publisher={IEEE},\n  doi={10.1109/lra.2025.3645649}\n}',
    doi: '10.1109/lra.2025.3645649',
    sources: [
      'https://api.crossref.org/works/10.1109/lra.2025.3645649',
      'https://arxiv.org/abs/2512.13153',
      'https://arxiv.org/html/2512.13153',
    ],
  },
  {
    id: 'wang2025efficient',
    title:
      'Efficient learning of robust multigait quadruped locomotion for minimizing the cost of transport',
    authors: [
      'Zhicheng Wang',
      'Xin Zhao',
      'Meng Yee Michael Chuah',
      'Zhibin Li',
      'Jun Wu',
      'Qiuguo Zhu',
    ],
    year: 2025,
    date: '2025-09-01',
    venue: 'Frontiers of Information Technology & Electronic Engineering',
    status: 'published',
    topics: ['control'],
    paper: 'https://doi.org/10.1631/fitee.2401070',
    pdf: 'https://www.fitee.zjujournals.com/rc-pub/front/front-article/download/133321695/lowqualitypdf/Efficient%20learning%20of%20robust%20multigait%20quadruped%20locomotion%20for%20minimizing%20the%20cost%20of%20transport.pdf',
    summary:
      'A training-and-synthesis framework combines gait-conditioned quadruped policies into a multiskill controller that switches smoothly between gaits while maintaining low transport costs across velocity commands.',
    citation:
      '@article{wang2025efficient,\n  title={Efficient learning of robust multigait quadruped locomotion for minimizing the cost of transport},\n  author={Wang, Zhicheng and Zhao, Xin and Chuah, Meng Yee Michael and Li, Zhibin and Wu, Jun and Zhu, Qiuguo},\n  journal={Frontiers of Information Technology \\& Electronic Engineering},\n  volume={26},\n  number={9},\n  pages={1679--1691},\n  year={2025},\n  publisher={ZUP},\n  doi={10.1631/fitee.2401070}\n}',
    doi: '10.1631/fitee.2401070',
    sources: [
      'https://api.crossref.org/works/10.1631/fitee.2401070',
      'https://jzus.zju.edu.cn/article.php?comnowpage=0&doi=10.1631%2FFITEE.2401070',
    ],
  },
  {
    id: 'li2025move',
    title:
      'MOVE: Multi-Skill Omnidirectional Legged Locomotion With Limited View in 3D Environments',
    authors: ['Songbo Li', 'Shixin Luo', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2025,
    date: '2025-05-19',
    venue: '2025 IEEE International Conference on Robotics and Automation (ICRA)',
    status: 'published',
    topics: ['locomotion'],
    paper: 'https://doi.org/10.1109/icra55743.2025.11127928',
    pdf: 'https://arxiv.org/pdf/2412.03353',
    video: 'https://www.youtube.com/watch?v=Z3P2voPS_F0',
    image: '/images/move.jpg',
    imageWidth: 480,
    imageHeight: 360,
    summary:
      'MOVE uses a pseudo-siamese network with supervised and contrastive learning to integrate vision and proprioception, enabling a quadruped to climb, leap, and crawl in multiple directions despite a limited field of view.',
    citation:
      '@inproceedings{li2025move,\n  title={Move: Multi-skill omnidirectional legged locomotion with limited view in 3d environments},\n  author={Li, Songbo and Luo, Shixin and Wu, Jun and Zhu, Qiuguo},\n  booktitle={2025 IEEE International Conference on Robotics and Automation (ICRA)},\n  pages={7647--7653},\n  year={2025},\n  organization={IEEE},\n  doi={10.1109/icra55743.2025.11127928}\n}',
    doi: '10.1109/icra55743.2025.11127928',
    sources: [
      'https://api.crossref.org/works/10.1109/icra55743.2025.11127928',
      'https://arxiv.org/abs/2412.03353',
      'https://arxiv.org/html/2412.03353',
    ],
  },
  {
    id: 'meng2025hierarchical',
    title: 'A Hierarchical Region-Based Approach for Efficient Multi-Robot Exploration',
    authors: ['Di Meng', 'Tianhao Zhao', 'Chaoyu Xue', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2025,
    date: '2025-03-17',
    venue: 'arXiv Preprint',
    status: 'preprint',
    topics: ['navigation'],
    paper: 'https://doi.org/10.48550/arXiv.2503.12876',
    pdf: 'https://arxiv.org/pdf/2503.12876',
    summary:
      'A hierarchical RegionGraph framework preserves spatial information about unexplored areas and decomposes global exploration into asynchronous subtasks, improving multi-robot exploration efficiency in simulation and real-world experiments.',
    citation:
      '@article{meng2025hierarchical,\n  title={A Hierarchical Region-Based Approach for Efficient Multi-Robot Exploration},\n  author={Meng, Di and Zhao, Tianhao and Xue, Chaoyu and Wu, Jun and Zhu, Qiuguo},\n  journal={arXiv preprint arXiv:2503.12876},\n  year={2025},\n  doi={10.48550/arXiv.2503.12876}\n}',
    doi: '10.48550/arXiv.2503.12876',
    sources: ['https://arxiv.org/abs/2503.12876'],
  },
  {
    id: 'wang2024toward',
    title: 'Toward Understanding Key Estimation in Learning Robust Humanoid Locomotion',
    authors: ['Zhicheng Wang', 'Wandi Wei', 'Ruiqi Yu', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2024,
    date: '2024-10-14',
    venue: '2024 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    status: 'published',
    topics: ['control'],
    paper: 'https://doi.org/10.1109/iros58592.2024.10801648',
    pdf: 'https://arxiv.org/pdf/2403.05868',
    image: '/images/key-estimation.png',
    imageWidth: 909,
    imageHeight: 496,
    summary:
      'Saliency analysis identifies the state estimates most important for humanoid locomotion, guiding estimation choices that improve tracking accuracy and robustness in simulation and real-world deployment.',
    citation:
      '@inproceedings{wang2024toward,\n  title={Toward understanding key estimation in learning robust humanoid locomotion},\n  author={Wang, Zhicheng and Wei, Wandi and Yu, Ruiqi and Wu, Jun and Zhu, Qiuguo},\n  booktitle={2024 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},\n  pages={11232--11239},\n  year={2024},\n  organization={IEEE},\n  doi={10.1109/iros58592.2024.10801648}\n}',
    doi: '10.1109/iros58592.2024.10801648',
    sources: [
      'https://api.crossref.org/works/10.1109/iros58592.2024.10801648',
      'https://arxiv.org/abs/2403.05868',
    ],
  },
  {
    id: 'zhang2024lidar',
    title: 'LiDAR-Inertial 3D SLAM with Plane Constraint for Multi-story Building',
    authors: [
      'Jiashi Zhang',
      'Yuzhu Su',
      'Chengyang Zhang',
      'Jianxiang Jin',
      'Jun Wu',
      'Rong Xiong',
      'Qiuguo Zhu',
    ],
    year: 2024,
    date: '2024-05-20',
    venue: '2024 IEEE International Conference on Advanced Robotics and Its Social Impacts (ARSO)',
    status: 'published',
    topics: ['navigation'],
    paper: 'https://doi.org/10.1109/arso60199.2024.10557752',
    pdf: 'https://pi.zju.edu.cn/_upload/article/files/80/55/f02cdd4549bb872219eeb7262998/2d3eb98b-9f95-499a-8312-403fecea9680.pdf',
    summary:
      'A tightly coupled LiDAR-inertial SLAM system incorporates structural plane constraints into keyframe graph optimization to reduce accumulated localization error across multiple building floors.',
    citation:
      '@inproceedings{zhang2024lidar,\n  title={Lidar-inertial 3d slam with plane constraint for multi-story building},\n  author={Zhang, Jiashi and Su, Yuzhu and Zhang, Chengyang and Jin, Jianxiang and Wu, Jun and Xiong, Rong and Zhu, Qiuguo},\n  booktitle={2024 IEEE International Conference on Advanced Robotics and Its Social Impacts (ARSO)},\n  pages={161--166},\n  year={2024},\n  organization={IEEE},\n  doi={10.1109/arso60199.2024.10557752}\n}',
    doi: '10.1109/arso60199.2024.10557752',
    sources: [
      'https://api.crossref.org/works/10.1109/arso60199.2024.10557752',
      'https://pi.zju.edu.cn/_upload/article/files/80/55/f02cdd4549bb872219eeb7262998/2d3eb98b-9f95-499a-8312-403fecea9680.pdf',
      'https://arxiv.org/abs/2202.08487',
    ],
  },
  {
    id: 'wei2023learning',
    title: 'Learning Gait-conditioned Bipedal Locomotion with Motor Adaptation',
    authors: ['Wandi Wei', 'Zhicheng Wang', 'Anhuan Xie', 'Jun Wu', 'Rong Xiong', 'Qiuguo Zhu'],
    year: 2023,
    date: '2023-12-12',
    venue: '2023 IEEE-RAS 22nd International Conference on Humanoid Robots (Humanoids)',
    status: 'published',
    topics: ['control'],
    paper: 'https://doi.org/10.1109/humanoids57100.2023.10375167',
    summary:
      'A gait-conditioned rapid motor adaptation policy learns reference-free humanoid locomotion and demonstrates robustness to disturbances, turning commands, slopes, and steps in simulation.',
    citation:
      '@inproceedings{wei2023learning,\n  title={Learning gait-conditioned bipedal locomotion with motor adaptation},\n  author={Wei, Wandi and Wang, Zhicheng and Xie, Anhuan and Wu, Jun and Xiong, Rong and Zhu, Qiuguo},\n  booktitle={2023 IEEE-RAS 22nd International Conference on Humanoid Robots (Humanoids)},\n  pages={1--7},\n  year={2023},\n  organization={IEEE},\n  doi={10.1109/humanoids57100.2023.10375167}\n}',
    doi: '10.1109/humanoids57100.2023.10375167',
    sources: [
      'https://api.crossref.org/works/10.1109/humanoids57100.2023.10375167',
      'https://www.researchgate.net/publication/376349059_Learning_Gait-conditioned_Bipedal_Locomotion_with_Motor_Adaptation',
    ],
  },
  {
    id: 'xue2023efficient',
    title:
      'Efficient Autonomous Exploration of Unknown Environment Using Regions Segmentation and VRP',
    authors: ['Chaoyu Xue', 'Tianhao Zhao', 'Anhuan Xie', 'Qiuguo Zhu', 'Jun Wu', 'Rong Xiong'],
    year: 2023,
    date: '2023-10-13',
    venue: 'Intelligent Robotics and Applications (ICIRA 2023), Lecture Notes in Computer Science',
    status: 'published',
    topics: ['navigation'],
    paper: 'https://doi.org/10.1007/978-981-99-6498-7_40',
    pdf: 'https://link.springer.com/content/pdf/10.1007/978-981-99-6498-7_40',
    summary:
      'Region segmentation and vehicle-routing optimization coordinate multi-robot exploration tours using estimates of unexplored workload and spatial structure, improving exploration speed, travel distance, and coverage overlap.',
    citation:
      '@inproceedings{xue2023efficient,\n  title={Efficient Autonomous Exploration of Unknown Environment Using Regions Segmentation and VRP},\n  author={Xue, Chaoyu and Zhao, Tianhao and Xie, Anhuan and Zhu, Qiuguo and Wu, Jun and Xiong, Rong},\n  booktitle={International Conference on Intelligent Robotics and Applications},\n  pages={464--476},\n  year={2023},\n  organization={Springer},\n  doi={10.1007/978-981-99-6498-7_40}\n}',
    doi: '10.1007/978-981-99-6498-7_40',
    sources: [
      'https://api.crossref.org/works/10.1007/978-981-99-6498-7_40',
      'https://link.springer.com/chapter/10.1007/978-981-99-6498-7_40',
    ],
  },
  {
    id: 'wen2023design',
    title:
      'Design of recognition algorithm for multiclass digital display instrument based on convolution neural network',
    authors: ['Xuanzhang Wen', 'Yuxia Wang', 'Qiuguo Zhu', 'Jun Wu', 'Rong Xiong', 'Anhuan Xie'],
    year: 2023,
    date: '2023-09-01',
    venue: 'Biomimetic Intelligence and Robotics',
    status: 'published',
    topics: [],
    paper: 'https://doi.org/10.1016/j.birob.2023.100118',
    summary:
      'A CTPNpro detector with feature fusion and residual connections is paired with CNN–bidirectional LSTM–CTC recognition to read multiple types of digital instruments, with effectiveness evaluated on a dedicated calibration-system dataset.',
    citation:
      '@article{wen2023design,\n  title={Design of recognition algorithm for multiclass digital display instrument based on convolution neural network},\n  author={Wen, Xuanzhang and Wang, Yuxia and Zhu, Qiuguo and Wu, Jun and Xiong, Rong and Xie, Anhuan},\n  journal={Biomimetic Intelligence and Robotics},\n  volume={3},\n  number={3},\n  pages={100118},\n  year={2023},\n  publisher={Elsevier},\n  doi={10.1016/j.birob.2023.100118}\n}',
    doi: '10.1016/j.birob.2023.100118',
    sources: [
      'https://api.crossref.org/works/10.1016/j.birob.2023.100118',
      'https://www.sciencedirect.com/science/article/pii/S2667379723000323',
    ],
  },
  {
    id: 'wang2022efficient',
    title: 'Efficient learning of robust quadruped bounding using pretrained neural networks',
    authors: [
      'Zhicheng Wang',
      'Anqiao Li',
      'Yixiao Zheng',
      'Anhuan Xie',
      'Zhibin Li',
      'Jun Wu',
      'Qiuguo Zhu',
    ],
    year: 2022,
    date: '2022-12-01',
    venue: 'IET Cyber-Systems and Robotics',
    status: 'published',
    topics: ['control'],
    paper: 'https://doi.org/10.1049/csy2.12062',
    pdf: 'https://discovery.ucl.ac.uk/id/eprint/10157296/1/Efficient%20learning%20of%20robust%20quadruped%20bounding.pdf',
    supplement:
      'https://ietresearch.onlinelibrary.wiley.com/action/downloadSupplement?doi=10.1049%2Fcsy2.12062&file=csy212062-sup-0001-Video_s1.mp4',
    summary:
      'Pretraining on model-based controller data followed by reinforcement learning efficiently produces robust quadruped bounding, with direct deployment on Jueying Mini across uneven indoor and outdoor terrain.',
    citation:
      '@article{wang2022efficient,\n  title={Efficient learning of robust quadruped bounding using pretrained neural networks},\n  author={Wang, Zhicheng and Li, Anqiao and Zheng, Yixiao and Xie, Anhuan and Li, Zhibin and Wu, Jun and Zhu, Qiuguo},\n  journal={IET Cyber-Systems and Robotics},\n  volume={4},\n  number={4},\n  pages={331--338},\n  year={2022},\n  publisher={Wiley Online Library},\n  doi={10.1049/csy2.12062}\n}',
    doi: '10.1049/csy2.12062',
    sources: [
      'https://api.crossref.org/works/10.1049/csy2.12062',
      'https://ietresearch.onlinelibrary.wiley.com/doi/full/10.1049/csy2.12062',
      'https://discovery.ucl.ac.uk/id/eprint/10157296/',
    ],
  },
  {
    id: 'zhang2022vision',
    title: 'Vision-Assisted Localization and Terrain Reconstruction with Quadruped Robots',
    authors: ['Chengyang Zhang', 'Jiashi Zhang', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2022,
    date: '2022-10-23',
    venue: '2022 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    status: 'published',
    topics: ['navigation'],
    paper: 'https://doi.org/10.1109/iros47612.2022.9981897',
    summary:
      'This work studies vision-assisted localization and terrain reconstruction for quadruped robots.',
    citation:
      '@inproceedings{zhang2022vision,\n  title={Vision-assisted localization and terrain reconstruction with quadruped robots},\n  author={Zhang, Chengyang and Zhang, Jiashi and Wu, Jun and Zhu, Qiuguo},\n  booktitle={2022 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},\n  pages={13571--13577},\n  year={2022},\n  organization={IEEE},\n  doi={10.1109/iros47612.2022.9981897}\n}',
    doi: '10.1109/iros47612.2022.9981897',
    sources: [
      'https://api.crossref.org/works/10.1109/iros47612.2022.9981897',
      'https://doi.org/10.1109/iros47612.2022.9981897',
    ],
  },
  {
    id: 'wang2022hybrid',
    title: 'Hybrid Bipedal Locomotion Based on Reinforcement Learning and Heuristics',
    authors: ['Zhicheng Wang', 'Wandi Wei', 'Anhuan Xie', 'Yifeng Zhang', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2022,
    date: '2022-10-07',
    venue: 'Micromachines',
    status: 'published',
    topics: ['control'],
    paper: 'https://doi.org/10.3390/mi13101688',
    pdf: 'https://www.mdpi.com/2072-666X/13/10/1688/pdf',
    supplement: 'https://www.mdpi.com/article/10.3390/mi13101688/s1',
    summary:
      'A hybrid biped controller assigns reinforcement learning to stance control and heuristics to swing control, improving training and simulated velocity tracking while enabling real-robot deployment with additional feedback stabilization.',
    citation:
      '@article{wang2022hybrid,\n  title={Hybrid bipedal locomotion based on reinforcement learning and heuristics},\n  author={Wang, Zhicheng and Wei, Wandi and Xie, Anhuan and Zhang, Yifeng and Wu, Jun and Zhu, Qiuguo},\n  journal={Micromachines},\n  volume={13},\n  number={10},\n  pages={1688},\n  year={2022},\n  doi={10.3390/mi13101688}\n}',
    doi: '10.3390/mi13101688',
    sources: [
      'https://api.crossref.org/works/10.3390/mi13101688',
      'https://www.mdpi.com/2072-666X/13/10/1688',
    ],
  },
  {
    id: 'shi2021unsupervised',
    title:
      'Unsupervised Transfer Learning For Video Prediction Based on Generative Adversarial Network',
    authors: ['Jiwen Shi', 'Qiuguo Zhu', 'Jun Wu'],
    year: 2021,
    date: '2021-11-26',
    venue:
      '2021 27th International Conference on Mechatronics and Machine Vision in Practice (M2VIP)',
    status: 'published',
    topics: [],
    paper: 'https://doi.org/10.1109/m2vip49856.2021.9665045',
    summary:
      'This work investigates unsupervised transfer learning for video prediction using a generative adversarial network.',
    citation:
      '@inproceedings{shi2021unsupervised,\n  title={Unsupervised Transfer Learning For Video Prediction Based on Generative Adversarial Network},\n  author={Shi, Jiwen and Zhu, Qiuguo and Wu, Jun},\n  booktitle={2021 27th International Conference on Mechatronics and Machine Vision in Practice (M2VIP)},\n  pages={115--120},\n  year={2021},\n  organization={IEEE},\n  doi={10.1109/m2vip49856.2021.9665045}\n}',
    doi: '10.1109/m2vip49856.2021.9665045',
    sources: [
      'https://api.crossref.org/works/10.1109/m2vip49856.2021.9665045',
      'https://doi.org/10.1109/m2vip49856.2021.9665045',
    ],
  },
  {
    id: 'yan2021learning',
    title: 'Learning-based Contact Status Recognition for Peg-in-Hole Assembly',
    authors: ['Chaojie Yan', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2021,
    date: '2021-09-27',
    venue: '2021 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    status: 'published',
    topics: [],
    paper: 'https://doi.org/10.1109/iros51168.2021.9636147',
    summary:
      'This work investigates learning-based recognition of contact states for robotic peg-in-hole assembly.',
    citation:
      '@inproceedings{yan2021learning,\n  title={Learning-based contact status recognition for peg-in-hole assembly},\n  author={Yan, Chaojie and Wu, Jun and Zhu, Qiuguo},\n  booktitle={2021 IEEE/RSJ international conference on intelligent robots and systems (IROS)},\n  pages={6003--6009},\n  year={2021},\n  organization={IEEE},\n  doi={10.1109/iros51168.2021.9636147}\n}',
    doi: '10.1109/iros51168.2021.9636147',
    sources: [
      'https://api.crossref.org/works/10.1109/iros51168.2021.9636147',
      'https://doi.org/10.1109/iros51168.2021.9636147',
    ],
  },
  {
    id: 'wang2021search',
    title: 'Search-based Kinodynamic Motion Planning for Omnidirectional Quadruped Robots',
    authors: ['Pei Wang', 'Xiaoyu Zhou', 'Qingteng Zhao', 'Jun Wu', 'Qiuguo Zhu'],
    year: 2021,
    date: '2021-07-12',
    venue: '2021 IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM)',
    status: 'published',
    topics: ['navigation'],
    paper: 'https://doi.org/10.1109/aim46487.2021.9517405',
    pdf: 'https://arxiv.org/pdf/2011.00806',
    summary:
      'Kinodynamic path search followed by omnidirectional timed-elastic-band optimization generates dynamically feasible quadruped navigation trajectories, validated in simulation and on the Jueying Mini robot.',
    citation:
      '@inproceedings{wang2021search,\n  title={Search-based kinodynamic motion planning for omnidirectional quadruped robots},\n  author={Wang, Pei and Zhou, Xiaoyu and Zhao, Qingteng and Wu, Jun and Zhu, Qiuguo},\n  booktitle={2021 IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM)},\n  pages={823--829},\n  year={2021},\n  organization={IEEE},\n  doi={10.1109/aim46487.2021.9517405}\n}',
    doi: '10.1109/aim46487.2021.9517405',
    sources: [
      'https://api.crossref.org/works/10.1109/aim46487.2021.9517405',
      'https://arxiv.org/abs/2011.00806',
    ],
  },
];

export const publications = records.sort(newestPublicationFirst);
