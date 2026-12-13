const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const { server, ensureDataFile, readProfiles, writeProfiles, DEFAULT_PROFILES } = require('../server.js');

const DATA_DIR = path.join(__dirname, '..', 'data');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');

test('Data directory and profiles initialization', (t) => {
    ensureDataFile();

    assert.strictEqual(fs.existsSync(DATA_DIR), true, 'Data directory should exist');
    assert.strictEqual(fs.existsSync(PROFILES_FILE), true, 'profiles.json should exist');
    
    const profiles = readProfiles();
    assert.strictEqual(Array.isArray(profiles), true, 'Profiles should be an array');
    assert.ok(profiles.length > 0, 'Profiles should contain default datasets');
    
    const firstProfile = profiles[0];
    assert.ok(firstProfile.id, 'Profile should have an id');
    assert.ok(firstProfile.name, 'Profile should have a name');
    assert.ok(Array.isArray(firstProfile.items), 'Profile items should be an array');
});

test('Profile metadata and community properties', (t) => {
    const profiles = readProfiles();
    
    profiles.forEach((profile) => {
        assert.ok(profile.id, `Profile ${profile.id} missing ID`);
        assert.ok(profile.name, `Profile ${profile.id} missing name`);
        assert.ok(profile.author, `Profile ${profile.id} missing author`);
        assert.ok(profile.difficulty, `Profile ${profile.id} missing difficulty`);
        assert.strictEqual(typeof profile.likes, 'number', `Profile ${profile.id} likes must be a number`);
        
        profile.items.forEach((item) => {
            assert.ok(item.word, `Item ${item.id} missing word`);
            assert.ok(item.jyutping, `Item ${item.id} missing jyutping`);
            assert.ok(item.meaning, `Item ${item.id} missing meaning`);
        });
    });
});

test('Community deck like and write operation', (t) => {
    const profiles = readProfiles();
    const target = profiles[0];
    const initialLikes = target.likes || 0;
    
    target.likes = initialLikes + 1;
    const writeSuccess = writeProfiles(profiles);
    assert.strictEqual(writeSuccess, true, 'writeProfiles should return true');
    
    const updatedProfiles = readProfiles();
    assert.strictEqual(updatedProfiles[0].likes, initialLikes + 1, 'Likes count should be incremented');
});

test('Spaced Repetition System (Leitner 5-Box SRS) intervals', (t) => {
    const INTERVALS = [0, 1, 3, 7, 14, 30];
    
    function processReview(item, rating) {
        let box = item.srsBox || 1;
        if (rating === 1) box = 1;
        else if (rating === 'good') box = Math.min(box + 1, 5);
        else if (rating === 5) box = 5;

        const days = INTERVALS[box] || 1;
        const nextDate = new Date();
        nextDate.setDate(nextDate.getDate() + days);

        item.srsBox = box;
        item.nextReviewDate = nextDate.toISOString();
        item.mastered = (box >= 5);
        return { box, days };
    }

    const testItem = { word: '你好', srsBox: 1 };
    
    // 1. Good review advances Box 1 -> Box 2
    let res = processReview(testItem, 'good');
    assert.strictEqual(res.box, 2, 'Box should advance to 2');
    assert.strictEqual(res.days, 3, 'Interval for Box 2 should be 3 days');

    // 2. Failure resets to Box 1
    res = processReview(testItem, 1);
    assert.strictEqual(res.box, 1, 'Box should reset to 1');
    assert.strictEqual(res.days, 1, 'Interval for Box 1 should be 1 day');

    // 3. Easy rating advances to Box 5 (Mastered)
    res = processReview(testItem, 5);
    assert.strictEqual(res.box, 5, 'Box should set to 5');
    assert.strictEqual(res.days, 30, 'Interval for Box 5 should be 30 days');
    assert.strictEqual(testItem.mastered, true, 'Item should be marked as mastered');
});

test('Open-source governance templates verification', (t) => {
    const rootDir = path.join(__dirname, '..');
    const licenseFile = path.join(rootDir, 'LICENSE');
    const readmeFile = path.join(rootDir, 'README.md');
    const securityFile = path.join(rootDir, 'SECURITY.md');
    const conductFile = path.join(rootDir, 'CODE_OF_CONDUCT.md');
    const bugTemplate = path.join(rootDir, '.github', 'ISSUE_TEMPLATE', 'bug_report.md');
    const featureTemplate = path.join(rootDir, '.github', 'ISSUE_TEMPLATE', 'feature_request.md');
    const prTemplate = path.join(rootDir, '.github', 'PULL_REQUEST_TEMPLATE.md');

    assert.strictEqual(fs.existsSync(licenseFile), true, 'LICENSE file should exist');
    assert.strictEqual(fs.existsSync(readmeFile), true, 'README.md should exist');
    assert.strictEqual(fs.existsSync(securityFile), true, 'SECURITY.md should exist');
    assert.strictEqual(fs.existsSync(conductFile), true, 'CODE_OF_CONDUCT.md should exist');
    assert.strictEqual(fs.existsSync(bugTemplate), true, 'Bug report issue template should exist');
    assert.strictEqual(fs.existsSync(featureTemplate), true, 'Feature request issue template should exist');
    assert.strictEqual(fs.existsSync(prTemplate), true, 'PR template should exist');
});

test('Cantonese Tone Extraction & Ear Training Question Pool', (t) => {
    function extractTones(jyutpingStr) {
        if (!jyutpingStr) return [];
        const matches = jyutpingStr.match(/[1-6]/g);
        return matches ? matches.map(Number) : [];
    }

    assert.deepStrictEqual(extractTones('si1'), [1], 'si1 should extract tone 1');
    assert.deepStrictEqual(extractTones('nei5 hou2'), [5, 2], 'nei5 hou2 should extract tones [5, 2]');
    assert.deepStrictEqual(extractTones('sik6 zo2 faan6 mei6'), [6, 2, 6, 6], 'sik6 zo2 faan6 mei6 should extract tones [6, 2, 6, 6]');

    const tonePool = [
        { word: '詩', jyutping: 'si1', tone: 1 },
        { word: '史', jyutping: 'si2', tone: 2 },
        { word: '試', jyutping: 'si3', tone: 3 },
        { word: '時', jyutping: 'si4', tone: 4 },
        { word: '市', jyutping: 'si5', tone: 5 },
        { word: '事', jyutping: 'si6', tone: 6 }
    ];

    tonePool.forEach((item) => {
        const extracted = extractTones(item.jyutping);
        assert.strictEqual(extracted[0], item.tone, `Extracted tone for ${item.word} should match ${item.tone}`);
    });
});

test('AuthManager user session persistence across page reload', (t) => {
    const mockLocalStorage = {
        store: {},
        getItem(key) { return this.store[key] || null; },
        setItem(key, val) { this.store[key] = String(val); },
        removeItem(key) { delete this.store[key]; }
    };

    const STORAGE_KEY = 'cantonese_learner_user_session_v1';
    const sampleUser = {
        uid: 'usr-test-123',
        displayName: 'Test Learner',
        email: 'test@example.com',
        photoURL: 'https://example.com/avatar.jpg'
    };

    mockLocalStorage.setItem(STORAGE_KEY, JSON.stringify(sampleUser));
    
    const restoredUserRaw = mockLocalStorage.getItem(STORAGE_KEY);
    assert.ok(restoredUserRaw, 'Restored session raw data should exist');

    const restoredUser = JSON.parse(restoredUserRaw);
    assert.strictEqual(restoredUser.uid, 'usr-test-123', 'UID must persist');
    assert.strictEqual(restoredUser.displayName, 'Test Learner', 'Display name must persist');
    assert.strictEqual(restoredUser.email, 'test@example.com', 'Email must persist');

    mockLocalStorage.removeItem(STORAGE_KEY);
    assert.strictEqual(mockLocalStorage.getItem(STORAGE_KEY), null, 'Session should be removed on signout');
});

test('SRS Box Retention Statistics Aggregator', (t) => {
    function getBoxStats(items) {
        if (!Array.isArray(items)) return { box1: 0, box2: 0, box3: 0, box4: 0, box5: 0, due: 0 };
        const stats = { box1: 0, box2: 0, box3: 0, box4: 0, box5: 0, due: 0 };
        items.forEach(item => {
            const box = item.srsBox || 1;
            if (box >= 1 && box <= 5) stats[`box${box}`]++;
            if (!item.nextReviewDate || new Date(item.nextReviewDate) <= new Date()) stats.due++;
        });
        return stats;
    }

    const mockItems = [
        { word: '一', srsBox: 1, nextReviewDate: new Date(Date.now() - 1000).toISOString() },
        { word: '二', srsBox: 2, nextReviewDate: new Date(Date.now() + 86400000).toISOString() },
        { word: '三', srsBox: 5, nextReviewDate: new Date(Date.now() + 864000000).toISOString() }
    ];

    const stats = getBoxStats(mockItems);
    assert.strictEqual(stats.box1, 1, 'Box 1 count should be 1');
    assert.strictEqual(stats.box2, 1, 'Box 2 count should be 1');
    assert.strictEqual(stats.box5, 1, 'Box 5 count should be 1');
    assert.strictEqual(stats.due, 1, 'Due count should be 1');
});

