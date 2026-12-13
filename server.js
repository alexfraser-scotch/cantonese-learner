const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const ttsAudioCache = new Map();
const MAX_TTS_CACHE = 500;


const DATA_DIR = path.join(__dirname, 'data');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

const ROOT_ADMIN_EMAILS = ['canewjour@gmail.com'];

let inMemoryUsersStore = null;

function ensureUsersFile() {
    try {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        if (!fs.existsSync(USERS_FILE)) {
            const initialUsers = [
                {
                    id: 'usr-root-01',
                    email: 'canewjour@gmail.com',
                    displayName: 'canewjour (Root)',
                    role: 'root',
                    status: 'active',
                    createdAt: new Date().toISOString(),
                    lastLoginAt: new Date().toISOString()
                }
            ];
            fs.writeFileSync(USERS_FILE, JSON.stringify(initialUsers, null, 2), 'utf-8');
            inMemoryUsersStore = initialUsers;
        }
    } catch (e) {
        console.warn('ensureUsersFile notice:', e.message);
    }
}

function readUsers() {
    ensureUsersFile();
    if (inMemoryUsersStore && inMemoryUsersStore.length > 0) {
        return inMemoryUsersStore;
    }
    try {
        if (fs.existsSync(USERS_FILE)) {
            const raw = fs.readFileSync(USERS_FILE, 'utf-8');
            inMemoryUsersStore = JSON.parse(raw);
        }
    } catch (e) {
        console.warn('readUsers notice:', e.message);
    }

    if (!Array.isArray(inMemoryUsersStore) || inMemoryUsersStore.length === 0) {
        inMemoryUsersStore = [
            {
                id: 'usr-root-01',
                email: 'canewjour@gmail.com',
                displayName: 'canewjour (Root)',
                role: 'root',
                status: 'active',
                createdAt: new Date().toISOString(),
                lastLoginAt: new Date().toISOString()
            }
        ];
    }

    // Guarantee Root Admin exists with immutable 'root' role and 'active' status
    ROOT_ADMIN_EMAILS.forEach(rootEmail => {
        const rootUser = inMemoryUsersStore.find(u => u.email && u.email.toLowerCase() === rootEmail.toLowerCase());
        if (rootUser) {
            rootUser.role = 'root';
            rootUser.status = 'active';
        } else {
            inMemoryUsersStore.unshift({
                id: `usr-root-${Date.now()}`,
                email: rootEmail,
                displayName: `${rootEmail.split('@')[0]} (Root)`,
                role: 'root',
                status: 'active',
                createdAt: new Date().toISOString(),
                lastLoginAt: new Date().toISOString()
            });
        }
    });

    return inMemoryUsersStore;
}

