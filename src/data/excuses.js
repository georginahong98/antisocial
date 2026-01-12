export const CATEGORIES = [
    { id: 'vague', label: 'General / Vague' },
    { id: 'medical', label: 'Not Feeling It' },
    { id: 'work', label: 'Work / Busy' },
    { id: 'family', label: 'Family / Prior Commitment' },
];

export const RELATIONS = [
    { id: 'friend', label: 'Friend' },
    { id: 'colleague', label: 'Colleague' },
    { id: 'acquaintance', label: 'Acquaintance' },
];

const TEMPLATES = {
    vague: [
        "That sounds so fun! I've been running on fumes lately though, so I think I need to just crash tonight to be human tomorrow.",
        "I'd honestly love to, but I promised myself I'd take a quiet night in to recharge. My social battery is at 0%.",
        "Oh, I wish I could! I'm trying to get my life together a bit tonight, otherwise my whole week is going to be chaotic.",
        "You know I'd usually be down, but I've got a few things I really need to sort out at home. Next time for sure!",
        "I'm so tempted! But I really need to catch up on sleep or I'm going to be a zombie. Have the best time!",
    ],
    medical: [
        "I'm devastated but I think I'm coming down with something and want to play it safe so I don't get you sick.",
        "I’ve got this nagging headache that just won't quit, so I'm probably going to try to sleep it off. Have a drink for me!",
        "My stomach has been acting up all day, so I think I'm stuck with tea and toast tonight. Ugh, terrible timing!",
        "I'm not feeling 100% today, so I'm going to listen to my body and rest up. Miss you though!",
        "I think I pushed myself too hard at the gym/work, feeling super wiped out. Need to recover!",
    ],
    work: [
        "I would love to join, but work has been absolutely crazy and I have a deadline I can't ignore.",
        "I'm stuck finishing up a project that's taking way longer than expected. Adulting is hard!",
        "I got pulled into some last-minute work stuff that I have to handle tonight. So annoying!",
        "I need to prep for a big meeting tomorrow, so I have to be boring and stay in. Have fun!",
        "My boss just dropped something urgent on me, so I'm chained to my desk for the evening.",
    ],
    family: [
        "I'd love to, but I promised to help my family with something tonight that I can't get out of.",
        "I have a family commitment I totally forgot about until just now. So sorry!",
        "My parents/cousin are needing some help tonight, so I'm on duty!",
        "I'm on babysitting/pet-sitting duty tonight! ",
    ]
};

const FILLERS = [
    "Let's definitely plan something soon though!",
    "Please have an extra drink/bite for me!",
    "Text me how it goes!",
    "So bummed to miss out.",
    "You guys are going to have a blast!",
];

export function generateExcuse(category, relation) {
    const templates = TEMPLATES[category] || TEMPLATES['vague'];
    const base = templates[Math.floor(Math.random() * templates.length)];
    const filler = Math.random() > 0.4 ? FILLERS[Math.floor(Math.random() * FILLERS.length)] : "";

    return `${base} ${filler}`.trim();
}