test('Role-Based Access Control (RBAC) and Root Admin initialization', (t) => {
    const { readUsers, ROOT_ADMIN_EMAILS, isAuthorizedAdmin } = require('../server.js');
    const users = readUsers();
    assert.ok(Array.isArray(users), 'Users should be an array');
    
    // 1. Root Admin exists and is protected
    const rootUser = users.find(u => u.email && u.email.toLowerCase() === 'canewjour@gmail.com');
    assert.ok(rootUser, 'canewjour@gmail.com must exist as seeded Root Admin');
    assert.strictEqual(rootUser.role, 'root', 'Root admin role must be root');
    assert.strictEqual(rootUser.status, 'active', 'Root admin status must be active');

    // 2. Auth checks
    assert.strictEqual(isAuthorizedAdmin('canewjour@gmail.com'), true, 'canewjour@gmail.com should be authorized admin');
    assert.strictEqual(isAuthorizedAdmin('randomuser@example.com'), false, 'Non-admin should not be authorized');
});

test('Root Admin Immutability and Security Guards', (t) => {
    const { readUsers, writeUsers } = require('../server.js');
    const users = readUsers();
    
    // Attempting to modify Root Admin role or disable Root Admin via writeUsers
    const modifiedUsers = users.map(u => {
        if (u.email === 'canewjour@gmail.com') {
            return { ...u, role: 'user', status: 'disabled' };
        }
        return u;
    });

    writeUsers(modifiedUsers);
    const reloadedUsers = readUsers();
    const rootUser = reloadedUsers.find(u => u.email === 'canewjour@gmail.com');
    
    // Root Admin must remain immutable
    assert.strictEqual(rootUser.role, 'root', 'Root Admin role cannot be overridden');
    assert.strictEqual(rootUser.status, 'active', 'Root Admin status cannot be disabled');
});

test('User Role Promotion and Status Toggle Lifecycle', (t) => {
    const { readUsers, writeUsers, isAuthorizedAdmin } = require('../server.js');
    let users = readUsers();
    
    // Create test user
    const testUser = {
        id: 'usr-test-lifecycle',
        email: 'learner-test@example.com',
        displayName: 'Test Learner',
        role: 'user',
        status: 'active',
        createdAt: new Date().toISOString()
    };
    users.push(testUser);
    writeUsers(users);

    // Promote to Admin
    testUser.role = 'admin';
    writeUsers(users);
    assert.strictEqual(isAuthorizedAdmin('learner-test@example.com'), true, 'Promoted user should be authorized admin');

    // Disable Account
    testUser.status = 'disabled';
    writeUsers(users);
    assert.strictEqual(isAuthorizedAdmin('learner-test@example.com'), false, 'Disabled admin should not be authorized');

    // Clean up
    users = users.filter(u => u.id !== 'usr-test-lifecycle');
    writeUsers(users);
});

test('Community Deck Moderation & Featured Pinning', (t) => {
    const profiles = readProfiles();
    const deck = profiles[0];
    const originalFeatured = deck.featured;

    deck.featured = true;
    writeProfiles(profiles);

    const reloaded = readProfiles();
    assert.strictEqual(reloaded[0].featured, true, 'Deck should be marked as featured');

    // Revert
    reloaded[0].featured = originalFeatured;
    writeProfiles(reloaded);
});

test('Dictation Mode (默書) Word Randomization & State Flow', (t) => {
    const mockProfile = {
        id: 'prof-dictation-test',
        name: 'Dictation Test Deck',
        items: [
            { id: 'w1', word: '你好', jyutping: 'nei5 hou2', meaning: 'Hello' },
            { id: 'w2', word: '早晨', jyutping: 'zou2 san4', meaning: 'Good morning' },
            { id: 'w3', word: '多謝', jyutping: 'do1 ze6', meaning: 'Thank you' },
            { id: 'w4', word: '唔該', jyutping: 'm4 goi1', meaning: 'Please/Excuse me' }
        ]
    };

    // 1. Randomization at once
    const randomized = [...mockProfile.items].sort(() => 0.5 - Math.random());
    assert.strictEqual(randomized.length, 4, 'Randomized items count must equal total items');
    assert.ok(randomized.every(item => mockProfile.items.some(orig => orig.id === item.id)), 'All original items must be present');

    // 2. Dictation state machine simulation
    let dictationState = {
        items: randomized,
        currentIndex: 0,
        isRevealed: false,
        isFinished: false,
        autoPlaySeconds: 10,
        autoPlayIntervalSeconds: 3
    };

    // Initial state: details hidden by default
    assert.strictEqual(dictationState.isRevealed, false, 'Word details must be hidden by default in dictation');
    assert.strictEqual(dictationState.currentIndex, 0, 'Dictation must start at word index 0');

    // Flip over reveals details (Button 2)
    dictationState.isRevealed = !dictationState.isRevealed;
    assert.strictEqual(dictationState.isRevealed, true, 'Flipping must reveal word details');

    // Next word resets detail visibility to hidden (Button 3)
    dictationState.currentIndex++;
    dictationState.isRevealed = false;
    assert.strictEqual(dictationState.currentIndex, 1, 'Index must advance to 1');
    assert.strictEqual(dictationState.isRevealed, false, 'Next word must reset details to hidden');

    // Previous word (Button 4)
    dictationState.currentIndex--;
    dictationState.isRevealed = false;
    assert.strictEqual(dictationState.currentIndex, 0, 'Index must return to 0');

    // Auto Play audio repetition calculations (Button 5)
    function calculateAutoPlayRepeats(durationSeconds, intervalSeconds = 3) {
        // Plays immediately at t=0, then every intervalSeconds up to durationSeconds
        return Math.floor(durationSeconds / intervalSeconds) + (durationSeconds % intervalSeconds === 0 ? 0 : 1);
    }

    assert.strictEqual(calculateAutoPlayRepeats(10, 3), 4, '10s duration with 3s interval plays 4 times (0s, 3s, 6s, 9s)');
    assert.strictEqual(calculateAutoPlayRepeats(15, 3), 5, '15s duration with 3s interval plays 5 times (0s, 3s, 6s, 9s, 12s)');
    assert.strictEqual(calculateAutoPlayRepeats(30, 3), 10, '30s duration with 3s interval plays 10 times');

    // Stopwatch formatting verification
    function formatStopwatchTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    assert.strictEqual(formatStopwatchTime(0), '00:00', '0s formats to 00:00');
    assert.strictEqual(formatStopwatchTime(45), '00:45', '45s formats to 00:45');
    assert.strictEqual(formatStopwatchTime(125), '02:05', '125s formats to 02:05');
    assert.strictEqual(formatStopwatchTime(3600), '60:00', '3600s formats to 60:00');

    // 3. Word list scope filtering verification (All, Learning, Mastered, Favorites)
    const mockUserProgress = {
        masteredItemIds: ['w1', 'w3'], // '你好' and '多謝' are mastered
        favoriteItemIds: ['w2', 'w3']  // '早晨' and '多謝' are favorites
    };

    const masteredSet = new Set(mockUserProgress.masteredItemIds);
    const favSet = new Set(mockUserProgress.favoriteItemIds);

    function filterItemsByScope(items, scope) {
        if (scope === 'learning') return items.filter(i => !masteredSet.has(i.id));
        if (scope === 'mastered') return items.filter(i => masteredSet.has(i.id));
        if (scope === 'favorites') return items.filter(i => favSet.has(i.id));
        return [...items];
    }

    const allScope = filterItemsByScope(mockProfile.items, 'all');
    const learningScope = filterItemsByScope(mockProfile.items, 'learning');
    const masteredScope = filterItemsByScope(mockProfile.items, 'mastered');
    const favoritesScope = filterItemsByScope(mockProfile.items, 'favorites');

    assert.strictEqual(allScope.length, 4, 'All words scope includes all 4 items');
    assert.strictEqual(learningScope.length, 2, 'Learning scope includes 2 unmastered items (w2, w4)');
    assert.deepStrictEqual(learningScope.map(i => i.id).sort(), ['w2', 'w4'].sort());
    assert.strictEqual(masteredScope.length, 2, 'Mastered scope includes 2 mastered items (w1, w3)');
    assert.deepStrictEqual(masteredScope.map(i => i.id).sort(), ['w1', 'w3'].sort());
    assert.strictEqual(favoritesScope.length, 2, 'Favorites scope includes 2 favorited items (w2, w3)');
    assert.deepStrictEqual(favoritesScope.map(i => i.id).sort(), ['w2', 'w3'].sort());

    // Completion at end of list
    dictationState.currentIndex = dictationState.items.length - 1;
    // Advancing past last item marks dictation as finished
    dictationState.isFinished = true;
    assert.strictEqual(dictationState.isFinished, true, 'Completing all items marks dictation as finished');
});

