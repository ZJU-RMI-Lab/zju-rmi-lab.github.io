import { publications } from './publications.ts';

// Set mode to 'photos' to compare the previous still-photo cover.
export const homeCover = {
  mode: 'video' as 'video' | 'photos',
  mission: 'Learning and control for robots that move, adapt, and interact.',
  clips: [
    {
      src: '/videos/ssr-stairs.mp4',
      poster: '/images/ssr-stairs_1.jpg',
      title: 'Stair traversal',
      href: 'https://ssr-humanoid.github.io/',
    },
    {
      src: '/videos/ssr-platform.mp4',
      poster: '/images/ssr-platform.jpg',
      title: 'Platform traversal',
      href: 'https://ssr-humanoid.github.io/',
    },
    {
      src: '/videos/ssr-slope.mp4',
      poster: '/images/ssr-slope.jpg',
      title: 'Grassy slope traversal',
      href: 'https://ssr-humanoid.github.io/',
    },
  ],
};

// Still-photo alternative, retained while the video cover is being reviewed.
export const photos = [
  {
    image: '/images/ssr-stairs_1.jpg',
    alt: 'A humanoid robot at the foot of a wide staircase in an SSR field experiment.',
    href: 'https://ssr-humanoid.github.io/',
  },
  {
    image: '/images/ssr-outdoor.jpg',
    alt: 'A humanoid robot walking along an outdoor passage in an SSR field experiment.',
    href: 'https://ssr-humanoid.github.io/',
  },
];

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
    afterName: ' has been accepted to the ',
    afterVenue:
      ', advancing visually guided humanoid traversal across challenging real-world terrain.',
  },
  {
    date: '2026-08',
    displayDate: 'Aug 2026',
    publicationId: 'hao2026cref',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    name: 'CReF',
    beforeName: '',
    afterName: ' is published in ',
    afterVenue:
      ', combining depth perception and proprioception for humanoid locomotion over complex terrain.',
  },
  {
    date: '2026-06',
    displayDate: 'Jun 2026',
    publicationId: 'wang2026puma',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    name: 'PUMA',
    beforeName: '',
    afterName: ' has been accepted to ',
    afterVenue:
      ', using visual foothold priors to enable agile quadruped parkour across complex terrain.',
  },
  {
    date: '2026-06',
    displayDate: 'Jun 2026',
    publicationId: 'guide',
    venue: '',
    name: 'GUIDE',
    beforeName: 'We introduce ',
    afterName:
      ', a new preprint on legged navigation that maintains directional awareness from onboard sensing after receiving the goal only once.',
    afterVenue: '',
  },
  {
    date: '2026-03',
    displayDate: 'Mar 2026',
    publicationId: 'luo2026look',
    venue: 'IEEE International Conference on Robotics and Automation (ICRA) 2026',
    name: 'LF2WB',
    beforeName: 'Our ',
    afterName: ' paper, accepted to the ',
    afterVenue:
      ', is now available, using terrain memory to enable backward locomotion with forward-facing vision.',
  },
  {
    date: '2026-02',
    displayDate: 'Feb 2026',
    publicationId: 'yu2025start',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    name: 'START',
    beforeName: '',
    afterName: ' appears in the February issue of ',
    afterVenue:
      ', using terrain reconstruction to enable precise locomotion across sparse footholds.',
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
