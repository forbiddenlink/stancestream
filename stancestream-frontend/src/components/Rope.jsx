import { useRef } from 'react';
import { AGENTS } from '../utils/record.js';
import { TURN_COUNT, redisFor, stepTurn } from '../utils/rope.js';

const TICKS = [0, 0.25, 0.5, 0.75, 1];
const LETTER = { senatorbot: 'A', reformerbot: 'B' };
const SIDE = { senatorbot: 'a', reformerbot: 'b' };
const fmt = (v) => (v === undefined ? '--' : v.toFixed(1));

/**
 * The Rope: both bots on one 0 to 1 span, a drawn gap between them, and a turn
 * strip (opening, then turns 1 to 10) under it. Picking a turn slides the
 * markers there, and a stance move of more than 0.3 snaps a flag onto the rope.
 */
export default function Rope({ frames, turn, onTurn, debateId, topicName }) {
    const stripRef = useRef(null);
    const frame = frames[turn];
    const { senatorbot: a, reformerbot: b } = frame.values;
    const has = a !== undefined && b !== undefined;
    const flags = frames.filter((f) => f.shift && f.n <= turn);

    const onKey = (e) => {
        const next = stepTurn(turn, e.key);
        if (next === turn) return;
        e.preventDefault();
        onTurn(next);
        stripRef.current?.querySelector(`[data-turn="${next}"]`)?.focus();
    };

    const heading = turn === 0 ? 'Opening stances' : `Turn ${turn} of ${TURN_COUNT}`;
    const state = !has
        ? 'No opening stance is on file for this topic.'
        : frame.held
            ? `Turn ${turn} is not recorded. The rope holds the last known stances.`
            : '';

    return (
        <section className="rope" aria-label={`Stance rope for ${topicName}`}>
            <div className="score">
                {['senatorbot', 'reformerbot'].map((id) => (
                    <div key={id} className={`score-side side-${SIDE[id]}`}>
                        <span className="letter" aria-hidden="true">{LETTER[id]}</span>
                        <div>
                            <p className="score-name">{AGENTS[id].name}</p>
                            <p className="score-role">{id === 'senatorbot' ? 'Moderate US Senator' : 'Progressive Policy Advocate'}</p>
                        </div>
                        <p className="score-val">{fmt(frame.values[id])}</p>
                    </div>
                ))}
                <p className="score-turn" aria-live="polite">
                    <span className="score-turn-n">{turn}<small>/{TURN_COUNT}</small></span>
                    <span className="score-turn-l">{heading}</span>
                </p>
            </div>

            <div className={`rope-line${has ? '' : ' is-empty'}${frame.held ? ' is-held' : ''}`} aria-hidden="true">
                <span className="rope-cord" />
                {TICKS.map((t) => (
                    <span key={t} className="rope-tick" style={{ left: `${t * 100}%` }}><i>{t}</i></span>
                ))}
                {has && (
                    <span className="rope-span" style={{ left: `${Math.min(a, b) * 100}%`, width: `${Math.abs(a - b) * 100}%` }}>
                        <i>{Math.abs(a - b).toFixed(1)}</i>
                    </span>
                )}
                {flags.map((f) => (
                    <span key={f.n} className="rope-flag" style={{ left: `${f.shift.to * 100}%` }}>
                        <i>{f.n}</i>
                    </span>
                ))}
                {a !== undefined && <span className="rope-dot side-a" style={{ left: `${a * 100}%` }}>A</span>}
                {b !== undefined && <span className="rope-dot side-b" style={{ left: `${b * 100}%` }}>B</span>}
            </div>
            <p className="rope-state" role="status">{state}</p>

            <div className="strip" role="group" aria-label="Pick a turn" ref={stripRef} onKeyDown={onKey}>
                {frames.map((f) => (
                    <button
                        key={f.n}
                        type="button"
                        data-turn={f.n}
                        className={`strip-cell${f.n === turn ? ' is-on' : ''}${f.recorded ? ' is-rec' : ''}${f.moved ? ' is-moved' : ''}`}
                        aria-pressed={f.n === turn}
                        aria-label={f.n === 0 ? 'Opening stances' : `Turn ${f.n}, ${AGENTS[f.agent].name}${f.recorded ? '' : ', not recorded'}${f.moved ? ', stance moved more than 0.3' : ''}`}
                        onClick={() => onTurn(f.n)}
                    >
                        <span className="strip-n">{f.n === 0 ? 'OPEN' : f.n}</span>
                        <span className={`strip-l${f.agent ? ` side-${SIDE[f.agent]}` : ''}`} aria-hidden="true">
                            {f.agent ? LETTER[f.agent] : ''}
                        </span>
                    </button>
                ))}
            </div>

            <div className="redis" aria-label="Redis commands behind this turn">
                <p className="redis-h">Redis behind {turn === 0 ? 'the opening' : `turn ${turn}`}</p>
                <pre><code>{redisFor(frame, debateId).join('\n')}</code></pre>
            </div>
        </section>
    );
}
