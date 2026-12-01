import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRows } from '../src/utils/record.js';
import { ropeFrames, redisFor, stepTurn, TURN_COUNT } from '../src/utils/rope.js';

const SEED = { senatorbot: 0.4, reformerbot: 0.9 };
const msg = (id, agentId, value) => ({
    id, agentId, text: `turn ${id}`, stance: { topic: 'climate', value },
});

test('a rope has an opening frame plus ten turn frames', () => {
    const frames = ropeFrames([], SEED);
    assert.equal(TURN_COUNT, 10);
    assert.equal(frames.length, 11);
    assert.deepEqual(frames.map((f) => f.n), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test('opening frame carries the seed values and nothing is recorded after it', () => {
    const frames = ropeFrames([], SEED);
    assert.deepEqual(frames[0].values, SEED);
    assert.equal(frames[0].recorded, true);
    assert.equal(frames[3].recorded, false);
    // an unrecorded turn holds the last known values and says so
    assert.deepEqual(frames[3].values, SEED);
    assert.equal(frames[3].held, true);
});

test('turns alternate SenatorBot then ReformerBot', () => {
    const frames = ropeFrames([], SEED);
    assert.equal(frames[1].agent, 'senatorbot');
    assert.equal(frames[2].agent, 'reformerbot');
    assert.equal(frames[9].agent, 'senatorbot');
    assert.equal(frames[10].agent, 'reformerbot');
});

test('a move of more than 0.3 from the previous value flags the frame', () => {
    const rows = buildRows([msg('1', 'senatorbot', 0.8), msg('2', 'reformerbot', 0.85)]);
    const frames = ropeFrames(rows, SEED);
    assert.equal(frames[1].moved, true);   // 0.4 -> 0.8
    assert.deepEqual(frames[1].shift, { agent: 'senatorbot', from: 0.4, to: 0.8 });
    assert.equal(frames[2].moved, false);  // 0.9 -> 0.85
    assert.equal(frames[2].shift, null);
});

test('a move of exactly 0.3 is not a flag', () => {
    const rows = buildRows([msg('1', 'senatorbot', 0.7)]);
    const frames = ropeFrames(rows, SEED);
    assert.equal(frames[1].moved, false);
});

test('a recorded turn without a stance holds the previous values', () => {
    const rows = [{ id: '1', n: 1, agentId: 'senatorbot', text: 'hi', stance: null, values: {} }];
    const frames = ropeFrames(rows, SEED);
    assert.equal(frames[1].recorded, true);
    assert.deepEqual(frames[1].values, SEED);
});

test('with no seed and no turns, no values are invented', () => {
    const frames = ropeFrames([], undefined);
    assert.equal(frames[0].recorded, false);
    assert.deepEqual(frames[0].values, {});
});

test('redisFor names the commands that wrote the frame', () => {
    const frames = ropeFrames([], SEED);
    const open = redisFor(frames[0], 'climatebill2025');
    assert.ok(open.some((c) => c.startsWith('JSON.SET agent:senatorbot:profile')));
    assert.ok(open.some((c) => c.startsWith('XADD debate:climatebill2025:messages')));
    const t3 = redisFor(frames[3], 'abc');
    assert.equal(t3.length, 1);
    assert.equal(t3[0], 'XRANGE debate:abc:messages - +');
});

test('redisFor on a recorded turn shows the XADD with the agent id', () => {
    const rows = buildRows([msg('1', 'senatorbot', 0.5)]);
    const frames = ropeFrames(rows, SEED);
    const cmds = redisFor(frames[1], 'abc');
    assert.equal(cmds[0], 'XADD debate:abc:messages * agent_id senatorbot message "<turn text>"');
});

test('stepTurn moves by key and clamps at both ends', () => {
    assert.equal(stepTurn(3, 'ArrowRight'), 4);
    assert.equal(stepTurn(3, 'ArrowLeft'), 2);
    assert.equal(stepTurn(0, 'ArrowLeft'), 0);
    assert.equal(stepTurn(10, 'ArrowRight'), 10);
    assert.equal(stepTurn(5, 'Home'), 0);
    assert.equal(stepTurn(5, 'End'), 10);
    assert.equal(stepTurn(5, 'x'), 5);
});
