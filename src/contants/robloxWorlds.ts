export interface RobloxImage {
    src: string;
    alt: string;
    kind: 'cover' | 'screenshot';
}

export interface RobloxWorld {
    id: string;
    universeId: number;
    name: string;
    genre: string;
    description: string;
    publisher: string;
    href: string;
    roles: string[];
    images: RobloxImage[];
}

// Roles confirmed by Pandu on 2026-10-21. Names, categories and descriptions
// checked against Roblox's public Games API on that date; summaries below are
// about the experience, not claims that Pandu built every feature alone.
// Cover images come from Roblox's public Thumbnails API. Add owner-supplied
// gameplay screenshots to `images` with kind: 'screenshot' when provided.
const roles = ['Builder', 'Developer / Scripter'];

export const robloxWorlds: RobloxWorld[] = [
    {
        id: 'anmu', universeId: 10766009412, name: 'ANMU', genre: 'Horror · Survival / Escape',
        description: 'A fallen elevator. An unfamiliar floor. A horror experience where every move matters.',
        publisher: 'Jothem Studio', href: 'https://www.roblox.com/games/86779099589017/ANMU', roles,
        images: [{ src: '/image/roblox/anmu.webp', alt: 'ANMU Roblox cover: a creature in a dark corridor, seen through a recording camera.', kind: 'cover' }],
    },
    {
        id: 'jam-malam', universeId: 9678972189, name: 'JAM MALAM', genre: 'Entertainment · Music & Audio',
        description: 'A late-night social space for music, dancing and hanging out with friends.',
        publisher: 'Jothem Studio', href: 'https://www.roblox.com/games/128004163428854/JAM-MALAM', roles,
        images: [{ src: '/image/roblox/jam-malam.webp', alt: 'JAM MALAM experience cover published on Roblox.', kind: 'cover' }],
    },
    {
        id: 'bentengan', universeId: 10118267898, name: 'BENTENGAN', genre: 'Party & Casual · Childhood Game',
        description: 'The Indonesian playground game, reimagined for Roblox: defend your base, rescue teammates and capture the opposing fortress.',
        publisher: 'Jothem Studio', href: 'https://www.roblox.com/games/120348048719750/BENTENGAN', roles,
        images: [{ src: '/image/roblox/bentengan.webp', alt: 'BENTENGAN Roblox cover: two players chasing through a sunlit block-built arena.', kind: 'cover' }],
    },
    {
        id: 'are-you-fine', universeId: 8735100804, name: 'Are you fine?', genre: 'Social',
        description: 'A quiet Japanese nature hideaway for walks, music, shared notes and time with friends.',
        publisher: 'Cloudrest Valley', href: 'https://www.roblox.com/games/109727107449367/Are-you-fine', roles,
        images: [{ src: '/image/roblox/are-you-fine.webp', alt: 'Are you fine? experience cover published on Roblox.', kind: 'cover' }],
    },
    {
        id: 'solova-hangout', universeId: 10771140962, name: 'Solova Hangout', genre: 'Social',
        description: 'Lakeside views, beaches and relaxed fishing in a social world that moves from day to night.',
        publisher: 'SOLOVA COMMUNITY', href: 'https://www.roblox.com/games/117700301942271/Solova-Hangout', roles,
        images: [{ src: '/image/roblox/solova-hangout.webp', alt: 'Solova Hangout Roblox cover: an illustrated Halloween lakeside village.', kind: 'cover' }],
    },
    {
        id: 'indo-talk', universeId: 9260098047, name: 'INDO TALK', genre: 'Social',
        description: 'An Indonesian social world combining voice chat, casual jobs and quick minigames.',
        publisher: 'XavierStudio', href: 'https://www.roblox.com/games/96617433288798/INDO-TALK', roles,
        images: [{ src: '/image/roblox/indo-talk.webp', alt: 'INDO TALK experience cover published on Roblox.', kind: 'cover' }],
    },
    {
        id: 'hideout-voice', universeId: 8567016697, name: 'HIDEOUT VOICE', genre: 'Social',
        description: 'Cozy hangout spaces, photo spots and light minigames built around meeting and talking with friends.',
        publisher: 'XavierStudio', href: 'https://www.roblox.com/games/96699313847189/HIDEOUT-VOICE', roles,
        images: [{ src: '/image/roblox/hideout-voice.webp', alt: 'HIDEOUT VOICE experience cover published on Roblox.', kind: 'cover' }],
    },
];
