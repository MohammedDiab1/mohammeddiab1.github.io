// Talks and presentations, newest first. Add an entry here and it appears in
// the Talks section of the home page. `links` is optional:
//   links: [{ label: 'Slides', url: 'https://…' }, { label: 'Video', url: 'https://…' }]
export const talks = [
    {
        type: 'Workshop organisation',
        title: 'RobOntics — Workshop on Ontologies for Autonomous Robotics',
        event: 'An international workshop series bringing together the robotics and ontology communities',
        venue: 'RobOntics',
        location: 'International series',
        date: 'Ongoing',
        summary:
            'Co-organising the RobOntics workshop series, a venue for work on how ontologies and knowledge representation make autonomous robots more capable, explainable and interoperable.',
        links: [],
    },
    {
        type: 'Keynote',
        title: 'From Knowledge to Collaboration: Exploring Ontologies in Automation Systems, and HRI',
        event: 'WORSA 2023 — Workshop on Ontologies for Robotics and Automation',
        venue: 'IEEE ICRA 2023',
        location: 'London, UK',
        date: '2023',
        summary:
            'Keynote on how ontologies carry knowledge from automation systems through to human–robot interaction, and what that means for robots that work alongside people.',
        links: [],
    },
    {
        type: 'Oral presentation',
        title: 'PMK — Knowledge-based Reasoning Framework for Autonomous Robotic Perception and Manipulation',
        event: 'Workshop: Collaboratively Working towards Ontology-based Standards for Robotics and Automation',
        venue: 'IEEE/RSJ IROS 2018',
        location: 'Madrid, Spain',
        date: '5 Oct 2018',
        summary:
            'Presented PMK, an ontology framework following IEEE 1872 that links perception data to the knowledge a robot needs for task and motion planning.',
        links: [
            { label: 'Paper', url: 'https://www.mdpi.com/1424-8220/19/5/1166' },
            { label: 'Code', url: 'https://github.com/MohammedDiab1/PMK' },
        ],
    },
];
