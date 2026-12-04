// main.js — Word Morph: start-up and wiring only.
// One clear job: connect config + words + game logic + rendering to the page.
(function () {
  'use strict';
  var words = window.WordMorphWords;
  var config = window.WordMorphConfig;
  var Game = window.WordMorphGame;
  var Render = window.WordMorphRender;

  var difficulty = 'medium';
  var round = Game.newRound(difficulty, words, config);
  var timer = null;
  var seconds = 0;

  function $(id) { return document.getElementById(id); }
  function startTimer() {
    clearInterval(timer); seconds = 0;
    $('timer').textContent = 'Time: 0:00';
    timer = setInterval(function () {
      seconds++;
      $('timer').textContent = 'Time: ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    }, 1000);
  }
  function refresh() { Render.render(round, words, config); }
  function newRound(diff) {
    difficulty = diff || difficulty;
    round = Game.newRound(difficulty, words, config);
    $('guessInput').value = '';
    $('bonusInput').value = '';
    document.querySelectorAll('.diff-btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.diff === difficulty);
    });
    startTimer();
    refresh();
    $('guessInput').focus();
  }
  function submitGuess() {
    var guess = $('guessInput').value;
    var res = Game.applyMove(round, guess, words, config);
    $('guessInput').value = '';
    if (round.status !== 'playing') clearInterval(timer);
    refresh();
    if (!res.ok) $('guessInput').focus();
  }
  function init() {
    document.querySelectorAll('.diff-btn').forEach(function (b) {
      b.addEventListener('click', function () { newRound(b.dataset.diff); });
    });
    $('submitBtn').addEventListener('click', submitGuess);
    $('guessInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') submitGuess();
    });
    $('hintBtn').addEventListener('click', function () {
      var h = Game.hint(round, words);
      if (h) $('guessInput').value = h;
      refresh();
    });
    $('wildBtn').addEventListener('click', function () {
      round.feedback = 'Wild Move armed: your next guess may change 2 letters. (It is used only if the guess really changes 2.)';
      refresh();
      $('guessInput').focus();
    });
    $('newRoundBtn').addEventListener('click', function () { newRound(); });
    $('playAgainBtn').addEventListener('click', function () { newRound(); });
    $('bonusBtn').addEventListener('click', function () {
      Game.playBonus(round, $('bonusInput').value, words, config);
      $('bonusInput').value = '';
      refresh();
    });
    $('bonusInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { Game.playBonus(round, $('bonusInput').value, words, config); $('bonusInput').value = ''; refresh(); }
    });
    Render.buildKeyboard(
      function (ch) { if (round.status === 'playing') { var inp = $('guessInput'); if (inp.value.length < 5) inp.value += ch; inp.focus(); } },
      function () { var inp = $('guessInput'); inp.value = inp.value.slice(0, -1); inp.focus(); },
      submitGuess
    );
    newRound('medium');
    // Screenshot scenes: ?shot=start|play|end stages a real game state (see shots.js).
    // Used only to take the entry's 3 screenshots in a desktop browser.
    try {
      var shot = new URLSearchParams(window.location.search).get('shot');
      if (shot) {
        clearInterval(timer);
        round = window.WordMorphShots.stageShot(shot, Game, words, config);
        if (round.status !== 'playing') { $('timer').textContent = 'Time: 0:42'; }
        refresh();
      }
    } catch (e) { /* no URL in some contexts: play normally */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
