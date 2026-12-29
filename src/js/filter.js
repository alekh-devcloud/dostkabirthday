const SPLIT_REGEX = /[\s,.;:!?()[\]{}"'`~@#$%^&*+=\-_|\\/<>]+/;

function toWords(text) {
    return text.toLowerCase().split(SPLIT_REGEX).filter(Boolean);
}

function squash(words) {
    return words.map((word) => word.replace(/(.)\1+/g, '$1'));
}

function containsBlockedText(text, isNameField = false) {
    const words = toWords(text);
    if (!words.length) return false;

    const variants = [words, squash(words)];
    const blocked = isNameField ? BLOCKED_WORDS.concat(RELATIVE_WORDS) : BLOCKED_WORDS;

    if (variants.some((list) => list.some((word) => blocked.includes(word)))) return true;

    return BLOCKED_PHRASES.some((phrase) => {
        const parts = toWords(phrase);
        return [parts, squash(parts)].some((p) =>
            variants.some((list) => ` ${list.join(' ')} `.includes(` ${p.join(' ')} `))
        );
    });
}
