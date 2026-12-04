// shots.js — Word Morph: deterministic screenshot scenes behind ?shot=start|play|end.
// One clear job: stage a real game state for a screenshot, nothing else.
// Each scene plays the real rules forward from a fixed pair (STONE -> SHORE, shortest
// path STONE -> STORE -> SHORE), so a screenshot is what a short game really looks like
// and the same seed always gives the same frame. No fabricated images.
(function (root) {
  'use strict';
  function fixedRound(Game, words, config) {
    var round = Game.newRound('easy', words, config);
    round.start = 'stone'; round.target = 'shore'; round.optimal = 2;
    round.current = 'stone'; round.chain = ['stone'];
    round.movesUsed = 0; round.movesAllowed = 6;
    round.wildUsed = false; round.hintsUsed = 0; round.score = 0;
    round.status = 'playing'; round.bonus = null;
    round.feedback = 'Change one letter to make a new word. Reach SHORE!';
    return round;
  }
  // Returns the staged round for the named scene (start, play or end; anything else is start).
  function stageShot(name, Game, words, config) {
    var round = fixedRound(Game, words, config);
    if (name === 'play') {
      Game.applyMove(round, 'store', words, config);
    } else if (name === 'end') {
      Game.applyMove(round, 'store', words, config);
      Game.applyMove(round, 'shore', words, config);
    }
    return round;
  }
  root.WordMorphShots = { stageShot: stageShot };
})(typeof window !== 'undefined' ? window : globalThis);
