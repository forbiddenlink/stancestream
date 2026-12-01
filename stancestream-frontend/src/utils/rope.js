import { AGENT_ORDER, SHIFT_THRESHOLD } from './record.js';

// The rope is a timeline: frame 0 is the opening stances, frames 1 to 10 are the
// turns of a default debate (5 rounds, one turn per bot per round).
export const TURN_COUNT = 10;

const round6 = (v) => Math.round(v * 1e6) / 1e6;

/**
 * Eleven frames for the scrubber. `rows` come from buildRows() in record.js.
 * A turn with no recorded row holds the previous values and says so (`held`),
 * so nothing is guessed. `shift` is set only when a bot's own value moved by
 * more than SHIFT_THRESHOLD since the frame before.
 */
export function ropeFrames(rows = [], seed) {
    const open = seed && seed.senatorbot !== undefined && seed.reformerbot !== undefined;
    const frames = [{
        n: 0, agent: null, recorded: Boolean(open), held: false,
        values: open ? { ...seed } : {}, moved: false, shift: null, row: null,
    }];
    for (let n = 1; n <= TURN_COUNT; n++) {
        const prev = frames[n - 1];
        const row = rows[n - 1] || null;
        const agent = AGENT_ORDER[(n - 1) % AGENT_ORDER.length];
        const values = { ...prev.values };
        let shift = null;
        if (row && row.stance !== null && row.stance !== undefined) {
            const from = prev.values[row.agentId];
            values[row.agentId] = row.stance;
            if (from !== undefined && round6(Math.abs(row.stance - from)) > SHIFT_THRESHOLD) {
                shift = { agent: row.agentId, from, to: row.stance };
            }
        }
        frames.push({
            n, agent: row ? row.agentId : agent, recorded: Boolean(row), held: !row,
            values, moved: shift !== null, shift, row,
        });
    }
    return frames;
}

/** The Redis commands behind a frame. Key names come from index.js and server.js. */
export function redisFor(frame, debateId) {
    const stream = `debate:${debateId}:messages`;
    if (frame.n === 0) {
        return [
            'JSON.SET agent:senatorbot:profile $ { ... "stance": { ... } }',
            `XADD ${stream} * agent_id senatorbot message "<opening line>"`,
        ];
    }
    if (!frame.recorded) return [`XRANGE ${stream} - +`];
    return [`XADD ${stream} * agent_id ${frame.agent} message "<turn text>"`];
}

/** Keyboard step for the turn scrubber, clamped to 0..TURN_COUNT. */
export function stepTurn(current, key) {
    if (key === 'ArrowRight' || key === 'ArrowDown') return Math.min(TURN_COUNT, current + 1);
    if (key === 'ArrowLeft' || key === 'ArrowUp') return Math.max(0, current - 1);
    if (key === 'Home') return 0;
    if (key === 'End') return TURN_COUNT;
    return current;
}
