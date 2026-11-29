import type { ResearchArea } from './types';
import { publications } from './publications.ts';

// Topics are assigned once in publications.ts; both pages share the same chronological order.
const areas: Omit<ResearchArea, 'publications'>[] = [
  {
    id: 'locomotion',
    title: 'Perceptive Locomotion',
    shortTitle: 'Perceptive Locomotion',
    description:
      'We integrate onboard perception with learning-based control to enable agile, robust legged locomotion in complex, unstructured environments.',
  },
  {
    id: 'navigation',
    title: 'Autonomous Navigation & Exploration',
    shortTitle: 'Navigation & Exploration',
    description:
      'We develop spatial representations, planning methods, and learned policies for goal-directed navigation and coordinated exploration in unknown environments.',
  },
  {
    id: 'manipulation',
    title: 'Vision-Language-Action for Manipulation',
    shortTitle: 'VLA manipulation',
    description:
      'We develop vision-language-action models that connect visual understanding and language instructions with robot actions for generalizable manipulation across objects, tasks, and environments.',
  },
  {
    id: 'whole-body',
    title: 'Humanoid Whole-Body Control',
    shortTitle: 'Whole-body control',
    description:
      'We develop whole-body control methods that coordinate the legs, torso, and arms for balanced, agile humanoid motion and physical interaction.',
  },
  {
    id: 'control',
    title: 'Robust Locomotion & Adaptation',
    shortTitle: 'Locomotion & adaptation',
    description:
      'We develop learning-based controllers that use proprioception and state estimation to achieve stable, efficient locomotion and adapt to disturbances and changing dynamics.',
  },
];

export const research: ResearchArea[] = areas.map((area) => ({
  ...area,
  publications: publications
    .filter((paper) => paper.topics[0] === area.id)
    .map((paper) => paper.id),
}));