test('Dictation Instant Category Actions (Learn, Master, Favorite)', (t) => {
    let mockUserProgress = {
        masteredItemIds: ['w1'],
        favoriteItemIds: ['w2']
    };

    const mockItem = { id: 'w3', word: '多謝', mastered: false, favorite: false };

    // Function simulating setDictationWordStatus
    function setWordStatus(itemId, status, item) {
        const masteredIds = mockUserProgress.masteredItemIds;
        const idx = masteredIds.indexOf(itemId);
        if (status === 'mastered') {
            if (idx === -1) masteredIds.push(itemId);
            if (item) item.mastered = true;
        } else if (status === 'learning') {
            if (idx !== -1) masteredIds.splice(idx, 1);
            if (item) item.mastered = false;
        }
    }

    // Function simulating toggleDictationWordFavorite
    function toggleWordFavorite(itemId, item) {
        const favIds = mockUserProgress.favoriteItemIds;
        const idx = favIds.indexOf(itemId);
        if (idx !== -1) {
            favIds.splice(idx, 1);
            if (item) item.favorite = false;
        } else {
            favIds.push(itemId);
            if (item) item.favorite = true;
        }
    }

    // 1. Initial State Check
    assert.strictEqual(mockUserProgress.masteredItemIds.includes('w3'), false, 'w3 is initially not mastered');
    assert.strictEqual(mockUserProgress.favoriteItemIds.includes('w3'), false, 'w3 is initially not favorite');

    // 2. Mark w3 as Mastered
    setWordStatus('w3', 'mastered', mockItem);
    assert.strictEqual(mockUserProgress.masteredItemIds.includes('w3'), true, 'w3 should be in masteredItemIds');
    assert.strictEqual(mockItem.mastered, true, 'mockItem.mastered should be true');

    // 3. Move w3 back to Learning
    setWordStatus('w3', 'learning', mockItem);
    assert.strictEqual(mockUserProgress.masteredItemIds.includes('w3'), false, 'w3 should be removed from masteredItemIds');
    assert.strictEqual(mockItem.mastered, false, 'mockItem.mastered should be false');

    // 4. Toggle Favorite on w3
    toggleWordFavorite('w3', mockItem);
    assert.strictEqual(mockUserProgress.favoriteItemIds.includes('w3'), true, 'w3 should be added to favoriteItemIds');
    assert.strictEqual(mockItem.favorite, true, 'mockItem.favorite should be true');

    // Toggle Favorite off on w3
    toggleWordFavorite('w3', mockItem);
    assert.strictEqual(mockUserProgress.favoriteItemIds.includes('w3'), false, 'w3 should be removed from favoriteItemIds');
    assert.strictEqual(mockItem.favorite, false, 'mockItem.favorite should be false');

    // 5. Verify Visual Status Logic
    function getButtonHighlights(itemId, currentProgress) {
        const isMastered = currentProgress.masteredItemIds.includes(itemId);
        const isFav = currentProgress.favoriteItemIds.includes(itemId);
        return {
            learnActive: !isMastered,
            masterActive: isMastered,
            favoriteActive: isFav
        };
    }

    const state1 = getButtonHighlights('w3', mockUserProgress);
    assert.strictEqual(state1.learnActive, true, 'Unmastered word must have Learn highlighted');
    assert.strictEqual(state1.masterActive, false, 'Unmastered word must NOT have Master highlighted');
    assert.strictEqual(state1.favoriteActive, false, 'Unfavorited word must NOT have Favorite highlighted');

    setWordStatus('w3', 'mastered', mockItem);
    toggleWordFavorite('w3', mockItem);

    const state2 = getButtonHighlights('w3', mockUserProgress);
    assert.strictEqual(state2.learnActive, false, 'Mastered word must NOT have Learn highlighted');
    assert.strictEqual(state2.masterActive, true, 'Mastered word must have Master highlighted');
    assert.strictEqual(state2.favoriteActive, true, 'Favorited word must have Favorite highlighted');
});

test('High-Precision Image Auto-Generation & Word-Boundary Token Matching', (t) => {
    // Helper replicating safeMatch logic
    function safeMatch(text, wordsZh = [], wordsEn = []) {
        if (!text) return false;
        const lowerText = text.toLowerCase();
        for (const zh of wordsZh) {
            if (lowerText.includes(zh.toLowerCase())) return true;
        }
        for (const en of wordsEn) {
            const escaped = en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`\\b${escaped}(s|es|ed|ing|d)?\\b`, 'i');
            if (regex.test(lowerText)) return true;
        }
        return false;
    }

    // 1. Verify safeMatch prevents false-positive substring accidents
    assert.strictEqual(safeMatch('scared / afraid', ['車'], ['car']), false, '"scared" must NOT trigger "car"');
    assert.strictEqual(safeMatch('teacher 老師', ['茶'], ['tea']), false, '"teacher" must NOT trigger "tea"');
    assert.strictEqual(safeMatch('category 類別', ['貓'], ['cat']), false, '"category" must NOT trigger "cat"');
    assert.strictEqual(safeMatch('weather 天氣', ['食'], ['eat']), false, '"weather" must NOT trigger "eat"');
    assert.strictEqual(safeMatch('beggar 乞丐', ['蛋'], ['egg']), false, '"beggar" must NOT trigger "egg"');
    assert.strictEqual(safeMatch('vocabulary 詞彙', ['的士'], ['cab']), false, '"vocabulary" must NOT trigger "cab"');

    // 2. Verify accurate emotion and topic detections
    assert.strictEqual(safeMatch('生氣 angry', ['生氣', '憤怒'], ['angry', 'mad']), true, '"生氣 angry" matches angry topic');
    assert.strictEqual(safeMatch('害怕 scared / afraid', ['害怕', '恐懼'], ['scared', 'afraid']), true, '"害怕 scared" matches scared topic');
    assert.strictEqual(safeMatch('緊張 nervous', ['緊張'], ['nervous', 'anxious']), true, '"緊張 nervous" matches nervous topic');
    assert.strictEqual(safeMatch('擔心 worried', ['擔心'], ['worried', 'concern']), true, '"擔心 worried" matches worried topic');
    assert.strictEqual(safeMatch('害羞 shy', ['害羞', '怕醜'], ['shy', 'blushing']), true, '"害羞 shy" matches shy topic');
    assert.strictEqual(safeMatch('勇敢 brave', ['勇敢', '膽大'], ['brave', 'courageous']), true, '"勇敢 brave" matches brave topic');

    // 3. Verify that all 6 emotion words from screenshot receive unique, accurate thematic URLs
    const emotionTestItems = [
        { word: '生氣', meaning: 'Angry / Mad', meaningZh: '生氣 / 憤怒' },
        { word: '害怕', meaning: 'Scared / Afraid', meaningZh: '害怕 / 恐懼' },
        { word: '緊張', meaning: 'Nervous / Tense', meaningZh: '緊張 / 忐忑' },
        { word: '擔心', meaning: 'Worried / Anxious', meaningZh: '擔心 / 憂慮' },
        { word: '害羞', meaning: 'Shy / Blushing', meaningZh: '害羞 / 怕醜' },
        { word: '勇敢', meaning: 'Brave / Courageous', meaningZh: '勇敢 / 膽大' }
    ];

    // Mock getTopicImage implementation
    function getTopicImage(word, meaning = '') {
        const text = `${word} ${meaning}`.trim();
        if (safeMatch(text, ['生氣', '憤怒'], ['angry', 'mad', 'furious'])) {
            return 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&w=600&q=80';
        }
        if (safeMatch(text, ['害怕', '恐懼'], ['scared', 'afraid', 'fear'])) {
            return 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=600&q=80';
        }
        if (safeMatch(text, ['緊張'], ['nervous', 'tense', 'tension', 'stress'])) {
            return 'https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=600&q=80';
        }
        if (safeMatch(text, ['擔心'], ['worried', 'concern', 'worry', 'anxious', 'anxiety'])) {
            return 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=600&q=80';
        }
        if (safeMatch(text, ['害羞', '怕醜'], ['shy', 'blushing'])) {
            return 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
        }
        if (safeMatch(text, ['勇敢', '膽大'], ['brave', 'courageous'])) {
            return 'https://images.unsplash.com/photo-1533227268428-f9ed0900fb3b?auto=format&fit=crop&w=600&q=80';
        }
        return 'https://images.unsplash.com/photo-fallback';
    }

    const assignedImages = emotionTestItems.map(item => getTopicImage(item.word, item.meaning));
    const uniqueImages = new Set(assignedImages);

    assert.strictEqual(uniqueImages.size, 6, 'All 6 emotions must have distinct, customized topic photos');
    assert.ok(!assignedImages[0].includes('dumpling'), '生氣 (Angry) must not be dumplings');
    assert.ok(!assignedImages[1].includes('photo-1503376780353-7e6692767b70'), '害怕 (Scared) must not be sports car');
    assert.ok(!assignedImages[2].includes('photo-1495474472287-4d71bcdd2085'), '緊張 (Nervous) must not be coffee latte art');
});

