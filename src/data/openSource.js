// Public robotics repositories highlighted on the home page.
// `video` is a demo clip copied from the repository into public/repos/.
export const githubProfile = 'https://github.com/MohammedDiab1';

// The themes the work falls under, in the order they are shown.
export const categories = [
    {
        id: 'autonomy',
        title: 'Neuro-Symbolic Autonomy',
        summary: 'Robots that decide for themselves what to do. Symbolic knowledge (ontologies and rules about objects, tasks and failures) is used to plan, to recover when things go wrong, to know when to hand over to a person, and to constrain and check what learned models propose.',
    },
    {
        id: 'learning',
        title: 'Robot Learning',
        summary: 'Acquiring skills from data: reinforcement learning and learning from demonstration.',
    },
    {
        id: 'transfer',
        title: 'Transfer Learning',
        summary: 'Carrying what was learned in one setting over to another: a new robot, a new object, a new room, a similar task.',
    },
    {
        id: 'trust',
        title: 'Trust & Human–Robot Interaction',
        summary: 'Robots that work alongside people: modelling trust and risk, and adapting behaviour to the person.',
    },
    {
        id: 'perception',
        title: 'Perception & Sensing',
        summary: 'Finding and identifying the objects a robot has to act on.',
    },
];

export const repos = [
    {
        // Private work: no `url`, so the card shows no link to the code.
        name: 'RL dexterous grasp',
        category: 'learning',
        video: '/repos/rl-grasp.mp4',
        tagline: 'A humanoid hand that learns to grasp, lift and hold',
        problem:
            'A scripted grasp on a three-fingered humanoid hand closes on an apple and then loses it on the lift, and a policy trained on a fixed base fails once the robot has to balance on its own legs.',
        description:
            'A grasp-and-lift policy for the Unitree G1 with the Dex3 hand, trained with PPO in MuJoCo on a laptop CPU. The policy moves the seven arm joints and one grip synergy, with the apple position, mass and friction randomised. It is trained first with the pelvis fixed, then fine-tuned on the full robot while a whole-body controller balances the legs. Most of the work was in the reward: success alone produced grasps nobody would want a robot to imitate. In a fresh evaluation of the current policy the apple was still held at the end in 50 of 50 runs.',
        robot: 'Unitree G1 + Dex3 hand',
        tags: ['Reinforcement learning', 'PPO', 'Dexterous manipulation', 'Humanoid', 'MuJoCo'],
        updated: 'Dec 2026',
    },
    {
        // Private repository: no `url`, so the card shows no link to the code.
        name: 'care-ward',
        category: 'autonomy',
        video: '/repos/care-ward.mp4',
        tagline: 'A humanoid at the hospital bedside that knows when not to act',
        problem:
            'A robot helping on a hospital ward must never guess: handing over the wrong item, or missing a sign it does not understand, can harm a patient.',
        description:
            'A simulated Unitree G1 reads the signs at a bed, interprets them against a healthcare knowledge graph and the care plan a clinician entered, and then fetches the item, refuses, or escalates to a person, with the reasons attached. It never diagnoses or prescribes. The video builds the graph, then follows three visits through it: one fetch, one refusal because of a contraindication, and one escalation for a symptom the graph cannot explain.',
        robot: 'Unitree G1',
        tags: ['Healthcare', 'Knowledge graph', 'OWL', 'ASP rules', 'Humanoid'],
        updated: 'Dec 2026',
    },
    {
        name: 'trust-transfer-g1',
        category: 'transfer',
        url: 'https://github.com/MohammedDiab1/trust-transfer-g1',
        video: '/repos/trust-transfer.mp4',
        tagline: 'Reusing what a robot learned about a person in a similar task',
        problem:
            'A robot that has learned how one person wants something handed to them starts from nothing again when the object or the room changes, and the person has to go through the same uncomfortable trials twice.',
        description:
            'A G1 learns by trial and correction how a person wants a mug handed over. Given a cup in a different, cluttered kitchen, a distrust signal makes it look up its history with that person, measure how similar the two situations are in a knowledge graph, and reuse what earned trust before: two trials instead of six. Every carry path is checked geometrically first. The idea is inherited from our 2024 paper on trust-related knowledge transfer; the person in the demo is simulated.',
        robot: 'Unitree G1',
        tags: ['Transfer', 'Trust', 'HRI', 'Knowledge graph', 'MuJoCo'],
        updated: 'Dec 2026',
    },
    {
        name: 'finetune_vla',
        category: 'transfer',
        url: 'https://github.com/MohammedDiab1/finetune_vla',
        video: '/repos/finetune_vla.mp4',
        tagline: 'Fine-tune a robot foundation model on a new robot',
        problem:
            'A pretrained robot policy stops working as soon as the robot or its setup changes.',
        description:
            'A pretrained policy picks up a box with a Franka Panda, fails when the same arm is mounted differently, and works again after fine-tuning on 200 demonstrations. Runs on a laptop in one command and compares three fine-tuning recipes.',
        robot: 'Franka Panda',
        tags: ['VLA', 'Fine-tuning', 'LoRA', 'MuJoCo'],
        updated: 'Nov 2026',
    },
    {
        name: 'PMK',
        category: 'autonomy',
        url: 'https://github.com/MohammedDiab1/PMK',
        video: '/repos/PMK.mp4',
        tagline: 'Perception and Manipulation Knowledge',
        problem:
            'A planner sees poses and labels, but not what an object is, how it can be grasped, or where it belongs.',
        description:
            'An ontology framework following IEEE 1872, with Prolog queries, that describes objects, robots and sensors. In the demo the robot asks the ontology which object to pick, at what height to grasp it and where to place it.',
        robot: 'PAL TIAGo',
        tags: ['Ontology', 'IEEE 1872', 'Prolog', 'MuJoCo'],
        updated: 'Dec 2026',
    },
    {
        name: 'Failure_ontology',
        category: 'autonomy',
        url: 'https://github.com/MohammedDiab1/Failure_ontology',
        video: '/repos/Failure_ontology.mp4',
        tagline: 'What failed, why, and who reported it',
        problem:
            'When a manipulation task fails, the robot knows that it failed but not why, so it cannot choose a recovery.',
        description:
            'An OWL ontology of geometric, hardware and software failures in planning and execution. The demo runs six box picks, five of which fail in different ways (no IK solution, collisions, slip, missed grasp), and interprets each one through the ontology.',
        robot: 'UR5e + Robotiq 2F-85',
        tags: ['Failure recovery', 'OWL', 'Planning', 'MuJoCo'],
        updated: 'Dec 2026',
    },
    {
        name: 'Trust-ontology',
        category: 'trust',
        url: 'https://github.com/MohammedDiab1/Trust-ontology',
        video: '/repos/Trust-ontology.mp4',
        tagline: 'A formal vocabulary for trust in HRI',
        problem:
            'A robot working with people has no formal way to judge whether a situation is risky or whether its behaviour builds or loses trust.',
        description:
            'An ontology of trust, risk, interaction and situation from the Personal Robotics Lab at Imperial College London. In the demo an arm hands a wineglass to a person under three conditions and queries the ontology to adapt how it behaves next.',
        robot: 'Kinova Gen3 + Robotiq 2F-85',
        tags: ['HRI', 'Trust', 'OWL', 'MuJoCo'],
        updated: 'Dec 2026',
    },
    {
        name: 'DynamicMovementPrimitives',
        category: 'learning',
        url: 'https://github.com/MohammedDiab1/DynamicMovementPrimitives',
        video: '/repos/DynamicMovementPrimitives.mp4',
        tagline: 'Learning from demonstration',
        problem:
            'A recorded arm motion only replays to the exact goal it was demonstrated for.',
        description:
            'Records a demonstrated arm motion, learns a Dynamic Movement Primitive from it and replays the motion towards a new goal. A ROS 1 package plus a standalone simulation of the same pipeline.',
        robot: 'PAL TIAGo',
        tags: ['Imitation learning', 'DMP', 'ROS', 'MuJoCo'],
        updated: 'Dec 2026',
    },
    {
        name: 'SensingNode',
        category: 'perception',
        url: 'https://github.com/MohammedDiab1/SensingNode',
        video: '/repos/SensingNode.mp4',
        tagline: 'Object poses from AR markers',
        problem:
            'A manipulation pipeline needs to know where each object is before it can plan a grasp.',
        description:
            'A ROS 1 node that locates objects in the workspace from AR markers and serves their poses to other nodes. The demo detects three cubes from a gripper camera, checks the poses against ground truth and picks one.',
        robot: 'UFACTORY xArm7',
        tags: ['Perception', 'AR markers', 'ROS', 'MuJoCo'],
        updated: 'Dec 2026',
    },
    {
        name: 'RFID-lib',
        category: 'perception',
        url: 'https://github.com/MohammedDiab1/RFID-lib',
        video: '/repos/RFID-lib.mp4',
        tagline: 'RFID tags as robot-readable object memory',
        problem:
            'Vision cannot always tell which object is which, or carry information that travels with the object.',
        description:
            'A C/C++ library and ROS 1 service node for a ThingMagic UHF RFID reader. In the demo an arm sweeps a simulated antenna over tagged objects, finds one by its EPC, then reads and writes the tag memory.',
        robot: 'KUKA LBR iiwa 14',
        tags: ['RFID', 'C/C++', 'ROS', 'MuJoCo'],
        updated: 'Dec 2026',
    },
];
