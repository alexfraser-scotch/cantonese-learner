#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');

const jsFiles = [
    'server.js',
    'app.js',
    'sw.js',
    'test/server.test.js',
    'scripts/lint.js'
];

const jsonFiles = [
    'package.json',
    'manifest.json',
    'data/profiles.json',
    'data/scenarios.json',
    'data/reading_chapters.json',
    'data/community_sentences.json'
];

let failed = false;

console.log('Running static syntax & data integrity checks...');

for (const rel of jsFiles) {
    const full = path.join(rootDir, rel);
    if (!fs.existsSync(full)) {
        console.error(`MISSING JS FILE: ${rel}`);
        failed = true;
        continue;
    }
    try {
        execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
        console.log(`  [OK] JS syntax: ${rel}`);
    } catch (err) {
        console.error(`  [FAIL] JS syntax: ${rel}`);
        console.error(err.stderr ? err.stderr.toString() : err.message);
        failed = true;
    }
}

for (const rel of jsonFiles) {
    const full = path.join(rootDir, rel);
    if (!fs.existsSync(full)) {
        console.error(`MISSING JSON FILE: ${rel}`);
        failed = true;
        continue;
    }
    try {
        const raw = fs.readFileSync(full, 'utf8');
        JSON.parse(raw);
        console.log(`  [OK] JSON valid: ${rel}`);
    } catch (err) {
        console.error(`  [FAIL] JSON invalid: ${rel} — ${err.message}`);
        failed = true;
    }
}

if (failed) {
    process.exit(1);
}

console.log('All lint & data integrity checks passed.');