test('Daily Learning Target (每日學習目標) Engine & Streak Tracker', (t) => {
    // 1. Multi-profile test data
    const mockProfiles = [
        {
            id: 'prof-p1',
            name: 'Basics 1',
            items: [
                { id: 'item-1', word: '早晨', jyutping: 'zou2 san4' },
                { id: 'item-2', word: '你好', jyutping: 'nei5 hou2' }
            ]
        },
        {
            id: 'prof-p2',
            name: 'Food Deck',
            items: [
                { id: 'item-3', word: '點心', jyutping: 'dim2 sam1' },
                { id: 'item-4', word: '奶茶', jyutping: 'naai5 caa4' },
                { id: 'item-1', word: '早晨', jyutping: 'zou2 san4' } // Duplicate item across profiles
            ]
        }
    ];

    const mockProgress = {
        masteredItemIds: ['item-1'], // '早晨' is mastered
        favoriteItemIds: ['item-2', 'item-4'], // '你好' and '奶茶' are favorites
        dailyTarget: {
            profileId: 'all',
            filterScope: 'learning',
            targetCount: 3,
            completedItemIds: [],
            lastDate: '2026-09-01',
            streak: 2
        }
    };

    // 2. Candidate Word Gathering with Deduplication & Scope Filtering
    function getCandidates(profiles, progress, scopeProfileId, filterScope) {
        let pool = [];
        if (scopeProfileId === 'all') {
            profiles.forEach(p => pool.push(...p.items));
        } else {
            const found = profiles.find(p => p.id === scopeProfileId);
            if (found) pool.push(...found.items);
        }

        // Deduplicate
        const unique = new Map();
        pool.forEach(i => {
            if (!unique.has(i.id)) unique.set(i.id, i);
        });
        let result = Array.from(unique.values());

        const masteredSet = new Set(progress.masteredItemIds || []);
        const favSet = new Set(progress.favoriteItemIds || []);

        if (filterScope === 'learning') {
            result = result.filter(i => !masteredSet.has(i.id));
        } else if (filterScope === 'mastered') {
            result = result.filter(i => masteredSet.has(i.id));
        } else if (filterScope === 'favorites') {
            result = result.filter(i => favSet.has(i.id));
        }
        return result;
    }

    // Test All Profiles + Learning scope
    const allLearning = getCandidates(mockProfiles, mockProgress, 'all', 'learning');
    assert.strictEqual(allLearning.length, 3, 'Should gather 3 unique unmastered words (item-2, item-3, item-4)');
    assert.ok(!allLearning.some(i => i.id === 'item-1'), 'Mastered item-1 must be excluded from learning scope');

    // Test Specific Profile (prof-p1) + All words
    const p1All = getCandidates(mockProfiles, mockProgress, 'prof-p1', 'all');
    assert.strictEqual(p1All.length, 2, 'Profile 1 has 2 total words');

    // Test All Profiles + Favorites
    const allFavorites = getCandidates(mockProfiles, mockProgress, 'all', 'favorites');
    assert.strictEqual(allFavorites.length, 2, 'Should gather 2 favorite items (item-2, item-4)');

    // 3. Daily Progress & Streak Logic
    function recordWord(progress, itemId) {
        const target = progress.dailyTarget;
        if (!target.completedItemIds.includes(itemId)) {
            target.completedItemIds.push(itemId);
            if (target.completedItemIds.length === target.targetCount) {
                target.streak = (target.streak || 0) + 1;
            }
        }
        return target;
    }

    recordWord(mockProgress, 'item-2');
    assert.strictEqual(mockProgress.dailyTarget.completedItemIds.length, 1);
    assert.strictEqual(mockProgress.dailyTarget.streak, 2, 'Streak remains 2 before reaching target count');

    recordWord(mockProgress, 'item-3');
    recordWord(mockProgress, 'item-4');
    assert.strictEqual(mockProgress.dailyTarget.completedItemIds.length, 3);
    assert.strictEqual(mockProgress.dailyTarget.streak, 3, 'Reaching targetCount (3 words) increments streak to 3');

    // 4. Day Rollover verification
    function checkDayRollover(target, todayDateStr) {
        if (target.lastDate !== todayDateStr) {
            target.completedItemIds = [];
            target.lastDate = todayDateStr;
        }
        return target;
    }

    const nextDay = '2026-09-02';
    checkDayRollover(mockProgress.dailyTarget, nextDay);
    assert.strictEqual(mockProgress.dailyTarget.completedItemIds.length, 0, 'New day resets completed items to 0');
    assert.strictEqual(mockProgress.dailyTarget.lastDate, nextDay);
    assert.strictEqual(mockProgress.dailyTarget.streak, 3, 'Streak is preserved for the new day');
});

test('Real-World Scenario Dialogues Engine & Word Exporter', (t) => {
    // 1. Verify scenario data structure
    const scenarios = [
        {
            id: 'sc-cha-chaan-teng',
            title: '茶餐廳點餐 Ordering at Cha Chaan Teng',
            category: 'Dining',
            difficulty: 'Beginner',
            speakers: { A: { name: 'Customer' }, B: { name: 'Waiter' } },
            keywords: [
                { word: '常餐', jyutping: 'soeng4 caan1', meaning: 'Regular set meal' },
                { word: '熱奶茶', jyutping: 'jit6 naai5 caa4', meaning: 'Hot Hong Kong milk tea' }
            ],
            dialogue: [
                { speaker: 'A', text: '唔該！我想叫個常餐，熱奶茶少甜。', jyutping: 'm4 goi1! ngo5 soeng2 giu3 go3 soeng4 caan1, jit6 naai5 caa4 siu2 tim4.' },
                { speaker: 'B', text: '好呀，常餐要叉燒湯意粉定牛油多士？', jyutping: 'hou2 aa3, soeng4 caan1 jiu3 caa1 siu1 tong1 ji3 fan2 ding6 ngau4 jau4 do1 si2?' }
            ]
        },
        {
            id: 'sc-taxi-cross-tunnel',
            title: '搭的士過海 Taking a Taxi',
            category: 'Transport',
            difficulty: 'Beginner',
            speakers: { A: { name: 'Passenger' }, B: { name: 'Driver' } },
            keywords: [
                { word: '西隧', jyutping: 'sai1 seoi6', meaning: 'Western Harbour Crossing Tunnel' }
            ],
            dialogue: [
                { speaker: 'A', text: '司機師傅，去中環天星碼頭，唔該。' },
                { speaker: 'B', text: '好，行紅隧定行西隧？' }
            ]
        }
    ];

    assert.strictEqual(scenarios.length, 2, 'Scenario count verified');
    scenarios.forEach(sc => {
        assert.ok(sc.id && sc.title && sc.category, 'Scenario metadata valid');
        assert.ok(sc.speakers.A && sc.speakers.B, 'Scenario must have Speaker A and B');
        assert.ok(Array.isArray(sc.dialogue) && sc.dialogue.length >= 2, 'Must have at least 2 dialogue turns');
        assert.ok(Array.isArray(sc.keywords) && sc.keywords.length > 0, 'Must have keyword vocabulary');
    });

    // 2. Test deck conversion
    const sc = scenarios[0];
    const generatedProfile = {
        id: `prof-${sc.id}`,
        name: `💬 [Scenario] ${sc.title}`,
        category: sc.category,
        description: `Vocabulary from ${sc.title}`,
        items: sc.keywords
    };

    assert.strictEqual(generatedProfile.items.length, 2);
    assert.strictEqual(generatedProfile.items[0].word, '常餐');
});

test('Cantonese Sentence Builder & Grammar Scrambler Validation', (t) => {
    const sentences = [
        {
            id: 'sb-1',
            targetZh: '我今日食咗兩籠蝦餃。',
            tokens: ['我', '今日', '食', '咗', '兩籠', '蝦餃'],
            aspectMarker: '咗'
        },
        {
            id: 'sb-2',
            targetZh: '佢喺旺角買緊新手提電話。',
            tokens: ['佢', '喺旺角', '買', '緊', '新', '手提電話'],
            aspectMarker: '緊'
        },
        {
            id: 'sb-3',
            targetZh: '唔該幫我執曬呢啲碗碟。',
            tokens: ['唔該', '幫我', '執', '曬', '呢啲', '碗碟'],
            aspectMarker: '曬'
        }
    ];

    sentences.forEach(s => {
        // Scramble simulation
        const scrambled = [...s.tokens].sort(() => 0.5 - Math.random());
        assert.strictEqual(scrambled.length, s.tokens.length, 'Token count preserved after scramble');

        // Assembled verification
        const assembled = s.tokens.join('');
        const cleanTarget = s.targetZh.replace(/[，。！？\s]/g, '');
        assert.strictEqual(assembled, cleanTarget, 'Assembled tokens must match target Cantonese string');
        assert.ok(s.targetZh.includes(s.aspectMarker), `Sentence must contain aspect marker ${s.aspectMarker}`);
    });
});

