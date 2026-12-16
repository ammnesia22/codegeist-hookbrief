import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreHook, makeBrief } from '../src/score.js';
test('strong hook scores high', () => { assert.ok(scoreHook('16 months old, and nobody wanted to hold him...').score >= 8); });
test('weak hook scores low', () => { assert.ok(scoreHook('video').score <= 3); });
test('brief has beats and checklist', () => { const b = makeBrief({}); assert.equal(b.beats.length, 4); assert.ok(b.checklist.includes('AI label on publish')); });
test('brief keeps audience', () => { assert.equal(makeBrief({audience:'parents'}).audience, 'parents'); });
