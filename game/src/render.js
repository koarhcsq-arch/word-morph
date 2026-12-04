// render.js — Word Morph: all DOM rendering, keyboard and mouse input.
// One clear job: show the game. No word validation, no scoring.
(function (root) {
  'use strict';
  function el(id) { return document.getElementById(id); }
  function tiles(word, cls) {
    return word.split('').map(function (ch) {
      return '<span class="tile ' + (cls || '') + '">' + ch.toUpperCase() + '</span>';
    }).join('');
  }
  function render(round, words, config) {
    var diff = config.DIFFICULTY[round.difficulty];
    el('difficultyLabel').textContent = 'Difficulty: ' + diff.label +
      '  •  Target is ' + round.optimal + ' steps away  •  ' + round.movesAllowed + ' moves';
    el('startTiles').innerHTML = tiles(round.start, 'start');
    el('targetTiles').innerHTML = tiles(round.target, 'target');
    el('currentTiles').innerHTML = tiles(round.current, 'current');
    el('chain').innerHTML = round.chain.map(function (w, i) {
      return '<span class="chain-word' + (i === round.chain.length - 1 ? ' now' : '') + '">' + w.toUpperCase() + '</span>';
    }).join('<span class="chain-arrow">→</span>');
    el('moves').textContent = 'Moves: ' + round.movesUsed + ' / ' + round.movesAllowed +
      '  •  Left: ' + Math.max(0, round.movesAllowed - round.movesUsed);
    el('score').textContent = 'Score: ' + round.score;
    el('feedback').textContent = round.feedback;
    el('feedback').className = 'feedback ' + (round.status === 'won' ? 'good' : round.status === 'lost' ? 'bad' : '');
    var wildBtn = el('wildBtn');
    wildBtn.disabled = round.wildUsed || round.status !== 'playing';
    wildBtn.textContent = round.wildUsed ? 'Wild Move used' : 'Wild Move: change 2 letters (once)';
    el('hintBtn').disabled = round.status !== 'playing';
    el('submitBtn').disabled = round.status !== 'playing';
    el('guessInput').disabled = round.status !== 'playing';
    el('endPanel').style.display = round.status === 'playing' ? 'none' : 'block';
    if (round.status !== 'playing') {
      el('endTitle').textContent = round.status === 'won' ? 'You did it!' : 'Out of moves';
      el('endText').textContent = round.feedback;
    }
    renderBonus(round);
  }
  function renderBonus(round) {
    var box = el('bonusBox');
    if (!round.bonus) { box.style.display = 'none'; return; }
    box.style.display = 'block';
    var b = round.bonus;
    el('bonusPattern').innerHTML = b.pattern.split('').map(function (ch) {
      return '<span class="tile bonus">' + (ch === '_' ? '?' : ch.toUpperCase()) + '</span>';
    }).join('');
    el('bonusText').textContent = b.done
      ? (b.points ? 'Bonus won! +' + b.points + ' points.' : 'Bonus round over.')
      : 'Wild Letter bonus: pick ONE letter for the ? to make a real word. ' + (b.maxAttempts - b.attempts) + ' tries left.';
    el('bonusInput').disabled = b.done;
    el('bonusBtn').disabled = b.done;
  }
  function buildKeyboard(onLetter, onBack, onEnter) {
    var rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
    var kb = el('keyboard');
    kb.innerHTML = '';
    rows.forEach(function (row, ri) {
      var div = document.createElement('div');
      div.className = 'kb-row';
      row.split('').forEach(function (ch) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'kb-key'; b.textContent = ch;
        b.addEventListener('click', function () { onLetter(ch.toLowerCase()); });
        div.appendChild(b);
      });
      if (ri === 2) {
        var back = document.createElement('button');
        back.type = 'button'; back.className = 'kb-key wide'; back.textContent = '⌫';
        back.addEventListener('click', onBack);
        div.appendChild(back);
        var enter = document.createElement('button');
        enter.type = 'button'; enter.className = 'kb-key wide'; enter.textContent = 'Enter';
        enter.addEventListener('click', onEnter);
        div.appendChild(enter);
      }
      kb.appendChild(div);
    });
  }
  root.WordMorphRender = { render: render, buildKeyboard: buildKeyboard, tiles: tiles };
})(typeof window !== 'undefined' ? window : globalThis);