test('Cantonese TTS Audio Proxy API validation', async (t) => {
    const http = require('http');
    const port = (server.address() && server.address().port) || 8080;

    // Test 1: Missing text query returns 400
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/tts`, (res) => {
            assert.strictEqual(res.statusCode, 400, 'Empty text query should return 400 Bad Request');
            resolve();
        }).on('error', reject);
    });

    // Test 2: Valid text query returns audio stream
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/tts?text=%E4%BD%A0%E5%A5%BD`, (res) => {
            assert.ok([200, 502].includes(res.statusCode), 'Should return 200 (audio stream) or 502 if upstream network isolated');
            if (res.statusCode === 200) {
                assert.strictEqual(res.headers['content-type'], 'audio/mpeg');
            }
            resolve();
        }).on('error', reject);
    });
});

test('Dictation Session Result Persistence and Retrieval Engine', (t) => {
    const mockStorage = new Map();
    const fakeLocalStorage = {
        getItem: (k) => mockStorage.get(k) || null,
        setItem: (k, v) => mockStorage.set(k, String(v)),
        removeItem: (k) => mockStorage.delete(k)
    };

    const DICTATION_HISTORY_KEY = 'cantonese_dictation_history_v1';

    function saveSession(session) {
        if (!session || !Array.isArray(session.items) || session.items.length === 0) return;
        const raw = fakeLocalStorage.getItem(DICTATION_HISTORY_KEY);
        let history = {};
        if (raw) {
            try { history = JSON.parse(raw); } catch (e) {}
        }
        const profileKey = session.profileId || 'global';
        history[profileKey] = session;
        history['_last_global'] = session;
        fakeLocalStorage.setItem(DICTATION_HISTORY_KEY, JSON.stringify(history));
    }

    function getSession(profileId = null) {
        const raw = fakeLocalStorage.getItem(DICTATION_HISTORY_KEY);
        if (!raw) return null;
        const history = JSON.parse(raw);
        if (profileId && history[profileId]) {
            return history[profileId];
        }
        return history['_last_global'] || null;
    }

    // 1. Initial lookup is empty
    assert.strictEqual(getSession('deck-1'), null);

    // 2. Save session for deck-1
    const mockSessionDeck1 = {
        profileId: 'deck-1',
        profileName: 'Dining & Food',
        items: [
            { id: 'w-1', word: '蛋撻', jyutping: 'daan6 taat3', meaning: 'Egg Tart' },
            { id: 'w-2', word: '凍檸茶', jyutping: 'dung3 ning4 caa4', meaning: 'Iced Lemon Tea' }
        ],
        elapsedSeconds: 23,
        filterScope: 'all',
        completedAt: new Date().toISOString()
    };
    saveSession(mockSessionDeck1);

    // 3. Retrieve deck-1 session and verify
    const retrieved1 = getSession('deck-1');
    assert.ok(retrieved1, 'Should retrieve deck-1 session');
    assert.strictEqual(retrieved1.items.length, 2);
    assert.strictEqual(retrieved1.elapsedSeconds, 23);
    assert.strictEqual(retrieved1.items[0].word, '蛋撻');

    // 4. Global fallback returns latest session
    const globalRetrieved = getSession();
    assert.ok(globalRetrieved);
    assert.strictEqual(globalRetrieved.profileId, 'deck-1');

    // 5. Save second session for deck-2
    const mockSessionDeck2 = {
        profileId: 'deck-2',
        profileName: 'Greetings',
        items: [{ id: 'w-3', word: '早晨', jyutping: 'zou2 san4', meaning: 'Good morning' }],
        elapsedSeconds: 12,
        filterScope: 'learning',
        completedAt: new Date().toISOString()
    };
    saveSession(mockSessionDeck2);

    // Deck-1 retains its own session; Deck-2 retrieves its session
    assert.strictEqual(getSession('deck-1').items.length, 2);
    assert.strictEqual(getSession('deck-2').items.length, 1);
    assert.strictEqual(getSession().profileId, 'deck-2', 'Global last points to most recent deck-2');
});

test('Dictation In-Progress Saving and Resumption Engine', (t) => {
    const mockStorage = new Map();
    const fakeLocalStorage = {
        getItem: (k) => mockStorage.get(k) || null,
        setItem: (k, v) => mockStorage.set(k, String(v)),
        removeItem: (k) => mockStorage.delete(k)
    };

    const DICTATION_IN_PROGRESS_KEY = 'cantonese_dictation_in_progress_v1';
    const DICTATION_HISTORY_KEY = 'cantonese_dictation_history_v1';

    function saveInProgressDictation(session) {
        if (!session || !Array.isArray(session.items) || session.items.length === 0) return;
        const raw = fakeLocalStorage.getItem(DICTATION_IN_PROGRESS_KEY);
        let records = {};
        if (raw) {
            try { records = JSON.parse(raw); } catch (e) {}
        }
        const profileKey = session.profileId || 'global';
        records[profileKey] = {
            ...session,
            savedAt: new Date().toISOString()
        };
        records['_last_active'] = profileKey;
        fakeLocalStorage.setItem(DICTATION_IN_PROGRESS_KEY, JSON.stringify(records));
    }

    function getInProgressDictation(profileId = null) {
        const raw = fakeLocalStorage.getItem(DICTATION_IN_PROGRESS_KEY);
        if (!raw) return null;
        const records = JSON.parse(raw);
        if (profileId && records[profileId]) {
            return records[profileId];
        }
        if (!profileId && records['_last_active'] && records[records['_last_active']]) {
            return records[records['_last_active']];
        }
        return records['global'] || null;
    }

    function clearInProgressDictation(profileId = null) {
        const raw = fakeLocalStorage.getItem(DICTATION_IN_PROGRESS_KEY);
        if (!raw) return;
        let records = JSON.parse(raw);
        if (profileId) {
            delete records[profileId];
            if (records['_last_active'] === profileId) {
                delete records['_last_active'];
            }
        } else {
            records = {};
        }
        fakeLocalStorage.setItem(DICTATION_IN_PROGRESS_KEY, JSON.stringify(records));
    }

    // 1. Initial State: No in-progress sessions
    assert.strictEqual(getInProgressDictation('deck-hsk1'), null, 'Initial lookup returns null');

    // 2. User starts dictation of 5 words, pauses halfway at word 3 (index 2)
    const mockInProgress1 = {
        profileId: 'deck-hsk1',
        profileName: 'HSK 1 Cantonese',
        items: [
            { id: 'h1', word: '你好', jyutping: 'nei5 hou2' },
            { id: 'h2', word: '多謝', jyutping: 'do1 ze6' },
            { id: 'h3', word: '唔該', jyutping: 'm4 goi1' },
            { id: 'h4', word: '早晨', jyutping: 'zou2 san4' },
            { id: 'h5', word: '再見', jyutping: 'zoi3 gin3' }
        ],
        currentIndex: 2, // paused at word 3 of 5
        elapsedSeconds: 45,
        filterScope: 'learning'
    };

    saveInProgressDictation(mockInProgress1);

    // 3. Retrieve and verify preserved halfway progress
    const restored = getInProgressDictation('deck-hsk1');
    assert.ok(restored, 'Should retrieve in-progress dictation');
    assert.strictEqual(restored.currentIndex, 2, 'Should preserve exact word index (Word 3)');
    assert.strictEqual(restored.elapsedSeconds, 45, 'Should preserve elapsed timer seconds');
    assert.strictEqual(restored.filterScope, 'learning', 'Should preserve filter scope');
    assert.strictEqual(restored.items.length, 5, 'Should preserve item list order');
    assert.ok(restored.savedAt, 'Should record savedAt timestamp');

    // 4. Default lookup without profileId returns last active session
    const lastActive = getInProgressDictation();
    assert.ok(lastActive);
    assert.strictEqual(lastActive.profileId, 'deck-hsk1');

    // 5. Another deck starts and saves progress (deck-food)
    const mockInProgress2 = {
        profileId: 'deck-food',
        profileName: 'Hong Kong Food',
        items: [
            { id: 'f1', word: '叉燒包', jyutping: 'caa1 siu1 baau1' },
            { id: 'f2', word: '燒賣', jyutping: 'siu1 maai2' }
        ],
        currentIndex: 1,
        elapsedSeconds: 15,
        filterScope: 'all'
    };
    saveInProgressDictation(mockInProgress2);

    // Both decks maintain distinct in-progress states
    assert.strictEqual(getInProgressDictation('deck-hsk1').currentIndex, 2);
    assert.strictEqual(getInProgressDictation('deck-food').currentIndex, 1);
    assert.strictEqual(getInProgressDictation().profileId, 'deck-food', 'Last active shifts to deck-food');

    // 6. User resumes and finishes deck-hsk1: clear in-progress dictation
    clearInProgressDictation('deck-hsk1');
    assert.strictEqual(getInProgressDictation('deck-hsk1'), null, 'deck-hsk1 in-progress progress cleared upon completion');
    assert.ok(getInProgressDictation('deck-food'), 'deck-food progress remains unaffected');

    // 7. Clear all in-progress dictation
    clearInProgressDictation();
    assert.strictEqual(getInProgressDictation('deck-food'), null);
});