function writeUsers(users) {
    if (!Array.isArray(users)) return false;
    // Enforce Root Admin immutability on write
    users.forEach(u => {
        if (u.email && ROOT_ADMIN_EMAILS.some(r => r.toLowerCase() === u.email.toLowerCase())) {
            u.role = 'root';
            u.status = 'active';
        }
    });
    inMemoryUsersStore = users;
    try {
        if (!fs.existsSync(DATA_DIR)) {
            fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
        return true;
    } catch (e) {
        console.warn('writeUsers notice:', e.message);
        return true;
    }
}

function isAuthorizedAdmin(email) {
    if (!email) return false;
    const cleanEmail = email.toLowerCase().trim();
    if (ROOT_ADMIN_EMAILS.some(r => r.toLowerCase() === cleanEmail)) return true;
    const users = readUsers();
    const user = users.find(u => u.email && u.email.toLowerCase() === cleanEmail);
    return !!(user && (user.role === 'admin' || user.role === 'root') && user.status === 'active');
}

const DEFAULT_PROFILES = [
    {
        id: 'prof-greetings-01',
        name: 'Essential Greetings & Basics (廣東話日常對話)',
        category: 'Basics',
        description: 'Common Cantonese greetings, polite expressions, and daily conversation starters.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-1',
                word: '你好',
                jyutping: 'nei5 hou2',
                meaning: 'Hello / How are you',
                example: '你好！很高興認識你。',
                example_meaning: 'Hello! Nice to meet you.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-2',
                word: '多謝',
                jyutping: 'do1 ze6',
                meaning: 'Thank you (for gifts / favors)',
                example: '多謝你的禮物，我好喜歡！',
                example_meaning: 'Thank you for your gift, I really like it!',
                mastered: true,
                favorite: false
            },
            {
                id: 'w-3',
                word: '唔該',
                jyutping: 'm4 goi1',
                meaning: 'Thank you (for service) / Excuse me / Please',
                example: '唔該，借借。',
                example_meaning: 'Excuse me, please let me through.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-4',
                word: '早晨',
                jyutping: 'zou2 san4',
                meaning: 'Good morning',
                example: '早晨！今日天氣真係好。',
                example_meaning: 'Good morning! Today\'s weather is really nice.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-5',
                word: '再見',
                jyutping: 'zoi3 gin3',
                meaning: 'Goodbye / See you again',
                example: '我哋聽日再見！',
                example_meaning: 'We will see each other again tomorrow!',
                mastered: true,
                favorite: false
            },
            {
                id: 'w-6',
                word: '食咗飯未？',
                jyutping: 'sik6 zo2 faan6 mei6?',
                meaning: 'Have you eaten yet? (Common greeting)',
                example: '食咗飯未呀？一齊去食啦！',
                example_meaning: 'Have you eaten yet? Let\'s go eat together!',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-7',
                word: '冇問題',
                jyutping: 'mou5 man6 tai4',
                meaning: 'No problem / You\'re welcome',
                example: '冇問題，包喺我身上！',
                example_meaning: 'No problem, leave it all to me!',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-8',
                word: '呢個幾多錢？',
                jyutping: 'ni1 go3 gei2 do1 cin2?',
                meaning: 'How much is this?',
                example: '唔該，呢個幾多錢呀？',
                example_meaning: 'Excuse me, how much is this one?',
                mastered: false,
                favorite: false
            }
        ]
    },
    {
        id: 'prof-dining-02',
        name: 'Cha Chaan Teng & Dining (茶餐廳與飲茶)',
        category: 'Food & Dining',
        description: 'Essential vocabulary for ordering food, tea restaurant items, and dim sum.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-9',
                word: '凍檸茶',
                jyutping: 'dung3 ning4 caa4',
                meaning: 'Iced Lemon Tea',
                example: '唔該要一杯凍檸茶，少甜走冰！',
                example_meaning: 'One iced lemon tea please, less sweet and no ice!',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-10',
                word: '蛋撻',
                jyutping: 'daan6 taat3',
                meaning: 'Egg Tart',
                example: '呢間餅店嘅酥皮蛋撻好出名。',
                example_meaning: 'This bakery\'s puff pastry egg tarts are very famous.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-11',
                word: '點心',
                jyutping: 'dim2 sam1',
                meaning: 'Dim Sum',
                example: '星期日我們全家人去飲茶食點心。',
                example_meaning: 'On Sunday our whole family goes to drink tea and eat dim sum.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-12',
                word: '埋單',
                jyutping: 'maai4 daan1',
                meaning: 'Check / Bill please',
                example: '夥計，唔該埋單！',
                example_meaning: 'Waiter, check please!',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-13',
                word: '菠蘿包',
                jyutping: 'bo1 lo4 baau1',
                meaning: 'Pineapple Bun',
                example: '熱菠蘿油加一杯熱奶茶最正。',
                example_meaning: 'Hot pineapple bun with butter plus a hot milk tea is the absolute best.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-14',
                word: '叉燒包',
                jyutping: 'caa1 siu1 baau1',
                meaning: 'BBQ Pork Bun',
                example: '蒸籠入面嘅叉燒包熱辣辣。',
                example_meaning: 'The BBQ pork buns inside the bamboo steamer are piping hot.',
                mastered: false,
                favorite: false
            }
        ]
    },
    {
        id: 'prof-tech-03',
        name: 'Tech & Modern Terms (科技與生活用語)',
        category: 'Technology',
        description: 'Modern vocabulary for smartphones, internet, computing, and digital life.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-15',
                word: '手提電話',
                jyutping: 'sau2 tai4 din6 waa2',
                meaning: 'Mobile Phone / Smartphone',
                example: '我部手提電話快要冇電喇。',
                example_meaning: 'My mobile phone is almost out of battery.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-16',
                word: '網絡',
                jyutping: 'mong5 lok6',
                meaning: 'Internet / Network',
                example: '呢度嘅 WiFi 網絡速度好快。',
                example_meaning: 'The WiFi network speed here is very fast.',
                mastered: true,
                favorite: false
            },
            {
                id: 'w-17',
                word: '應用程式',
                jyutping: 'jing3 jung6 cing4 sik1',
                meaning: 'Application / App',
                example: '我寫咗個廣東話學習應用程式。',
                example_meaning: 'I wrote a Cantonese learning application.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-18',
                word: '充電器',
                jyutping: 'cung1 din6 hei3',
                meaning: 'Charger / Power Bank',
                example: '你有冇帶手提電話充電器？',
                example_meaning: 'Do you have a phone charger with you?',
                mastered: false,
                favorite: false
            }
        ]
    },
    {
        id: 'prof-emotions-04',
        name: 'Feelings & Emotions (廣東話心情與感受)',
        category: 'Emotions',
        description: 'Express feelings, psychological states, and moods in natural spoken Cantonese.',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-19',
                word: '生氣',
                jyutping: 'saang1 hei3',
                meaning: 'Angry / Mad',
                example: '你唔好咁生氣啦，坐低飲杯水先。',
                example_meaning: "Don't be so angry, sit down and have a glass of water first.",
                mastered: false,
                favorite: true
            },
            {
                id: 'w-20',
                word: '害怕',
                jyutping: 'hoi2 paa3',
                meaning: 'Scared / Afraid',
                example: '佢好害怕睇恐怖片。',
                example_meaning: 'He is very scared of watching horror movies.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-21',
                word: '緊張',
                jyutping: 'gan2 zoeng1',
                meaning: 'Nervous / Tense',
                example: '聽日要演講，我好緊張。',
                example_meaning: 'I have a speech tomorrow, I feel very nervous.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-22',
                word: '擔心',
                jyutping: 'daam1 sam1',
                meaning: 'Worried / Anxious',
                example: '唔使擔心，事情一定會順利的。',
                example_meaning: "Don't worry, things will definitely go smoothly.",
                mastered: true,
                favorite: false
            },
            {
                id: 'w-23',
                word: '害羞',
                jyutping: 'hoi6 sau1',
                meaning: 'Shy / Blushing',
                example: '個小朋友見到陌生人就有啲害羞。',
                example_meaning: 'The child gets a little shy when meeting strangers.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-24',
                word: '勇敢',
                jyutping: 'jung5 gam2',
                meaning: 'Brave / Courageous',
                example: '消防員非常勇敢，救咗好多人。',
                example_meaning: 'Firefighters are very brave and have saved many people.',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-25',
                word: '開心',
                jyutping: 'hoi1 sam1',
                meaning: 'Happy / Joyful',
                example: '今日同朋友聚會好開心！',
                example_meaning: 'Today hanging out with friends was so happy!',
                mastered: true,
                favorite: true
            },
            {
                id: 'w-26',
                word: '傷心',
                jyutping: 'soeng1 sam1',
                meaning: 'Sad / Heartbroken',
                example: '聽到呢個壞消息，大家都很傷心。',
                example_meaning: 'Hearing this bad news, everyone was very sad.',
                mastered: false,
                favorite: false
            }
        ]
    },
    {
        author: 'Hong Kong Cultural Heritage',
        difficulty: 'Intermediate',
        likes: 88,
        id: 'prof-slang-04',
        name: 'Hong Kong Slang & Xiehouyu (香港地道潮語與歇後語)',
        category: 'Culture',
        description: 'Essential colloquial Hong Kong slang, 4-character idioms, and classic allegorical sayings (歇後語).',
        createdAt: new Date().toISOString(),
        items: [
            {
                id: 'w-slang-01',
                word: '食死貓',
                jyutping: 'sik6 sei2 maau1',
                meaning: 'Being scapegoated / Wrongfully blamed',
                example: '件事明明唔關佢事，佢今次真係食死貓喇。',
                example_meaning: 'The matter clearly had nothing to do with him; he really took the blame unfairly this time.',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-slang-02',
                word: '炒魷魚',
                jyutping: 'caau2 jau4 jyu4',
                meaning: 'Getting fired / Dismissed from a job',
                example: '老細話公司要減開支，今日炒咗幾個人魷魚。',
                example_meaning: 'The boss said the company needs to cut costs and fired a few people today.',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-slang-03',
                word: '賣大包',
                jyutping: 'maai6 daai6 baau1',
                meaning: 'Offering huge bargains / Extremely generous discounts',
                example: '呢間鋪頭清貨大減價，真係賣大包！',
                example_meaning: 'This shop is having a clearance sale, they\'re really offering huge bargains!',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-slang-04',
                word: '執生',
                jyutping: 'zap1 saang1',
                meaning: 'Improvise / Adapt flexibly to the situation',
                example: '陣間個客如果發脾氣，你要識得執生呀！',
                example_meaning: 'If the client loses their temper in a moment, you need to know how to adapt and improvise!',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-slang-05',
                word: '放飛機',
                jyutping: 'fong3 fei1 gei1',
                meaning: 'Stand someone up / Fail to show up for an appointment',
                example: '約好咗七點喺地鐵站見，佢竟然放我飛機！',
                example_meaning: 'We agreed to meet at 7pm at the MTR station, but he actually stood me up!',
                mastered: false,
                favorite: false
            },
            {
                id: 'w-slang-06',
                word: '搞掂',
                jyutping: 'gaau2 dim2',
                meaning: 'All settled / Solved / Done and dusted',
                example: '呢份報表我已經搞掂喇，隨時可以交。',
                example_meaning: 'I\'ve already completed this report, it\'s ready to submit anytime.',
                mastered: true,
                favorite: false
            },
            {
                id: 'w-slang-07',
                word: '泥菩薩過江',
                jyutping: 'nai4 pou4 saat3 gwo3 gong1',
                meaning: 'Clay idol crossing a river — barely able to save oneself (自身難保)',
                example: '我而家都泥菩薩過江，點幫到你借錢呀？',
                example_meaning: 'I can barely keep my own head above water right now, how can I lend you money?',
                mastered: false,
                favorite: true
            },
            {
                id: 'w-slang-08',
                word: '單眼佬睇榜',
                jyutping: 'daan1 ngaan5 lou2 tai2 bong2',
                meaning: 'One-eyed man looking at exam board — obvious at a glance (一目了然)',
                example: '邊個做錯事？單眼佬睇榜，一目了然啦！',
                example_meaning: 'Who made the mistake? It\'s as plain as day, obvious at a single glance!',
                mastered: false,
                favorite: false
            }
        ]
    }
];

