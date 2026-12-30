import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './vite.mjs';

const P = await load('/src/lib/clock/pomodoro.ts');
const T = await load('/src/lib/clock/timer.ts');

const MIN = 60_000;
const settings = { ...P.DEFAULTS, rounds: 2 };

test('a finished work phase leaves the break waiting', () => {
	let t = P.start(P.create(settings), 0);
	assert.equal(P.remainingMs(t, 10 * MIN), 15 * MIN);
	t = P.advance(t, settings, 30 * MIN);
	assert.deepEqual([t.phase, P.runOf(t), t.ended, t.last_ended], ['short_break', 'ready', 1, 'work']);
});

test('an automatic break counts from the end of the work phase', () => {
	const auto = { ...settings, auto_break: true };
	const t = P.advance(P.start(P.create(auto), 0), auto, 27 * MIN);
	assert.deepEqual([t.phase, P.remainingMs(t, 27 * MIN)], ['short_break', 3 * MIN]);
});

test('the latest ending is the break that finished while the page slept', () => {
	const auto = { ...settings, auto_break: true };
	const t = P.advance(P.start(P.create(auto), 0), auto, 31 * MIN);
	assert.deepEqual([t.ended, t.last_ended, t.ended_at], [2, 'short_break', 30 * MIN]);
});

test('the long break comes after the set rounds and the count restarts', () => {
	let t = P.create(settings);
	let at = 0;
	const phases = [];
	for (let i = 0; i < 6; i++) {
		t = P.start(t, at);
		at += t.length * 1000;
		t = P.advance(t, settings, at);
		phases.push(t.phase);
	}
	assert.deepEqual(phases, ['short_break', 'work', 'long_break', 'work', 'short_break', 'work']);
	assert.equal(t.done, 1);
});

test('pause stops counting, skip moves on without an ending, stop goes back to work', () => {
	let t = P.pause(P.start(P.create(settings), 0), 10 * MIN);
	assert.equal(P.remainingMs(t, 100 * MIN), 15 * MIN);
	t = P.skip(t, settings, 100 * MIN);
	assert.deepEqual([t.phase, t.ended], ['short_break', 0]);
	t = P.stop(t, settings);
	assert.deepEqual([t.phase, t.done, P.runOf(t)], ['work', 0, 'ready']);
});

test('new settings change the length only before the start', () => {
	const long = { ...settings, work: 50 };
	const t = P.create(settings);
	assert.equal(P.follow(t, long).length, 50 * 60);
	assert.equal(P.follow(P.start(t, 0), long).length, 25 * 60);
});

test('a countdown ends at zero and more time resumes it', () => {
	let t = T.advance(T.start(T.create(), 0), 6 * MIN);
	assert.deepEqual([T.runOf(t), T.shownMs(t, 6 * MIN), t.ended], ['done', 0, 1]);
	t = T.add(t, 60);
	assert.deepEqual([T.runOf(t), T.shownMs(t, 6 * MIN)], ['paused', MIN]);
});

test('a stopwatch counts up and switching the mode starts over', () => {
	const t = T.start(T.setMode(T.create(), 'stopwatch'), 0);
	assert.equal(T.shownMs(t, 90_000), 90_000);
	assert.equal(T.runOf(T.setMode(t, 'countdown')), 'ready');
});

test('lengths are read as minutes, clock times or japanese units', () => {
	assert.deepEqual(['5', '1:30', '1:00:00', '1時間30分', '90秒', '１：３０', '1:60', 'x'].map(T.parseLength), [300, 90, 3600, 5400, 90, 90, null, null]);
});

test('the clock rounds a countdown up', () => {
	assert.deepEqual([T.clockLabel(59_001), T.clockLabel(65 * MIN), T.clockLabel(59_999, 'down')], ['01:00', '1:05:00', '00:59']);
});