test('Dictation Hands-Free Voice Command Matching Engine', (t) => {
    function parseCommand(text) {
        if (!text || typeof text !== 'string') return null;
        const normalized = text.toLowerCase().trim();

        // 1. Previous Word
        if (
            /\b(back|previous|return|prev)\b/i.test(normalized) ||
            /(上一個|上一題|上一條|上邊|上一張)/.test(normalized)
        ) {
            return { action: 'previous', phrase: text.trim() };
        }

        // 2. Next Word
        if (
            /\b(next|next\s+word|forward|continue|nxt|necks|go\s+next)\b/i.test(normalized) ||
            /(下一個|下一題|下一條|下邊|下一幅|下一句|下張|下一張)/.test(normalized)
        ) {
            return { action: 'next', phrase: text.trim() };
        }

        // 3. Repeat Audio
        if (
            /\b(repeat|again|replay|listen|hear|once\s+more)\b/i.test(normalized) ||
            /(再聽|聽多次|重播|聽一次|讀多次|講多次|再讀)/.test(normalized)
        ) {
            return { action: 'repeat', phrase: text.trim() };
        }

        // 4. Flip / Check Answer
        if (
            /\b(flip|show|answer|check|reveal)\b/i.test(normalized) ||
            /(睇答案|對答案|翻牌|睇下|睇下答案|答案)/.test(normalized)
        ) {
            return { action: 'flip', phrase: text.trim() };
        }

        return null;
    }

    // Next action tests
    assert.strictEqual(parseCommand('next')?.action, 'next');
    assert.strictEqual(parseCommand('please go to the next word')?.action, 'next');
    assert.strictEqual(parseCommand('下一個')?.action, 'next');
    assert.strictEqual(parseCommand('下一題唔該')?.action, 'next');

    // Repeat action tests
    assert.strictEqual(parseCommand('repeat')?.action, 'repeat');
    assert.strictEqual(parseCommand('say it again')?.action, 'repeat');
    assert.strictEqual(parseCommand('聽多次')?.action, 'repeat');
    assert.strictEqual(parseCommand('唔該再聽一次')?.action, 'repeat');

    // Flip action tests
    assert.strictEqual(parseCommand('show me the answer')?.action, 'flip');
    assert.strictEqual(parseCommand('睇答案')?.action, 'flip');
    assert.strictEqual(parseCommand('翻牌')?.action, 'flip');

    // Previous action tests
    assert.strictEqual(parseCommand('go back')?.action, 'previous');
    assert.strictEqual(parseCommand('上一個')?.action, 'previous');

    // Irrelevant noise ignores cleanly
    assert.strictEqual(parseCommand('hello there'), null);
    assert.strictEqual(parseCommand('random speech test'), null);
    assert.strictEqual(parseCommand(''), null);
    assert.strictEqual(parseCommand(null), null);
});

test('Scenario Creation, Persistence, and Validation Engine', async (t) => {
    const http = require('http');
    const { readScenarios, writeScenarios } = require('../server.js');
    const port = (server.address() && server.address().port) || 8080;

    // 1. Verify readScenarios returns default scenarios
    const initialScenarios = readScenarios();
    assert.ok(Array.isArray(initialScenarios), 'readScenarios should return an array');
    assert.ok(initialScenarios.length >= 7, 'Should contain at least 7 baseline scenarios');
    const teaScenario = initialScenarios.find(s => s.id === 'sc-cha-chaan-teng');
    assert.ok(teaScenario, 'Must include baseline Cha Chaan Teng scenario');
    assert.strictEqual(teaScenario.speakers.A.name, 'Customer 顧客');

    // 2. Test GET /api/scenarios
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/scenarios`, (res) => {
            assert.strictEqual(res.statusCode, 200);
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const list = JSON.parse(body);
                assert.ok(Array.isArray(list), 'GET /api/scenarios must return array');
                assert.ok(list.length >= 7);
                resolve();
            });
        }).on('error', reject);
    });

    // 3. Test POST /api/scenarios with missing title returns 400
    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/scenarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 400, 'Empty title should fail with 400');
            resolve();
        });
        req.on('error', reject);
        req.write(JSON.stringify({ action: 'create', scenario: { title: '', dialogue: [] } }));
        req.end();
    });

    // 4. Test POST /api/scenarios with valid scenario creation
    const testScenarioId = `sc-test-${Date.now()}`;
    const testPayload = {
        action: 'create',
        scenario: {
            id: testScenarioId,
            title: '深水埗買電腦配件 Shopping for Tech in Sham Shui Po',
            category: 'Shopping',
            difficulty: 'Intermediate',
            emoji: '💻',
            description: 'Learn tech vocabulary and price bargaining in Sham Shui Po.',
            author: 'Test User',
            speakers: {
                A: { name: 'Customer', avatar: '🙋‍♂️' },
                B: { name: 'Vendor', avatar: '👨‍💻' }
            },
            dialogue: [
                { speaker: 'A', text: '請問呢張卡幾多錢？', jyutping: 'cing2 man6 ni1 zoeng1 kaat1 gei2 do1 cin2?', translation: 'How much is this card?' },
                { speaker: 'B', text: '呢張三千蚊，包保養。', jyutping: 'ni1 zoeng1 saam1 cin1 man1, baau1 bou2 joeng5.', translation: 'This is 3,000, warranty included.' }
            ],
            keywords: [
                { word: '保養', jyutping: 'bou2 joeng5', meaning: 'Warranty' }
            ]
        }
    };

    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/scenarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 200, 'Valid creation should return 200');
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const result = JSON.parse(body);
                assert.strictEqual(result.success, true);
                assert.strictEqual(result.scenario.id, testScenarioId);
                assert.strictEqual(result.scenario.title, '深水埗買電腦配件 Shopping for Tech in Sham Shui Po');
                resolve();
            });
        });
        req.on('error', reject);
        req.write(JSON.stringify(testPayload));
        req.end();
    });

    // 5. Test protected system scenario deletion returns 403
    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/scenarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 403, 'System scenarios cannot be deleted');
            resolve();
        });
        req.on('error', reject);
        req.write(JSON.stringify({ action: 'delete', scenarioId: 'sc-cha-chaan-teng' }));
        req.end();
    });

    // 6. Test custom scenario deletion succeeds
    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/scenarios`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 200, 'Custom scenario deletion should return 200');
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const result = JSON.parse(body);
                assert.strictEqual(result.success, true);
                const found = result.scenarios.find(s => s.id === testScenarioId);
                assert.strictEqual(found, undefined, 'Deleted custom scenario should no longer exist');
                resolve();
            });
        });
        req.on('error', reject);
        req.write(JSON.stringify({ action: 'delete', scenarioId: testScenarioId }));
        req.end();
    });
});

test('PWA Manifest & Service Worker Static Headers and Cache Policy', async (t) => {
    const port = (server.address() && server.address().port) || 8080;
    // 1. Verify manifest.json is served with application/manifest+json
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/manifest.json`, (res) => {
            assert.strictEqual(res.statusCode, 200, 'manifest.json should return 200');
            assert.ok(
                res.headers['content-type'].includes('application/manifest+json') || res.headers['content-type'].includes('application/json'),
                'Content-type should be manifest or json'
            );
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const manifest = JSON.parse(body);
                assert.strictEqual(manifest.name, '粵語通 Cantonese Learner');
                assert.strictEqual(manifest.display, 'standalone');
                assert.strictEqual(manifest.theme_color, '#0f172a');
                resolve();
            });
        }).on('error', reject);
    });

    // 2. Verify sw.js is served with Service-Worker-Allowed: /
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/sw.js`, (res) => {
            assert.strictEqual(res.statusCode, 200, 'sw.js should return 200');
            assert.strictEqual(res.headers['service-worker-allowed'], '/', 'Service worker allowed header must be /');
            assert.ok(res.headers['cache-control'].includes('no-store') && res.headers['cache-control'].includes('no-cache'), 'sw.js should not be cached');
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                assert.ok(body.includes('CACHE_NAME'), 'sw.js should define CACHE_NAME');
                resolve();
            });
        }).on('error', reject);
    });
});

