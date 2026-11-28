// Debate topics come from API callers. They are untrusted text, so they are
// normalized here and sent only as quoted data in the user message, never
// interpolated into the system prompt.
export const MAX_TOPIC_LENGTH = 200;

export function sanitizeTopic(topic) {
    return String(topic ?? '')
        // eslint-disable-next-line no-control-regex
        .replace(/[\u0000-\u001f\u007f]+/g, ' ')
        .replace(/["`]/g, "'")
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, MAX_TOPIC_LENGTH);
}
