// config.js — Word Morph: difficulty settings and round rules.
// One clear job: constants only, no DOM, no game state.
(function (root) {
  'use strict';
  var CONFIG = {
    WORD_LENGTH: 5,
    DIFFICULTY: {
      easy:   { label: 'Easy',   distance: 2, bonusMoves: 4, hintCost: 25 },
      medium: { label: 'Medium', distance: 3, bonusMoves: 3, hintCost: 50 },
      hard:   { label: 'Hard',   distance: 4, bonusMoves: 2, hintCost: 75 }
    },
    BASE_WIN_SCORE: 500,
    PER_MOVE_LEFT: 100,
    WILD_UNUSED_BONUS: 150,
    TIME_BONUS_MAX: 200,
    TIME_BONUS_SECONDS: 120,
    BONUS_ROUND_POINTS: 200
  };
  root.WordMorphConfig = CONFIG;
})(typeof window !== 'undefined' ? window : globalThis);
