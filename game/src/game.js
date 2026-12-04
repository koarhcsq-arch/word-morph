// game.js — Word Morph: round state, move validation, scoring, wild + bonus rounds.
// One clear job: game logic only. No DOM, no rendering.
// Rules (shown in the game itself):
//  - Change exactly ONE letter per move to make a new valid 5-letter word.
//  - No repeats. Reach the target before you run out of moves.
//  - Wild Move (once per round): change TWO letters in one move.
//  - Hint: reveals one word on the shortest path, and costs points.
(function (root) {
  'use strict';
  function newRound(difficultyKey, words, config) {
    var diff = config.DIFFICULTY[difficultyKey] || config.DIFFICULTY.medium;
    var pair = words.pickPair(diff.distance, Math.random);
    if (!pair) pair = { start: 'stone', target: 'shore', optimal: 2 };
    var movesAllowed = pair.optimal + diff.bonusMoves;
    return {
      difficulty: difficultyKey,
      start: pair.start, target: pair.target, optimal: pair.optimal,
      current: pair.start, chain: [pair.start],
      movesUsed: 0, movesAllowed: movesAllowed,
      wildUsed: false, hintsUsed: 0,
      score: 0, status: 'playing', // playing | won | lost
      startedAt: Date.now(), endedAt: null,
      feedback: 'Change one letter to make a new word. Reach ' + pair.target.toUpperCase() + '!',
      bonus: null
    };
  }
  // Validate a proposed move. Returns {ok, reason} — readable feedback is the point.
  function validateMove(round, word, words) {
    word = (word || '').toLowerCase().trim();
    if (word.length !== 5) return { ok: false, reason: 'That is not 5 letters long.' };
    if (!/^[a-z]{5}$/.test(word)) return { ok: false, reason: 'Use letters A–Z only.' };
    if (word === round.current) return { ok: false, reason: 'That is the word you are already on.' };
    if (round.chain.indexOf(word) !== -1) return { ok: false, reason: 'You already used ' + word.toUpperCase() + ' in this chain.' };
    if (!words.isWord(word)) return { ok: false, reason: word.toUpperCase() + ' is not in the word list. Try a real word.' };
    var d = words.differsBy(round.current, word);
    if (d === 1) return { ok: true, wild: false };
    if (d === 2 && !round.wildUsed) return { ok: true, wild: true, reason: 'Wild Move! Two letters changed at once.' };
    if (d === 2) return { ok: false, reason: 'That changes 2 letters. Only 1 per move — your Wild Move is already used.' };
    return { ok: false, reason: 'That changes ' + d + ' letters. Change exactly 1 letter per move.' };
  }
  function applyMove(round, word, words, config) {
    var v = validateMove(round, word, words);
    if (!v.ok) { round.feedback = v.reason; return { ok: false, reason: v.reason }; }
    word = word.toLowerCase();
    if (v.wild) round.wildUsed = true;
    round.chain.push(word);
    round.current = word;
    round.movesUsed++;
    if (word === round.target) {
      round.status = 'won';
      round.endedAt = Date.now();
      var elapsed = Math.max(0, Math.round((round.endedAt - round.startedAt) / 1000));
      var timeBonus = Math.max(0, config.TIME_BONUS_MAX - Math.max(0, elapsed - 30));
      timeBonus = Math.min(config.TIME_BONUS_MAX, Math.max(0, config.TIME_BONUS_MAX - Math.floor(elapsed / 2)));
      var movesLeft = round.movesAllowed - round.movesUsed;
      round.score = config.BASE_WIN_SCORE + movesLeft * config.PER_MOVE_LEFT
        + timeBonus + (round.wildUsed ? 0 : config.WILD_UNUSED_BONUS)
        - round.hintsUsed * 50;
      round.feedback = 'You reached ' + round.target.toUpperCase() + ' in ' + round.movesUsed +
        ' moves! Score ' + round.score + '. Now try the Wild Letter bonus round.';
      startBonus(round, words);
      return { ok: true, won: true, wild: !!v.wild };
    }
    if (round.movesUsed >= round.movesAllowed) {
      round.status = 'lost';
      round.endedAt = Date.now();
      var path = words.shortestPath(round.start, round.target) || [];
      round.feedback = 'Out of moves! One shortest path was: ' + path.map(function (w) { return w.toUpperCase(); }).join(' → ') + '.';
      return { ok: true, lost: true };
    }
    round.feedback = (v.wild ? 'Wild Move! ' : 'Nice! ') + word.toUpperCase() +
      ' is a real word. ' + (round.movesAllowed - round.movesUsed) + ' moves left.';
    return { ok: true, wild: !!v.wild };
  }
  function hint(round, words) {
    if (round.status !== 'playing') return null;
    var path = words.shortestPath(round.current, round.target);
    if (!path || path.length < 2) return null;
    round.hintsUsed++;
    round.feedback = 'Hint: try ' + path[1].toUpperCase() + ' next. (Hints cost 50 points each.)';
    return path[1];
  }
  // Bonus round: a pattern with one wild slot, e.g. S _ A R E. Fill it to make a word.
  function startBonus(round, words) {
    var candidates = words.WORDS.filter(function (w) { return w[0] !== round.target[0]; });
    var base = candidates[Math.floor(Math.random() * candidates.length)] || 'share';
    var slot = Math.floor(Math.random() * 5);
    var pattern = base.split('');
    pattern[slot] = '_';
    round.bonus = { pattern: pattern.join(''), slot: slot, answer: base, attempts: 0, maxAttempts: 3, done: false, points: 0 };
  }
  function playBonus(round, letter, words, config) {
    var b = round.bonus;
    if (!b || b.done) return { ok: false, reason: 'No bonus round is open.' };
    letter = (letter || '').toLowerCase();
    if (!/^[a-z]$/.test(letter)) return { ok: false, reason: 'Pick one letter A–Z for the wild slot.' };
    b.attempts++;
    var guess = b.pattern.split('');
    guess[b.slot] = letter;
    var word = guess.join('');
    if (words.isWord(word)) {
      b.done = true;
      b.points = config.BONUS_ROUND_POINTS;
      round.score += b.points;
      round.feedback = 'Bonus! ' + word.toUpperCase() + ' is a real word — +' + b.points + ' points. Total score ' + round.score + '.';
      return { ok: true, won: true, word: word };
    }
    if (b.attempts >= b.maxAttempts) {
      b.done = true;
      round.feedback = 'Bonus round over. The pattern was from ' + b.answer.toUpperCase() + '. Total score ' + round.score + '.';
      return { ok: true, lost: true };
    }
    round.feedback = word.toUpperCase() + ' is not a word. ' + (b.maxAttempts - b.attempts) + ' bonus tries left.';
    return { ok: false, reason: round.feedback };
  }
  root.WordMorphGame = {
    newRound: newRound, validateMove: validateMove, applyMove: applyMove,
    hint: hint, playBonus: playBonus
  };
})(typeof window !== 'undefined' ? window : globalThis);
