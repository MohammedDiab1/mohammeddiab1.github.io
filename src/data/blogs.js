// Blog posts, newest first. Add an entry here and it appears on /blog.
//   {
//       title: 'Post title',
//       url: 'https://…',
//       date: '2026-12-01',            // ISO date, used for display
//       source: 'Medium',              // where it is published
//       summary: 'One or two sentences on what the post covers.',
//       tags: ['Robotics', 'VLA'],
//   }
export const mediumProfile = 'https://medium.com/@m.diab.phd';

export const blogs = [
    {
        title: 'The Agent at the Workbench',
        url: 'https://medium.com/@m.diab.phd/the-agent-at-the-workbench-2ebb4fa10733',
        date: '2026-12-04',
        source: 'Medium',
        readTime: '15 min read',
        summary:
            'What an AI coding agent actually is — a language model in a loop with tools — and what happens when it writes and fixes robot code on a real SO-101 arm and on a simulated humanoid. Covers how the agent sees and remembers, where it hallucinated or was falsely confident, and an honest view of whether it is reliable, safe, and able to automate robot development.',
        tags: ['Agentic AI', 'Robotics', 'SO-101', 'Simulation'],
    },
    {
        title: 'From a Single Sentence to Two Robots Packing a Box',
        url: 'https://medium.com/@m.diab.phd/from-a-single-sentence-to-two-robots-packing-a-box-9c523eb4c867',
        date: '2026-04-26',
        source: 'Medium',
        readTime: '8 min read',
        summary:
            'Two simulated Unitree G1 humanoids run a small warehouse packing station from one natural-language goal. The post walks through the layers — language grounding, task assignment across robots, RL locomotion and imitation-learned manipulation — and argues that generalisation comes from composing replaceable parts rather than from one giant model.',
        tags: ['Humanoids', 'Multi-robot', 'Foundation Models', 'Robot Learning'],
    },
    {
        title: 'Understanding World Models and Foundation Models in Robotics',
        url: 'https://medium.com/@m.diab.phd/understanding-world-models-and-foundation-models-in-robotics-0677974709f3',
        date: '2026-04-14',
        source: 'Medium',
        readTime: '3 min read',
        summary:
            'A short primer on two ideas that are often conflated. Foundation models are broad pretrained generalists for perception and language; world models predict what happens if the robot acts. Explains why the distinction matters, the main approaches to world models, and what both mean for humanoid robots.',
        tags: ['World Models', 'Foundation Models', 'Robotics'],
    },
];
