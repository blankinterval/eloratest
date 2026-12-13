// Written by apply-settings.js from the city matching code in index.html. Don't edit by hand.
function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            dp[i][j] = a[i - 1] === b[j - 1]
                ? dp[i - 1][j - 1]
                : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
    }
    return dp[a.length][b.length];
}

function isTwinCitiesMatch(rawCity = '') {
    const cleaned = rawCity.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!cleaned) return false;
    // "Pindi" on its own means Rawalpindi, but these are different towns in other districts
    if (/\bpindi\s*(bhattian|gheb)\b/.test(cleaned)) return false;
    const compact = cleaned.replace(/\s+/g, '');

    // 1. Abbreviations, shorthand & multi-word variations
    if (/\b(isb|isl|isld|ibd|ict|rwp|rwl|rwpindi|pindi|pindy|pindii)\b/.test(cleaned)) return true;
    if (/^(isb|isl|isld|ibd|ict|rwp|rwl|pindi|pindy)$/.test(compact)) return true;
    if (/(islam\s*abad|islama\s*bad|rawal\s*pindi|twin\s*cit)/.test(cleaned)) return true;

    // 2. Common phonetic spellings & frequent keyboard typos
    if (/(islamabad|islambad|islamabd|islmabad|islamad|isalambad|isalamabad|eslamabad|islamabaad|islamaabad|isalmabad|islambd|islmabd|rawalpindi|rawalpindy|rawalpndi|rawlpindi|rwlpindi|ravalpindi|rawalpinidi|rawalpinde|rawalpind|ralpindi|rawlapindi)/.test(compact)) {
        return true;
    }

    // 3. Fuzzy typo check (<= 2 edits from "islamabad" or "rawalpindi" on words starting with i/e/s/r)
    const tokens = cleaned.split(' ');
    tokens.push(compact);
    for (const w of tokens) {
        if (w.length >= 7 && w.length <= 12) {
            if (/^[ies]/.test(w) && editDistance(w, 'islamabad') <= 2) return true;
            if (/^r/.test(w) && editDistance(w, 'rawalpindi') <= 2) return true;
        }
    }
    return false;
}

export { isTwinCitiesMatch };
