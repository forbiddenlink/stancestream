import { useMemo, useState } from 'react';
import { BASE_DEBATE_TOPICS } from '../data/debateTopics';
import Rope from '../components/Rope';
import { ropeFrames, TURN_COUNT } from '../utils/rope.js';
import './home.css';
import './rope.css';

// Facts below come from the repo, not from a live debate:
// - agents, roles and opening stances: ../index.js and ../addReformer.js (agent:*:profile seeds)
// - the opening line: ../index.js (seed message on stream debate:climatebill2025:messages)
// - rounds: runDebateRounds() in ../server.js defaults to 5; each round is one turn per agent
// - shift threshold: keyMoments.js flags a stance flip when the change is more than 0.3
const SENATOR = 'SenatorBot';
const ROUNDS = 5;
const SHIFT_THRESHOLD = 0.3;

// Stance values stored on the seeded agent profiles. Only these two keys exist.
const SEED_STANCE = {
    climate_policy: { senatorbot: 0.4, reformerbot: 0.9 },
};
const SEED_LINE = 'We must balance environmental protection with economic growth.';

// The seed debate id is the one index.js writes to; other topics have no recorded id.
const SEED_DEBATE_ID = 'climatebill2025';

const NO_ROWS = [];

export default function Home({ rows = NO_ROWS }) {
    const [topicId, setTopicId] = useState('climate');
    const [turn, setTurn] = useState(0);
    const topic = BASE_DEBATE_TOPICS.find((t) => t.id === topicId);
    const seed = SEED_STANCE[topic.stanceKey];
    const hasSeedLine = topic.stanceKey === 'climate_policy';
    const debateId = hasSeedLine ? SEED_DEBATE_ID : '<debate id>';
    const frames = useMemo(() => ropeFrames(rows, seed), [rows, seed]);
    const frame = frames[turn];
    // entries that exist: the seed line (turn 0, climate only) and any recorded turns
    const entries = frames.filter((f) => (f.n === 0 ? hasSeedLine : f.recorded));
    const arenaHref = `/arena?topic=${topic.id}`;

    return (
        <div className="home">
            <header className="home-nav">
                <a className="home-brand" href="/">StanceStream</a>
                <nav aria-label="Site">
                    <a href="/arena">Arena</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                </nav>
            </header>

            <main id="main">
                <section className="home-head" aria-labelledby="home-title">
                    <h1 id="home-title">Two bots argue. The rope shows who moves.</h1>
                    <p className="home-lede">
                        {SENATOR} and ReformerBot take opposite sides of a topic and argue it in turns, {ROUNDS} rounds
                        by default. Each bot&rsquo;s stance on a scale of 0 to 1 is tracked turn by turn.
                    </p>
                </section>

                <fieldset className="topic-pick">
                    <legend className="sr-only">Choose the topic for the record</legend>
                    <div className="topic-list">
                        {BASE_DEBATE_TOPICS.map((t) => (
                            <label key={t.id} className={t.id === topicId ? 'is-on' : ''}>
                                <input
                                    type="radio"
                                    name="topic"
                                    value={t.id}
                                    checked={t.id === topicId}
                                    onChange={() => { setTopicId(t.id); setTurn(0); }}
                                />
                                <span>{t.name}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <Rope frames={frames} turn={turn} onTurn={setTurn} debateId={debateId} topicName={topic.name} />

                <section className="record" aria-labelledby="record-title">
                    <div className="record-head">
                        <h2 id="record-title">{topic.name}</h2>
                        <p>
                            {topic.description}. A flag on the rope means a bot&rsquo;s stance moved by more than{' '}
                            {SHIFT_THRESHOLD} between turns.
                        </p>
                    </div>

                    <div className="benches">
                        <h3 className="bench-h side-a"><span className="letter" aria-hidden="true">A</span>{SENATOR}</h3>
                        <h3 className="bench-h side-b"><span className="letter" aria-hidden="true">B</span>ReformerBot</h3>
                        {entries.map((f) => (
                            <article
                                key={f.n}
                                className={`bench-turn side-${f.agent === 'reformerbot' ? 'b' : 'a'}${f.n === turn ? ' is-on' : ''}`}
                            >
                                <p className="bench-n">{f.n === 0 ? 'Opening' : `Turn ${f.n}`}</p>
                                <p className="bench-text">{f.n === 0 ? SEED_LINE : f.row.text}</p>
                                {f.n === 0 && <p className="bench-note">Opening line set in the demo. Not a debate turn.</p>}
                            </article>
                        ))}
                    </div>

                    <div className="none">
                        <p>
                            <strong>No debate recorded yet.</strong>{' '}
                            {frame.n > 0 && !frame.recorded
                                ? `Turn ${frame.n} is not recorded. `
                                : ''}
                            Turns 1 to {TURN_COUNT} appear here when a debate runs.
                        </p>
                        <a className="open-arena" href={arenaHref}>
                            Run a debate<span aria-hidden="true"> &rarr;</span>
                        </a>
                    </div>
                </section>
            </main>

            <footer className="home-foot">
                <a href="/arena">Arena</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
                <a href="/privacy-policy">Privacy policy</a>
            </footer>
        </div>
    );
}