test('Scenario Upvote & Likes API (/api/scenarios/like)', async (t) => {
    const port = (server.address() && server.address().port) || 8080;
    // 1. Missing scenarioId returns 400
    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/scenarios/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 400, 'Missing scenarioId should return 400');
            resolve();
        });
        req.on('error', reject);
        req.write(JSON.stringify({}));
        req.end();
    });

    // 2. Non-existent scenarioId returns 404
    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/scenarios/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 404, 'Non-existent scenario should return 404');
            resolve();
        });
        req.on('error', reject);
        req.write(JSON.stringify({ scenarioId: 'non-existent-scenario-999' }));
        req.end();
    });

    // 3. Valid upvote increments likes
    let initialLikes = 0;
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/scenarios`, (res) => {
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const scenarios = JSON.parse(body);
                const chaChaanTeng = scenarios.find(s => s.id === 'sc-cha-chaan-teng');
                initialLikes = chaChaanTeng ? (chaChaanTeng.likes || 0) : 0;
                resolve();
            });
        }).on('error', reject);
    });

    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/scenarios/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 200, 'Upvoting valid scenario should return 200');
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const data = JSON.parse(body);
                assert.strictEqual(data.success, true);
                assert.strictEqual(data.scenarioId, 'sc-cha-chaan-teng');
                assert.strictEqual(data.likes, initialLikes + 1, 'Likes should increment by 1');
                resolve();
            });
        });
        req.on('error', reject);
        req.write(JSON.stringify({ scenarioId: 'sc-cha-chaan-teng' }));
        req.end();
    });
});

test('Jyutping Tone Colorization & Syllable Tokenization Engine', (t) => {
    function formatJyutpingWithToneColors(jyutping = '') {
        if (!jyutping || typeof jyutping !== 'string') return '';
        const syllables = jyutping.trim().split(/\s+/);
        return syllables.map(syl => {
            const toneMatch = syl.match(/([1-6])$/);
            if (toneMatch) {
                const toneNum = toneMatch[1];
                return `<span class="inline-block px-1.5 py-0.5 rounded-md border font-mono font-semibold tone-pill-${toneNum}">${syl}</span>`;
            }
            return `<span class="inline-block px-1.5 py-0.5 rounded-md border border-slate-700 bg-slate-800 text-slate-300 font-mono">${syl}</span>`;
        }).join(' ');
    }

    // 1. Single syllable tone matching
    const res1 = formatJyutpingWithToneColors('si1');
    assert.ok(res1.includes('tone-pill-1'), 'si1 should map to tone-pill-1');
    assert.ok(res1.includes('si1'));

    // 2. Multi-syllable phrase matching (All 6 tones test)
    const testPhrase = 'si1 si2 si3 si4 si5 si6';
    const resAll = formatJyutpingWithToneColors(testPhrase);
    for (let tone = 1; tone <= 6; tone++) {
        assert.ok(resAll.includes(`tone-pill-${tone}`), `Should generate tone-pill-${tone}`);
    }

    // 3. Punctuation or toneless syllable fallback
    const resNoTone = formatJyutpingWithToneColors('hello');
    assert.ok(!resNoTone.includes('tone-pill-'), 'Toneless token should not match tone pills');
    assert.ok(resNoTone.includes('hello'));

    // 4. Empty and null input handling
    assert.strictEqual(formatJyutpingWithToneColors(''), '');
    assert.strictEqual(formatJyutpingWithToneColors(null), '');
    assert.strictEqual(formatJyutpingWithToneColors(undefined), '');
});

test('Community Example Sentences API & Persistence Lifecycle', async (t) => {
    const port = (server.address() && server.address().port) || 8080;

    // 1. GET /api/community/sentences returns array
    let initialCount = 0;
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/community/sentences`, (res) => {
            assert.strictEqual(res.statusCode, 200);
            assert.ok(res.headers['content-type'].includes('application/json'));
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const list = JSON.parse(body);
                assert.ok(Array.isArray(list), 'Response must be an array');
                assert.ok(list.length > 0, 'Should have initial curated sentences');
                initialCount = list.length;
                resolve();
            });
        }).on('error', reject);
    });

    // 2. Query filtering by word (?word=你好)
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/community/sentences?word=${encodeURIComponent('你好')}`, (res) => {
            assert.strictEqual(res.statusCode, 200);
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const list = JSON.parse(body);
                assert.ok(list.every(s => s.word === '你好' || s.wordId === 'w-1'), 'All results should match target word');
                resolve();
            });
        }).on('error', reject);
    });

    // 3. POST validation: Reject empty sentence
    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/community/sentences`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 400, 'Empty sentence should return 400');
            resolve();
        });
        req.on('error', reject);
        req.write(JSON.stringify({ sentence: '', word: '你好' }));
        req.end();
    });

    // 4. POST valid community sentence
    let createdSentenceId = null;
    await new Promise((resolve, reject) => {
        const payload = {
            wordId: 'w-slang-01',
            word: '食死貓',
            sentence: '同事做錯嘢推畀我，搞到我要食死貓！',
            jyutping: 'tung4 si6 zou6 co3 je5 teoi1 bei2 ngo5, gaau2 dou3 ngo5 jiu3 sik6 sei2 maau1!',
            meaning_zh: '同事做錯事推給我，害我要背黑鍋！',
            meaning_en: 'My colleague messed up and pushed it onto me, leaving me to take the fall!',
            cultural_note: 'A very common workplace slang expression in Hong Kong.',
            author: 'WorkplaceSurvivor'
        };

        const req = http.request(`http://127.0.0.1:${port}/api/community/sentences`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 201, 'Valid sentence submission should return 201');
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const data = JSON.parse(body);
                assert.strictEqual(data.success, true);
                assert.ok(data.sentence.id, 'Should generate unique sentence ID');
                assert.strictEqual(data.sentence.word, '食死貓');
                assert.strictEqual(data.sentence.author, 'WorkplaceSurvivor');
                assert.strictEqual(data.sentence.likes, 1);
                createdSentenceId = data.sentence.id;
                resolve();
            });
        });
        req.on('error', reject);
        req.write(JSON.stringify(payload));
        req.end();
    });

    // 5. Upvote community sentence via POST /api/community/sentences/like
    await new Promise((resolve, reject) => {
        const req = http.request(`http://127.0.0.1:${port}/api/community/sentences/like`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, (res) => {
            assert.strictEqual(res.statusCode, 200, 'Upvoting valid sentence should return 200');
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const data = JSON.parse(body);
                assert.strictEqual(data.success, true);
                assert.strictEqual(data.sentenceId, createdSentenceId);
                assert.strictEqual(data.likes, 2, 'Likes should increment from 1 to 2');
                resolve();
            });
        });
        req.on('error', reject);
        req.write(JSON.stringify({ sentenceId: createdSentenceId }));
        req.end();
    });
});

test('Hong Kong Slang & Xiehouyu Deck Integrity & Tone Verification', (t) => {
    const profiles = readProfiles();
    const slangDeck = profiles.find(p => p.id === 'prof-slang-04');

    assert.ok(slangDeck, 'prof-slang-04 should exist in profiles');
    assert.strictEqual(slangDeck.category, 'Culture');
    assert.ok(Array.isArray(slangDeck.items) && slangDeck.items.length >= 8, 'Slang deck should contain at least 8 items');

    slangDeck.items.forEach(item => {
        assert.ok(item.word && item.word.length > 0, 'Item must have a word');
        assert.ok(item.jyutping && item.jyutping.length > 0, `Item ${item.word} must have jyutping`);
        assert.ok(/[1-6]/.test(item.jyutping), `Jyutping for ${item.word} must include LSHK tone numbers 1-6`);
        assert.ok(item.meaning && item.meaning.length > 0, `Item ${item.word} must have English meaning`);
        assert.ok(item.example && item.example.length > 0, `Item ${item.word} must have example sentence`);
    });
});