function ensureDataFile() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(PROFILES_FILE)) {
        fs.writeFileSync(PROFILES_FILE, JSON.stringify(DEFAULT_PROFILES, null, 2), 'utf-8');
    }
}

const IMAGE_MAP = {
    '你好': 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80',
    '多謝': 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80',
    '唔該': 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=80',
    '早晨': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
    '再見': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    '食咗飯未？': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    '冇問題': 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    '呢個幾多錢？': 'https://images.unsplash.com/photo-1556742049-0a675659850e?auto=format&fit=crop&w=600&q=80',
    '凍檸茶': 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    '蛋撻': 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    '點心': 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80',
    '埋單': 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
    '菠蘿包': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    '叉燒包': 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80',
    '手提電話': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
    '網絡': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    '應用程式': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    '充電器': 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
    '生氣': 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80',
    '憤怒': 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80',
    '害怕': 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    '恐懼': 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80',
    '緊張': 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=600&q=80',
    '擔心': 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=600&q=80',
    '害羞': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    '勇敢': 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=600&q=80',
    '開心': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    '傷心': 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=600&q=80'
};

const MEANING_ZH_MAP = {
    '你好': '你好 / 招呼問候',
    '多謝': '多謝 / 感謝致謝',
    '唔該': '唔該 / 勞煩客氣',
    '早晨': '早晨 / 早上好',
    '再見': '再見 / 告別告辭',
    '食咗飯未？': '食飯未 / 日常問候',
    '冇問題': '冇問題 / 沒關係',
    '呢個幾多錢？': '多少錢 / 詢問價格',
    '凍檸茶': '凍檸茶 / 冰檸檬茶',
    '生氣': '生氣 / 憤怒 / 發火',
    '害怕': '害怕 / 恐懼 / 驚慌',
    '緊張': '緊張 / 忐忑不安',
    '擔心': '擔心 / 憂慮 / 牽掛',
    '害羞': '害羞 / 怕醜 / 靦腆',
    '勇敢': '勇敢 / 膽大 / 英勇',
    '開心': '開心 / 快樂 / 歡喜',
    '傷心': '傷心 / 難過 / 悲傷',
    '蛋撻': '蛋撻 / 酥皮雞蛋塔',
    '點心': '點心 / 飲茶點心',
    '埋單': '埋單 / 結賬買單',
    '菠蘿包': '菠蘿包 / 港式菠蘿油',
    '叉燒包': '叉燒包 / 港式點心包子',
    '手提電話': '手提電話 / 智能手機',
    '網絡': '網絡 / 互聯網',
    '應用程式': '應用程式 / 手機App',
    '充電器': '充電器 / 行動電源'
};

const DYNAMIC_PROFILES_FILE = path.join(DATA_DIR, 'dynamic_community_profiles.json');
let inMemoryProfilesStore = null;

function readProfiles() {
    ensureDataFile();
    if (inMemoryProfilesStore && inMemoryProfilesStore.length > 0) {
        return inMemoryProfilesStore;
    }
    try {
        let raw = null;
        if (fs.existsSync(DYNAMIC_PROFILES_FILE)) {
            raw = fs.readFileSync(DYNAMIC_PROFILES_FILE, 'utf-8');
        } else if (fs.existsSync(PROFILES_FILE)) {
            raw = fs.readFileSync(PROFILES_FILE, 'utf-8');
        }

        if (raw) {
            let parsed = JSON.parse(raw);
            DEFAULT_PROFILES.forEach(dp => {
                if (!parsed.some(p => p.id === dp.id)) parsed.push(dp);
            });
            inMemoryProfilesStore = parsed.map((p, idx) => ({
                author: p.author || 'Cantonese Community',
                difficulty: p.difficulty || (idx % 2 === 0 ? 'Beginner' : 'Intermediate'),
                likes: typeof p.likes === 'number' ? p.likes : 12 + idx * 5,
                ...p,
                items: (p.items || []).map(item => ({
                    ...item,
                    meaning_zh: item.meaning_zh || MEANING_ZH_MAP[item.word] || `${item.word} (廣東話詞彙)`,
                    image: item.image || IMAGE_MAP[item.word] || `https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80`
                }))
            }));
            return inMemoryProfilesStore;
        }
    } catch (e) {
        console.error('Error reading profiles file:', e);
    }
    inMemoryProfilesStore = DEFAULT_PROFILES;
    return inMemoryProfilesStore;
}

function writeProfiles(profiles) {
    ensureDataFile();
    inMemoryProfilesStore = profiles;
    try {
        fs.writeFileSync(PROFILES_FILE, JSON.stringify(profiles, null, 2), 'utf-8');
        fs.writeFileSync(DYNAMIC_PROFILES_FILE, JSON.stringify(profiles, null, 2), 'utf-8');
        return true;
    } catch (e) {
        console.error('Error writing profiles file:', e);
        return true;
    }
}

const SCENARIOS_FILE = path.join(DATA_DIR, 'scenarios.json');
const DYNAMIC_SCENARIOS_FILE = path.join(DATA_DIR, 'dynamic_community_scenarios.json');
let inMemoryScenariosStore = null;

function readScenarios() {
    ensureDataFile();
    if (inMemoryScenariosStore && inMemoryScenariosStore.length > 0) {
        return inMemoryScenariosStore;
    }
    try {
        let raw = null;
        if (fs.existsSync(DYNAMIC_SCENARIOS_FILE)) {
            raw = fs.readFileSync(DYNAMIC_SCENARIOS_FILE, 'utf-8');
        } else if (fs.existsSync(SCENARIOS_FILE)) {
            raw = fs.readFileSync(SCENARIOS_FILE, 'utf-8');
        }

        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                inMemoryScenariosStore = parsed;
                return inMemoryScenariosStore;
            }
        }
    } catch (e) {
        console.error('Error reading scenarios file:', e);
    }
    return inMemoryScenariosStore || [];
}

function writeScenarios(scenarios) {
    ensureDataFile();
    inMemoryScenariosStore = scenarios;
    try {
        fs.writeFileSync(SCENARIOS_FILE, JSON.stringify(scenarios, null, 2), 'utf-8');
        fs.writeFileSync(DYNAMIC_SCENARIOS_FILE, JSON.stringify(scenarios, null, 2), 'utf-8');
        return true;
    } catch (e) {
        console.error('Error writing scenarios file:', e);
        return true;
    }
}

