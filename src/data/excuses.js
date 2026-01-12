export const CATEGORIES = [
    { id: 'vague', label: 'General / Vague' },
    { id: 'medical', label: 'Not Feeling It' },
    { id: 'work', label: 'Work / Busy' },
    { id: 'family', label: 'Family / Prior Commitment' },
    { id: 'money', label: 'Money / Budgeting' },
    { id: 'parents', label: 'Strict Parents / House Rules' },
    { id: 'selfcare', label: 'Self-Care / Me Time' },
    { id: 'romance', label: 'Date / Letting Down Gently' },
    { id: 'tech', label: 'Tech / Car Trouble' },
    { id: 'weather', label: 'Weather / Transport' },
];

export const RELATIONS = [
    { id: 'friend', label: 'Friend' },
    { id: 'colleague', label: 'Colleague' },
    { id: 'acquaintance', label: 'Acquaintance' },
    { id: 'boss', label: 'Boss / Manager' },
    { id: 'crush', label: 'Crush / Date' },
    { id: 'relative', label: 'Relative' },
    { id: 'stranger', label: 'Stranger / Other' },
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
        "I'm on babysitting/pet-sitting duty tonight! Look at me being responsible.",
        "Family drama calling my name tonight, unfortunately. Rain check?",
    ],
    money: [
        "I'm trying to be really strict with my budget this month, so I'm doing a 'no-spend' challenge. Have a blast though!",
        "My bank account is looking a little sad right now, so I'm sticking to homemade dinner. Next time when I'm rich!",
        "I'm saving up for a big trip/purchase, so I'm in hibernation mode until payday.",
        "I'd love to, but I'm officially on a financial detox right now. Catch you when I'm liquid again!",
        "Balling on a budget over here, so I gotta sit this one out. Drink one for me!",
    ],
    parents: [
        "My parents are being super strict about me staying in tonight (long story). Ugh!",
        "Roommate agreement says tonight is cleaning night, and I can't get out of it.",
        "My folks need me specifically at home tonight for a family discussion. Fun times...",
        "I promised my parents I'd stay in and help with house stuff. Can't escape this time!",
        "Strict curfew enforcement in effect tonight. I'm grounded (basically).",
    ],
    selfcare: [
        "I have a hot date with a face mask and a book tonight. Self-care is non-negotiable!",
        "I'm taking a 'me' night to do absolutely nothing. It's heavily scheduled.",
        "Tonight is my designated crafting/gaming night. I can't break the streak!",
        "I need to decompress and be introverted for a few hours. Trust me, I'm doing everyone a favor!",
        "I'm just going to stay in and binge-watch my show. No shame in my game.",
    ],
    romance: [
        "You seem really great, but I'm just not in the headspace for dating right now. Focusing on myself!",
        "I'd love to hang out, but strictly as friends! If that works, let me know.",
        "I'm taking a break from the dating scene for a bit to recharge.",
        "I think you're awesome, but I don't feel that specific spark. I’d love to stay friendly though!",
        "I'm currently emotionally unavailable (and also physically unavailable tonight).",
    ],
    tech: [
        "My car is making a weird noise so I'm afraid to drive it until I get it looked at.",
        "My phone died and I missed this message until just now! And now it's too late to make it. So sorry!",
        "My internet is down and I'm dealing with tech support hell right now.",
        "I'm locked out of my specific app/calendar and just realized I double booked myself!",
        "Waiting for a tow truck/repair person. Adult life is glamorous!",
    ],
    weather: [
        "The weather is looking super dodgy and I don't want to risk driving in it.",
        "It is way too cold/hot/rainy to leave the house. I am weak!",
        "I missed the last convenient train/bus, so I'm stranded at home.",
        "The traffic looks like an absolute nightmare right now, I think I'll skip the road rage.",
        "It's raining sideways, so I'm declaring it a cozy night in.",
    ]
};

const FILLERS = [
    "Let's definitely plan something soon though!",
    "Please have an extra drink/bite for me!",
    "Text me how it goes!",
    "So bummed to miss out.",
    "You guys are going to have a blast!",
    "Make sure to take pics!",
    "Enjoy for both of us!",
];

export function generateExcuse(category, relation) {
    // Fallback if category doesn't exist (e.g. user selected something new but code hasn't updated somewhere else)
    const templates = TEMPLATES[category] || TEMPLATES['vague'];
    const base = templates[Math.floor(Math.random() * templates.length)];
    const filler = Math.random() > 0.4 ? FILLERS[Math.floor(Math.random() * FILLERS.length)] : "";

    return `${base} ${filler}`.trim();
}