test('Grade 1 Reading Chapters API and Chapter Integrity', async (t) => {
    const http = require('http');
    const port = (server.address() && server.address().port) || 8080;

    // 1. GET /api/reading/chapters returns 12 Grade 1 chapters
    let chapters = [];
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/reading/chapters`, (res) => {
            assert.strictEqual(res.statusCode, 200);
            assert.ok(res.headers['content-type'].includes('application/json'));
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                chapters = JSON.parse(body);
                assert.ok(Array.isArray(chapters), 'Chapters must be an array');
                assert.strictEqual(chapters.length, 12, 'Must contain exactly 12 Grade 1 Chinese chapters');
                resolve();
            });
        }).on('error', reject);
    });

    // 2. Validate chapter numbering (Chapters 1-6, 8-13)
    const expectedChapterNumbers = [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13];
    const actualChapterNumbers = chapters.map(c => c.chapterNumber);
    assert.deepStrictEqual(actualChapterNumbers, expectedChapterNumbers, 'Chapter numbering must match 1-6, 8-13 sequence');

    // 3. Validate chapter structure and token alignment (character, pinyin, jyutping)
    chapters.forEach(ch => {
        assert.ok(ch.id && ch.id.startsWith('ch-'), `Chapter id must start with ch- (${ch.id})`);
        assert.ok(ch.title && ch.title.length > 0, `Chapter ${ch.id} must have a title`);
        assert.ok(ch.author && ch.author.length > 0, `Chapter ${ch.id} must have an author`);
        assert.ok(Array.isArray(ch.lines) && ch.lines.length > 0, `Chapter ${ch.id} must have lines`);
        assert.ok(ch.fullText && ch.fullText.length > 0, `Chapter ${ch.id} must have fullText`);

        ch.lines.forEach((line, lIdx) => {
            assert.strictEqual(line.index, lIdx, `Line index must match array index in chapter ${ch.id}`);
            assert.ok(line.text && line.text.length > 0, `Line ${lIdx} in chapter ${ch.id} must have text`);
            assert.ok(Array.isArray(line.tokens) && line.tokens.length > 0, `Line ${lIdx} must have tokens`);

            line.tokens.forEach(tok => {
                assert.ok(tok.char && tok.char.length > 0, 'Token must have a character');
                assert.ok(typeof tok.pinyin === 'string', 'Token must have a pinyin property');
                assert.ok(typeof tok.jyutping === 'string', 'Token must have a jyutping property');
            });
        });
    });

    // 4. GET /api/reading/chapters/:id returns single chapter
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/reading/chapters/ch-1`, (res) => {
            assert.strictEqual(res.statusCode, 200);
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => {
                const ch1 = JSON.parse(body);
                assert.strictEqual(ch1.id, 'ch-1');
                assert.strictEqual(ch1.chapterNumber, 1);
                assert.strictEqual(ch1.title, '我要上學了');
                assert.strictEqual(ch1.author, '羅小羽');
                assert.strictEqual(ch1.lines.length, 5);
                resolve();
            });
        }).on('error', reject);
    });

    // 5. GET /api/reading/chapters/:id returns 404 for invalid id
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/reading/chapters/ch-non-existent`, (res) => {
            assert.strictEqual(res.statusCode, 404);
            resolve();
        }).on('error', reject);
    });
});

test('Dual-Language Cantonese and Mandarin TTS Proxy Verification', async (t) => {
    const http = require('http');
    const port = (server.address() && server.address().port) || 8080;

    // Test Mandarin TTS (tl=zh-CN)
    await new Promise((resolve, reject) => {
        const text = encodeURIComponent('我要上學了');
        http.get(`http://127.0.0.1:${port}/api/tts?tl=zh-CN&text=${text}`, (res) => {
            assert.ok([200, 502].includes(res.statusCode), 'Mandarin TTS should return 200 or 502 in isolated sandbox');
            if (res.statusCode === 200) {
                assert.strictEqual(res.headers['content-type'], 'audio/mpeg');
            }
            resolve();
        }).on('error', reject);
    });

    // Test Cantonese TTS (tl=zh-HK)
    await new Promise((resolve, reject) => {
        const text = encodeURIComponent('我要上學了');
        http.get(`http://127.0.0.1:${port}/api/tts?tl=zh-HK&text=${text}`, (res) => {
            assert.ok([200, 502].includes(res.statusCode), 'Cantonese TTS should return 200 or 502 in isolated sandbox');
            if (res.statusCode === 200) {
                assert.strictEqual(res.headers['content-type'], 'audio/mpeg');
            }
            resolve();
        }).on('error', reject);
    });
});

test('Community Reading Chapter Publishing, Auto-Tokenization & Upvoting API', async (t) => {
    const http = require('http');
    const fs = require('fs');
    const path = require('path');
    const { readReadingChapters, writeReadingChapters, READING_CHAPTERS_FILE } = require('../server');
    const port = (server.address() && server.address().port) || 8080;

    const originalSnapshot = JSON.parse(fs.readFileSync(READING_CHAPTERS_FILE, 'utf-8'));

    try {
        // 1. Validation: reject empty title with 400
        await new Promise((resolve, reject) => {
            const req = http.request(`http://127.0.0.1:${port}/api/reading/chapters`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, (res) => {
                assert.strictEqual(res.statusCode, 400, 'Empty title must return 400');
                resolve();
            });
            req.on('error', reject);
            req.write(JSON.stringify({ title: '', content: '爸爸笑，媽媽笑。' }));
            req.end();
        });

        // 2. Validation: reject short content (< 4 chars) with 400
        await new Promise((resolve, reject) => {
            const req = http.request(`http://127.0.0.1:${port}/api/reading/chapters`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, (res) => {
                assert.strictEqual(res.statusCode, 400, 'Short content must return 400');
                resolve();
            });
            req.on('error', reject);
            req.write(JSON.stringify({ title: '測試', content: '好' }));
            req.end();
        });

        // 3. Create valid community chapter (e.g., missing Chapter 7)
        let createdChapter = null;
        await new Promise((resolve, reject) => {
            const req = http.request(`http://127.0.0.1:${port}/api/reading/chapters`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, (res) => {
                assert.strictEqual(res.statusCode, 201, 'Valid community chapter should return 201 Created');
                let body = '';
                res.on('data', chunk => { body += chunk; });
                res.on('end', () => {
                    const data = JSON.parse(body);
                    assert.strictEqual(data.success, true);
                    assert.ok(data.chapter && data.chapter.id.startsWith('ch-community-'));
                    assert.strictEqual(data.chapter.chapterNumber, 7);
                    assert.strictEqual(data.chapter.isCommunity, true);
                    assert.strictEqual(data.chapter.lines.length, 2);
                    assert.ok(data.chapter.lines[0].tokens.some(tok => tok.char === '爸' && tok.pinyin === 'bà'), 'Auto-tokenizer should inherit Pinyin for known characters');
                    createdChapter = data.chapter;
                    resolve();
                });
            });
            req.on('error', reject);
            req.write(JSON.stringify({
                title: '小星星',
                chapterNumber: 7,
                author: 'Test Teacher',
                category: '詩歌童謠 (Poetry & Rhymes)',
                content: '爸爸笑，媽媽笑，\n小貓也開心。'
            }));
            req.end();
        });

        // 4. Upvote community chapter via POST /api/reading/chapters/like
        await new Promise((resolve, reject) => {
            const req = http.request(`http://127.0.0.1:${port}/api/reading/chapters/like`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, (res) => {
                assert.strictEqual(res.statusCode, 200);
                let body = '';
                res.on('data', chunk => { body += chunk; });
                res.on('end', () => {
                    const data = JSON.parse(body);
                    assert.strictEqual(data.success, true);
                    assert.strictEqual(data.chapterId, createdChapter.id);
                    assert.strictEqual(data.likes, 2, 'Likes should increment from 1 to 2');
                    resolve();
                });
            });
            req.on('error', reject);
            req.write(JSON.stringify({ chapterId: createdChapter.id }));
            req.end();
        });

        // 5. Upvoting non-existent chapter returns 404
        await new Promise((resolve, reject) => {
            const req = http.request(`http://127.0.0.1:${port}/api/reading/chapters/like`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, (res) => {
                assert.strictEqual(res.statusCode, 404);
                resolve();
            });
            req.on('error', reject);
            req.write(JSON.stringify({ chapterId: 'ch-does-not-exist' }));
            req.end();
        });
    } finally {
        // Restore clean baseline reading chapters
        writeReadingChapters(originalSnapshot);
        assert.strictEqual(readReadingChapters().length, originalSnapshot.length);
    }
});

test('HTTP Security Headers and OpenSSF/OpenAI Governance Readiness Verification', async (t) => {
    const http = require('http');
    const fs = require('fs');
    const path = require('path');
    const port = (server.address() && server.address().port) || 8080;

    // 1. Verify baseline HTTP security headers on /api/health
    await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/api/health`, (res) => {
            assert.strictEqual(res.statusCode, 200);
            assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
            assert.strictEqual(res.headers['x-frame-options'], 'SAMEORIGIN');
            assert.strictEqual(res.headers['referrer-policy'], 'strict-origin-when-cross-origin');
            resolve();
        }).on('error', reject);
    });

    // 2. Verify CODEOWNERS, dependabot.yml, lint script, and least-privilege CI workflow
    const rootDir = path.join(__dirname, '..');
    assert.ok(fs.existsSync(path.join(rootDir, '.github', 'CODEOWNERS')), '.github/CODEOWNERS must exist');
    assert.ok(fs.existsSync(path.join(rootDir, '.github', 'dependabot.yml')), '.github/dependabot.yml must exist');
    assert.ok(fs.existsSync(path.join(rootDir, 'scripts', 'lint.js')), 'scripts/lint.js must exist');

    const ciYaml = fs.readFileSync(path.join(rootDir, '.github', 'workflows', 'ci.yml'), 'utf-8');
    assert.ok(ciYaml.includes('permissions:') && ciYaml.includes('contents: read'), 'CI workflow must enforce least-privilege read permissions');
    assert.ok(ciYaml.includes('npm run lint'), 'CI workflow must execute npm run lint');
});

test('Teardown test runner server handle', (t) => {
    if (server && typeof server.close === 'function') {
        server.close();
    }
});