const USER_PROGRESS_FILE = path.join(DATA_DIR, 'user_progress.json');

const READING_CHAPTERS_FILE = path.join(DATA_DIR, 'reading_chapters.json');
let inMemoryReadingChapters = null;

function readReadingChapters() {
    ensureDataFile();
    if (inMemoryReadingChapters && inMemoryReadingChapters.length > 0) {
        return inMemoryReadingChapters;
    }
    try {
        if (fs.existsSync(READING_CHAPTERS_FILE)) {
            const raw = fs.readFileSync(READING_CHAPTERS_FILE, 'utf-8');
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                inMemoryReadingChapters = parsed;
                return inMemoryReadingChapters;
            }
        }
    } catch (e) {
        console.error('Error reading reading_chapters file:', e);
    }
    return inMemoryReadingChapters || [];
}

function writeReadingChapters(chapters) {
    ensureDataFile();
    inMemoryReadingChapters = chapters;
    try {
        fs.writeFileSync(READING_CHAPTERS_FILE, JSON.stringify(chapters, null, 2), 'utf-8');
        return true;
    } catch (e) {
        console.error('Error writing reading_chapters file:', e);
        return true;
    }
}

function buildReadingCharLookup() {
    const map = {};
    const existing = readReadingChapters();
    existing.forEach(ch => {
        (ch.lines || []).forEach(line => {
            (line.tokens || []).forEach(tok => {
                if (tok && tok.char && !map[tok.char] && (tok.pinyin || tok.jyutping)) {
                    map[tok.char] = { pinyin: tok.pinyin || '', jyutping: tok.jyutping || '' };
                }
            });
        });
    });
    return map;
}

function tokenizeReadingText(rawText, clientLines = null) {
    const lookup = buildReadingCharLookup();
    const punctRegex = /^[，。！？：、「」『』《》…—～·\s\t,\.!?\:;()（）]$/;

    if (Array.isArray(clientLines) && clientLines.length > 0) {
        return clientLines
            .map((line, idx) => {
                const cleanText = String(line.text || '').trim().replace(/[<>]/g, '');
                if (!cleanText) return null;
                const tokens = Array.isArray(line.tokens) && line.tokens.length > 0
                    ? line.tokens.map(t => {
                        const c = String(t.char || '').replace(/[<>]/g, '');
                        const fallback = lookup[c] || {};
                        return {
                            char: c,
                            pinyin: String(t.pinyin || fallback.pinyin || (punctRegex.test(c) ? c : '')).replace(/[<>]/g, ''),
                            jyutping: String(t.jyutping || fallback.jyutping || (punctRegex.test(c) ? c : '')).replace(/[<>]/g, '')
                        };
                    }).filter(t => t.char.length > 0)
                    : Array.from(cleanText).map(c => {
                        const hit = lookup[c] || {};
                        const isPunct = punctRegex.test(c);
                        return {
                            char: c,
                            pinyin: isPunct ? c : (hit.pinyin || ''),
                            jyutping: isPunct ? c : (hit.jyutping || '')
                        };
                    });

                return {
                    index: idx,
                    text: cleanText,
                    pinyin: tokens.map(t => t.pinyin).filter(Boolean).join(' '),
                    jyutping: tokens.map(t => t.jyutping).filter(Boolean).join(' '),
                    tokens
                };
            })
            .filter(Boolean)
            .map((l, idx) => ({ ...l, index: idx }));
    }

    const rawLines = String(rawText || '')
        .replace(/\r\n/g, '\n')
        .split('\n')
        .map(l => l.trim().replace(/[<>]/g, ''))
        .filter(Boolean);

    return rawLines.map((lineText, idx) => {
        const tokens = Array.from(lineText).map(c => {
            const hit = lookup[c] || {};
            const isPunct = punctRegex.test(c);
            return {
                char: c,
                pinyin: isPunct ? c : (hit.pinyin || ''),
                jyutping: isPunct ? c : (hit.jyutping || '')
            };
        });
        return {
            index: idx,
            text: lineText,
            pinyin: tokens.map(t => t.pinyin).filter(Boolean).join(' '),
            jyutping: tokens.map(t => t.jyutping).filter(Boolean).join(' '),
            tokens
        };
    });
}
const COMMUNITY_SENTENCES_FILE = path.join(DATA_DIR, 'community_sentences.json');
let inMemorySentencesStore = null;

function readCommunitySentences() {
    ensureDataFile();
    if (inMemorySentencesStore && inMemorySentencesStore.length > 0) {
        return inMemorySentencesStore;
    }
    try {
        if (fs.existsSync(COMMUNITY_SENTENCES_FILE)) {
            const raw = fs.readFileSync(COMMUNITY_SENTENCES_FILE, 'utf-8');
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                inMemorySentencesStore = parsed;
                return inMemorySentencesStore;
            }
        }
    } catch (e) {
        console.error('Error reading community sentences file:', e);
    }
    inMemorySentencesStore = [];
    return inMemorySentencesStore;
}

function writeCommunitySentences(sentences) {
    ensureDataFile();
    inMemorySentencesStore = sentences;
    try {
        fs.writeFileSync(COMMUNITY_SENTENCES_FILE, JSON.stringify(sentences, null, 2), 'utf-8');
        return true;
    } catch (e) {
        console.error('Error writing community sentences file:', e);
        return true;
    }
}


function readUserProgressMap() {
    ensureDataFile();
    if (!fs.existsSync(USER_PROGRESS_FILE)) {
        fs.writeFileSync(USER_PROGRESS_FILE, JSON.stringify({}, null, 2), 'utf-8');
    }
    try {
        const raw = fs.readFileSync(USER_PROGRESS_FILE, 'utf-8');
        return JSON.parse(raw);
    } catch (e) {
        console.error('Error reading user progress file:', e);
        return {};
    }
}

function writeUserProgressMap(map) {
    ensureDataFile();
    try {
        fs.writeFileSync(USER_PROGRESS_FILE, JSON.stringify(map, null, 2), 'utf-8');
        return true;
    } catch (e) {
        console.error('Error writing user progress file:', e);
        return false;
    }
}

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.svg': 'image/svg+xml'
};

// Process Guards to ensure zero-downtime stability
process.on('uncaughtException', (err) => {
    console.error('Server Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason, promise) => {
    console.error('Server Unhandled Rejection:', reason);
});

const server = http.createServer((req, res) => {
    // Enable CORS & Baseline Security Headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const urlParts = req.url.split('?');
    const pathName = urlParts[0];

    // Health check endpoints for cloud load balancers and Hostinger App Runner
    if (pathName === '/health' || pathName === '/_health' || pathName === '/api/health') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ status: 'ok', uptime: process.uptime(), timestamp: Date.now() }));
        return;
    }

    // ==========================================
    // API ENDPOINT: CANTONESE TTS PROXY (/api/tts)
    // ==========================================
    if (pathName === '/api/tts' && req.method === 'GET') {
        const queryParams = new URLSearchParams(urlParts[1] || '');
        const text = (queryParams.get('text') || '').trim();
        if (!text) {
            res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ error: 'Text query parameter is required' }));
            return;
        }

        const rawTl = (queryParams.get('tl') || queryParams.get('lang') || 'zh-HK').trim().toLowerCase();
        const targetLang = (rawTl === 'zh-cn' || rawTl === 'zh' || rawTl === 'mandarin' || rawTl === 'cmn') ? 'zh-CN' : 'zh-HK';
        const cacheKey = `${targetLang}:${text.slice(0, 200)}`;
        if (ttsAudioCache.has(cacheKey)) {
            const cachedBuffer = ttsAudioCache.get(cacheKey);
            res.writeHead(200, {
                'Content-Type': 'audio/mpeg',
                'Cache-Control': 'public, max-age=604800, immutable',
                'Access-Control-Allow-Origin': '*'
            });
            res.end(cachedBuffer);
            return;
        }

        const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${targetLang}&client=tw-ob&q=${encodeURIComponent(text)}`;
        https.get(ttsUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': '*/*'
            }
        }, (ttsRes) => {
            if (ttsRes.statusCode === 200) {
                const chunks = [];
                ttsRes.on('data', chunk => chunks.push(chunk));
                ttsRes.on('end', () => {
                    const buffer = Buffer.concat(chunks);
                    if (ttsAudioCache.size >= MAX_TTS_CACHE) {
                        const firstKey = ttsAudioCache.keys().next().value;
                        ttsAudioCache.delete(firstKey);
                    }
                    ttsAudioCache.set(cacheKey, buffer);

                    res.writeHead(200, {
                        'Content-Type': 'audio/mpeg',
                        'Cache-Control': 'public, max-age=604800, immutable',
                        'Access-Control-Allow-Origin': '*'
                    });
                    res.end(buffer);
                });
            } else {
                res.writeHead(ttsRes.statusCode || 502, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ error: 'Failed to fetch Cantonese TTS audio from upstream' }));
            }
        }).on('error', (err) => {
            res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ error: 'TTS network error: ' + err.message }));
        });
        return;
    }

    // ==========================================
    // API ENDPOINT: AUTH SYNC USER (/api/auth/sync-user)
    // ==========================================
    if (pathName === '/api/auth/sync-user' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const data = JSON.parse(body || '{}');
                const email = (data.email || '').toLowerCase().trim();
                if (!email) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Email is required' }));
                    return;
                }

                const users = readUsers();
                let user = users.find(u => u.email && u.email.toLowerCase() === email);
                const isRoot = ROOT_ADMIN_EMAILS.some(r => r.toLowerCase() === email);

                if (!user) {
                    user = {
                        id: data.uid || `usr-${Date.now()}`,
                        email: email,
                        displayName: data.displayName || email.split('@')[0],
                        role: isRoot ? 'root' : 'user',
                        status: 'active',
                        createdAt: new Date().toISOString(),
                        lastLoginAt: new Date().toISOString()
                    };
                    users.push(user);
                } else {
                    user.lastLoginAt = new Date().toISOString();
                    if (data.displayName && (!user.displayName || user.displayName === email.split('@')[0])) {
                        user.displayName = data.displayName;
                    }
                    if (isRoot) {
                        user.role = 'root';
                        user.status = 'active';
                    }
                }

                writeUsers(users);

                if (user.status === 'disabled') {
                    res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({
                        success: false,
                        disabled: true,
                        error: 'Your account has been temporarily disabled by an administrator. Please contact support.'
                    }));
                    return;
                }

                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({
                    success: true,
                    user: user,
                    role: user.role,
                    status: user.status
                }));
            } catch (e) {
                res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
            }
        });
        return;
    }

    // ==========================================
    // API ENDPOINTS: ADMIN PORTAL (/api/admin/*)
    // ==========================================
    if (pathName.startsWith('/api/admin/')) {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

        // 1. GET /api/admin/users
        if (pathName === '/api/admin/users' && req.method === 'GET') {
            const queryParams = new URLSearchParams(urlParts[1] || '');
            const adminEmail = queryParams.get('adminEmail');
            if (!isAuthorizedAdmin(adminEmail)) {
                res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                return;
            }

            const users = readUsers();
            const profiles = readProfiles();
            const enrichedUsers = users.map(u => ({
                ...u,
                isRoot: u.role === 'root' || ROOT_ADMIN_EMAILS.some(r => r.toLowerCase() === (u.email || '').toLowerCase()),
                decksCount: profiles.filter(p => p.author && p.author.toLowerCase() === (u.displayName || '').toLowerCase()).length
            }));

            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ success: true, users: enrichedUsers, rootEmails: ROOT_ADMIN_EMAILS }));
            return;
        }

        // 2. POST /api/admin/users/role
        if (pathName === '/api/admin/users/role' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    if (!isAuthorizedAdmin(data.adminEmail)) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                        return;
                    }

                    const users = readUsers();
                    const target = users.find(u => u.id === data.targetUserId || u.email === data.targetUserEmail);

                    if (!target) {
                        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Target user not found' }));
                        return;
                    }

                    if (target.role === 'root' || ROOT_ADMIN_EMAILS.some(r => r.toLowerCase() === (target.email || '').toLowerCase())) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Permission denied: Root Admin role cannot be modified.' }));
                        return;
                    }

                    target.role = data.newRole === 'admin' ? 'admin' : 'user';
                    writeUsers(users);

                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, user: target }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }

        // 3. POST /api/admin/users/status (Enable / Disable)
        if (pathName === '/api/admin/users/status' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    if (!isAuthorizedAdmin(data.adminEmail)) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                        return;
                    }

                    const users = readUsers();
                    const target = users.find(u => u.id === data.targetUserId || u.email === data.targetUserEmail);

                    if (!target) {
                        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Target user not found' }));
                        return;
                    }

                    if (target.role === 'root' || ROOT_ADMIN_EMAILS.some(r => r.toLowerCase() === (target.email || '').toLowerCase())) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Permission denied: Root Admin cannot be disabled.' }));
                        return;
                    }

                    target.status = data.newStatus === 'disabled' ? 'disabled' : 'active';
                    writeUsers(users);

                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, user: target }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }

        // 4. POST /api/admin/users/delete
        if (pathName === '/api/admin/users/delete' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    if (!isAuthorizedAdmin(data.adminEmail)) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                        return;
                    }

                    let users = readUsers();
                    const target = users.find(u => u.id === data.targetUserId || u.email === data.targetUserEmail);

                    if (!target) {
                        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Target user not found' }));
                        return;
                    }

                    if (target.role === 'root' || ROOT_ADMIN_EMAILS.some(r => r.toLowerCase() === (target.email || '').toLowerCase())) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Permission denied: Root Admin cannot be deleted.' }));
                        return;
                    }

                    users = users.filter(u => u.id !== target.id);
                    writeUsers(users);

                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, deletedUserId: target.id }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }

        // 5. POST /api/admin/users/reset-password
        if (pathName === '/api/admin/users/reset-password' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    if (!isAuthorizedAdmin(data.adminEmail)) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                        return;
                    }

                    const users = readUsers();
                    const target = users.find(u => u.id === data.targetUserId || u.email === data.targetUserEmail);

                    if (!target) {
                        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Target user not found' }));
                        return;
                    }

                    target.tempPasswordSetAt = new Date().toISOString();
                    target.passwordResetRequested = true;
                    writeUsers(users);

                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({
                        success: true,
                        message: `Password reset request registered for ${target.email}. Temporary password instructions sent.`,
                        user: target
                    }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }

        // 6. POST /api/admin/decks/feature (Toggle Featured Deck)
        if (pathName === '/api/admin/decks/feature' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    if (!isAuthorizedAdmin(data.adminEmail)) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                        return;
                    }

                    const profiles = readProfiles();
                    const profile = profiles.find(p => p.id === data.profileId);

                    if (!profile) {
                        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Profile not found' }));
                        return;
                    }

                    profile.featured = data.featured !== undefined ? !!data.featured : !profile.featured;
                    writeProfiles(profiles);

                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, profileId: profile.id, featured: profile.featured }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }

        // 7. POST /api/admin/decks/delete
        if (pathName === '/api/admin/decks/delete' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    if (!isAuthorizedAdmin(data.adminEmail)) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                        return;
                    }

                    let profiles = readProfiles();
                    profiles = profiles.filter(p => p.id !== data.profileId);
                    writeProfiles(profiles);

                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, profileId: data.profileId }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }

        // 8. POST /api/admin/reset-profiles
        if (pathName === '/api/admin/reset-profiles' && req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    if (!isAuthorizedAdmin(data.adminEmail)) {
                        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Unauthorized: Admin access required' }));
                        return;
                    }

                    writeProfiles(DEFAULT_PROFILES);
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, profiles: DEFAULT_PROFILES }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }
    }

    // ==========================================
    // API ENDPOINT: USER PROGRESS (/api/user/progress)
    // ==========================================
    if (pathName === '/api/user/progress') {
        if (req.method === 'GET') {
            const queryParams = new URLSearchParams(urlParts[1] || '');
            const userId = queryParams.get('userId') || 'anonymous';
            const progressMap = readUserProgressMap();
            const userProgress = progressMap[userId] || { masteredItemIds: [], favoriteItemIds: [], likedProfileIds: [] };
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(userProgress));
            return;
        } else if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body);
                    const userId = data.userId || 'anonymous';
                    const progressMap = readUserProgressMap();
                    progressMap[userId] = {
                        masteredItemIds: data.masteredItemIds || [],
                        favoriteItemIds: data.favoriteItemIds || [],
                        likedProfileIds: data.likedProfileIds || []
                    };
                    writeUserProgressMap(progressMap);
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, progress: progressMap[userId] }));
                } catch (err) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                }
            });
            return;
        }
    }

    // ==========================================
    // API ENDPOINT: LIKE COMMUNITY DECK
    // ==========================================
    if (pathName === '/api/profiles/like' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                const currentProfiles = readProfiles();
                const profile = currentProfiles.find(p => p.id === data.profileId);
                if (profile) {
                    profile.likes = (profile.likes || 0) + 1;
                    writeProfiles(currentProfiles);
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, likes: profile.likes, profileId: profile.id }));
                } else {
                    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Profile not found' }));
                }
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
            }
        });
        return;
    }

    // ==========================================
    // API ENDPOINT: LIKE CANTONESE SCENARIO
    // ==========================================
    if (pathName === '/api/scenarios/like' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                if (!data || !data.scenarioId) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'scenarioId is required' }));
                    return;
                }
                const currentScenarios = readScenarios();
                const scenario = currentScenarios.find(s => s.id === data.scenarioId);
                if (scenario) {
                    scenario.likes = (scenario.likes || 0) + 1;
                    writeScenarios(currentScenarios);
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, likes: scenario.likes, scenarioId: scenario.id }));
                } else {
                    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Scenario not found' }));
                }
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
            }
        });
        return;
    }



    // ==========================================
    // API ENDPOINT: LIKE READING CHAPTER (/api/reading/chapters/like)
    // ==========================================
    if (pathName === '/api/reading/chapters/like' && req.method === 'POST') {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const data = JSON.parse(body || '{}');
                if (!data || !data.chapterId) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'chapterId is required' }));
                    return;
                }
                const chapters = readReadingChapters();
                const target = chapters.find(c => c.id === data.chapterId);
                if (!target) {
                    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Chapter not found' }));
                    return;
                }
                target.likes = (typeof target.likes === 'number' ? target.likes : 0) + 1;
                writeReadingChapters(chapters);
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: true, chapterId: target.id, likes: target.likes }));
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: false, error: 'Invalid JSON payload' }));
            }
        });
        return;
    }

    // ==========================================
    // API ENDPOINT: READING CHAPTERS (/api/reading/chapters)
    // ==========================================
    if (pathName === '/api/reading/chapters' || pathName.startsWith('/api/reading/chapters/')) {
        res.setHeader('Cache-Control', 'no-cache, must-revalidate, max-age=0');
        if (req.method === 'GET') {
            const chapters = readReadingChapters();
            const segments = pathName.split('/');
            if (segments.length > 4 && segments[4]) {
                const targetId = segments[4];
                const chapter = chapters.find(c => c.id === targetId || String(c.chapterNumber) === targetId);
                if (chapter) {
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify(chapter));
                } else {
                    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ error: 'Chapter not found' }));
                }
                return;
            }

            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(chapters));
            return;
        }

        if (req.method === 'POST' && pathName === '/api/reading/chapters') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body || '{}');
                    const title = String(data.title || '').trim().replace(/[<>]/g, '');
                    const rawContent = String(data.content || data.fullText || '').trim().replace(/[<>]/g, '');

                    if (!title || title.length > 80) {
                        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Chapter title is required (1-80 characters).' }));
                        return;
                    }

                    if ((!rawContent || rawContent.length < 4 || rawContent.length > 3000) && (!Array.isArray(data.lines) || data.lines.length === 0)) {
                        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Chapter content must be between 4 and 3000 characters.' }));
                        return;
                    }

                    const lines = tokenizeReadingText(rawContent, data.lines);
                    if (lines.length === 0) {
                        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Chapter content must contain at least one valid sentence.' }));
                        return;
                    }

                    const chapters = readReadingChapters();
                    const parsedNum = parseInt(data.chapterNumber, 10);
                    const maxNum = chapters.reduce((acc, c) => Math.max(acc, Number(c.chapterNumber) || 0), 0);
                    const chapterNumber = (!isNaN(parsedNum) && parsedNum > 0 && parsedNum <= 999) ? parsedNum : (maxNum + 1);

                    const cleanAuthor = String(data.author || 'Community Contributor').trim().substring(0, 50).replace(/[<>]/g, '');
                    const cleanCategory = String(data.category || '小學一年級 (Grade 1)').trim().substring(0, 60).replace(/[<>]/g, '');

                    const newChapter = {
                        id: `ch-community-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        chapterNumber,
                        title,
                        author: cleanAuthor || 'Community Contributor',
                        category: cleanCategory,
                        isCommunity: true,
                        likes: 1,
                        createdAt: new Date().toISOString(),
                        fullText: lines.map(l => l.text).join('\n'),
                        lines
                    };

                    chapters.push(newChapter);
                    chapters.sort((a, b) => (Number(a.chapterNumber) || 999) - (Number(b.chapterNumber) || 999));
                    writeReadingChapters(chapters);

                    res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, chapter: newChapter, chapters }));
                } catch (err) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload' }));
                }
            });
            return;
        }

        res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
        return;
    }

    // ==========================================
    // API ENDPOINT: COMMUNITY EXAMPLE SENTENCES
    // ==========================================
    if (pathName === '/api/community/sentences') {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        if (req.method === 'GET') {
            const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
            const queryWordId = parsedUrl.searchParams.get('wordId');
            const queryWord = parsedUrl.searchParams.get('word');

            let sentences = readCommunitySentences();

            if (queryWordId || queryWord) {
                const targetWord = (queryWord || '').trim().toLowerCase();
                const targetId = (queryWordId || '').trim();
                sentences = sentences.filter(s => {
                    const matchId = targetId && s.wordId === targetId;
                    const matchWord = targetWord && s.word && s.word.toLowerCase() === targetWord;
                    return matchId || matchWord;
                });
            }

            // Sort by likes descending
            sentences.sort((a, b) => (b.likes || 0) - (a.likes || 0));

            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(sentences));
            return;
        }

        if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    const data = JSON.parse(body);
                    if (!data || typeof data !== 'object') {
                        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
                        return;
                    }

                    const sentence = (data.sentence || '').trim();
                    const word = (data.word || '').trim();
                    const wordId = (data.wordId || '').trim() || null;

                    if (!sentence || sentence.length < 2 || sentence.length > 300) {
                        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Sentence must be between 2 and 300 characters.' }));
                        return;
                    }

                    if (!word && !wordId) {
                        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Target word or wordId is required.' }));
                        return;
                    }

                    const cleanAuthor = (data.author || 'Anonymous Contributor').trim().substring(0, 50).replace(/[<>]/g, '');
                    const cleanMeaningZh = (data.meaning_zh || '').trim().substring(0, 300).replace(/[<>]/g, '');
                    const cleanMeaningEn = (data.meaning_en || '').trim().substring(0, 300).replace(/[<>]/g, '');
                    const cleanNote = (data.cultural_note || '').trim().substring(0, 500).replace(/[<>]/g, '');
                    const cleanJyutping = (data.jyutping || '').trim().substring(0, 300).replace(/[<>]/g, '');

                    const newSentence = {
                        id: `cs-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
                        wordId: wordId,
                        word: word,
                        sentence: sentence.replace(/[<>]/g, ''),
                        jyutping: cleanJyutping,
                        meaning_zh: cleanMeaningZh,
                        meaning_en: cleanMeaningEn,
                        cultural_note: cleanNote,
                        author: cleanAuthor,
                        author_id: data.author_id || null,
                        likes: 1,
                        createdAt: new Date().toISOString()
                    };

                    const allSentences = readCommunitySentences();
                    allSentences.unshift(newSentence);
                    writeCommunitySentences(allSentences);

                    res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, sentence: newSentence }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Malformed JSON payload' }));
                }
            });
            return;
        }

        res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Method not allowed' }));
        return;
    }

    // ==========================================
    // API ENDPOINT: LIKE COMMUNITY SENTENCE
    // ==========================================
    if (pathName === '/api/community/sentences/like' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                if (!data || !data.sentenceId) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'sentenceId is required' }));
                    return;
                }
                const allSentences = readCommunitySentences();
                const target = allSentences.find(s => s.id === data.sentenceId);
                if (target) {
                    target.likes = (target.likes || 0) + 1;
                    writeCommunitySentences(allSentences);
                    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: true, sentenceId: target.id, likes: target.likes }));
                } else {
                    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Community sentence not found' }));
                }
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
            }
        });
        return;
    }

    // ==========================================
    // API ENDPOINTS FOR SHARED PUBLIC PROFILES
    // ==========================================
    if (pathName === '/api/profiles') {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        if (req.method === 'GET') {
            const profiles = readProfiles();
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(profiles));
            return;
        } else if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    let data = JSON.parse(body);
                    if (data && data.data && typeof data.data === 'string') {
                        try {
                            const decoded = Buffer.from(data.data, 'base64').toString('utf-8');
                            data = JSON.parse(decoded);
                        } catch (b64Err) {
                            console.warn('Failed to parse base64 payload:', b64Err);
                        }
                    }
                    let currentProfiles = readProfiles();

                    if (Array.isArray(data)) {
                        currentProfiles = data;
                    } else if (data.action === 'create' && data.profile) {
                        if (!data.profile.author) data.profile.author = 'Community Learner';
                        if (!data.profile.likes) data.profile.likes = 1;
                        if (!data.profile.difficulty) data.profile.difficulty = 'Beginner';
                        const existingIdx = currentProfiles.findIndex(p => p.id === data.profile.id);
                        if (existingIdx !== -1) {
                            currentProfiles[existingIdx] = data.profile;
                        } else {
                            currentProfiles.unshift(data.profile);
                        }
                    } else if (data.action === 'update' && data.profile) {
                        const idx = currentProfiles.findIndex(p => p.id === data.profile.id);
                        if (idx !== -1) currentProfiles[idx] = data.profile;
                        else currentProfiles.unshift(data.profile);
                    } else if (data.action === 'delete' && data.profileId) {
                        currentProfiles = currentProfiles.filter(p => p.id !== data.profileId);
                    } else if (data.action === 'reset') {
                        currentProfiles = DEFAULT_PROFILES;
                    } else if (data.name && data.items) {
                        if (!data.author) data.author = 'Community Learner';
                        if (!data.likes) data.likes = 1;
                        if (!data.difficulty) data.difficulty = 'Beginner';
                        const existingIdx = currentProfiles.findIndex(p => p.id === data.id);
                        if (existingIdx !== -1) {
                            currentProfiles[existingIdx] = data;
                        } else {
                            currentProfiles.unshift(data);
                        }
                    }

                    const saved = writeProfiles(currentProfiles);
                    if (saved) {
                        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: true, profiles: currentProfiles }));
                    } else {
                        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: false, error: 'Failed to write profiles to disk' }));
                    }
                } catch (err) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid JSON body' }));
                }
            });
            return;
        }
    }

    // ==========================================
    // API ENDPOINTS FOR REAL-WORLD SCENARIOS (/api/scenarios)
    // ==========================================
    if (pathName === '/api/scenarios') {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        if (req.method === 'GET') {
            const scenarios = readScenarios();
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(scenarios));
            return;
        } else if (req.method === 'POST') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                try {
                    let data = JSON.parse(body);
                    if (data && data.data && typeof data.data === 'string') {
                        try {
                            const decoded = Buffer.from(data.data, 'base64').toString('utf-8');
                            data = JSON.parse(decoded);
                        } catch (b64Err) {
                            console.warn('Failed to parse base64 scenario payload:', b64Err);
                        }
                    }

                    let currentScenarios = readScenarios();

                    if (Array.isArray(data)) {
                        currentScenarios = data;
                    } else if (data.action === 'create' || (data.scenario && !data.action)) {
                        const sc = data.scenario || data;
                        if (!sc.title || !sc.title.trim()) {
                            res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                            res.end(JSON.stringify({ success: false, error: 'Scenario title is required' }));
                            return;
                        }
                        if (!sc.dialogue || !Array.isArray(sc.dialogue) || sc.dialogue.length < 2) {
                            res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                            res.end(JSON.stringify({ success: false, error: 'Scenario dialogue must contain at least 2 lines' }));
                            return;
                        }

                        const newScenario = {
                            id: sc.id || `sc-user-${Date.now()}`,
                            title: sc.title.trim(),
                            titleEn: sc.titleEn ? sc.titleEn.trim() : (sc.description || sc.title.trim()),
                            category: sc.category || 'Daily',
                            difficulty: sc.difficulty || 'Beginner',
                            emoji: sc.emoji || '💬',
                            description: sc.description ? sc.description.trim() : 'User contributed Cantonese scenario dialogue.',
                            author: sc.author || (data.author || 'Community Learner'),
                            createdAt: sc.createdAt || new Date().toISOString(),
                            speakers: sc.speakers || {
                                A: { name: 'Speaker A 第一者', avatar: '👤' },
                                B: { name: 'Speaker B 第二者', avatar: '👥' }
                            },
                            keywords: Array.isArray(sc.keywords) ? sc.keywords : [],
                            dialogue: sc.dialogue.map(d => ({
                                speaker: d.speaker === 'B' ? 'B' : 'A',
                                text: (d.text || '').trim(),
                                jyutping: (d.jyutping || '').trim(),
                                translation: (d.translation || '').trim()
                            }))
                        };

                        const existingIdx = currentScenarios.findIndex(s => s.id === newScenario.id);
                        if (existingIdx !== -1) {
                            currentScenarios[existingIdx] = newScenario;
                        } else {
                            currentScenarios.unshift(newScenario);
                        }

                        writeScenarios(currentScenarios);
                        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: true, scenario: newScenario, scenarios: currentScenarios }));
                        return;
                    } else if (data.action === 'import') {
                        const toImport = Array.isArray(data.scenarios) ? data.scenarios : (data.scenario ? [data.scenario] : []);
                        let addedCount = 0;
                        toImport.forEach(rawSc => {
                            if (rawSc && rawSc.title && Array.isArray(rawSc.dialogue) && rawSc.dialogue.length >= 2) {
                                const scId = rawSc.id || `sc-user-${Date.now()}-${Math.floor(Math.random()*1000)}`;
                                const formatted = {
                                    id: scId,
                                    title: rawSc.title.trim(),
                                    titleEn: rawSc.titleEn ? rawSc.titleEn.trim() : (rawSc.description || rawSc.title.trim()),
                                    category: rawSc.category || 'Daily',
                                    difficulty: rawSc.difficulty || 'Beginner',
                                    emoji: rawSc.emoji || '💬',
                                    description: rawSc.description ? rawSc.description.trim() : 'Imported Cantonese scenario.',
                                    author: rawSc.author || 'Community Learner',
                                    createdAt: rawSc.createdAt || new Date().toISOString(),
                                    speakers: rawSc.speakers || {
                                        A: { name: 'Speaker A 第一者', avatar: '👤' },
                                        B: { name: 'Speaker B 第二者', avatar: '👥' }
                                    },
                                    keywords: Array.isArray(rawSc.keywords) ? rawSc.keywords : [],
                                    dialogue: rawSc.dialogue.map(d => ({
                                        speaker: d.speaker === 'B' ? 'B' : 'A',
                                        text: (d.text || '').trim(),
                                        jyutping: (d.jyutping || '').trim(),
                                        translation: (d.translation || '').trim()
                                    }))
                                };
                                const idx = currentScenarios.findIndex(s => s.id === scId);
                                if (idx !== -1) currentScenarios[idx] = formatted;
                                else currentScenarios.unshift(formatted);
                                addedCount++;
                            }
                        });
                        writeScenarios(currentScenarios);
                        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: true, importedCount: addedCount, scenarios: currentScenarios }));
                        return;
                    } else if (data.action === 'delete') {
                        const targetId = data.scenarioId;
                        const defaultIds = [
                            'sc-cha-chaan-teng', 'sc-taxi-cross-tunnel', 'sc-mong-kok-shopping',
                            'sc-doctor-clinic', 'sc-dim-sum-teahouse', 'sc-mtr-directions',
                            'sc-bubble-tea', 'sc-job-interview', 'sc-rent-apartment', 'sc-hk-bakery'
                        ];
                        if (defaultIds.includes(targetId)) {
                            res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
                            res.end(JSON.stringify({ success: false, error: 'Cannot delete default system scenarios' }));
                            return;
                        }
                        currentScenarios = currentScenarios.filter(s => s.id !== targetId);
                        writeScenarios(currentScenarios);
                        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                        res.end(JSON.stringify({ success: true, scenarios: currentScenarios }));
                        return;
                    }

                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid action or scenario payload' }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, error: 'Invalid JSON: ' + e.message }));
                }
            });
            return;
        }
    }

    // Static File Serving
    let filePath = pathName === '/' ? '/index.html' : pathName;
    const safePath = path.normalize(filePath).replace(/^(\.\.[\/\\])+/, '');
    const fullPath = path.join(__dirname, safePath);

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'text/plain';

    fs.readFile(fullPath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                fs.readFile(path.join(__dirname, 'index.html'), (indexErr, indexContent) => {
                    if (indexErr) {
                        res.writeHead(500);
                        res.end('Server Error');
                    } else {
                        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                        res.end(indexContent);
                    }
                });
            } else {
                res.writeHead(500);
                res.end(`Server Error: ${err.code}`);
            }
        } else {
            const headers = { 'Content-Type': contentType };
            if (pathName === '/sw.js') {
                headers['Service-Worker-Allowed'] = '/';
                headers['Cache-Control'] = 'no-cache, no-store, must-revalidate';
            } else if (pathName === '/manifest.json') {
                headers['Content-Type'] = 'application/manifest+json; charset=utf-8';
                headers['Cache-Control'] = 'public, max-age=86400';
            } else if (ext === '.js' || ext === '.html' || ext === '.css') {
                headers['Cache-Control'] = 'no-cache, must-revalidate, max-age=0';
                headers['Pragma'] = 'no-cache';
            }
            res.writeHead(200, headers);
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.log(`Port ${PORT} is already in use, server is active.`);
    } else {
        console.error('Server error:', err);
    }
});

module.exports = {
    server,
    ensureDataFile,
    readProfiles,
    writeProfiles,
    DEFAULT_PROFILES,
    ensureUsersFile,
    readUsers,
    writeUsers,
    readScenarios,
    writeScenarios,
    ROOT_ADMIN_EMAILS,
    isAuthorizedAdmin,
    COMMUNITY_SENTENCES_FILE,
    readCommunitySentences,
    writeCommunitySentences,
    READING_CHAPTERS_FILE,
    readReadingChapters,
    writeReadingChapters,
    tokenizeReadingText
};

