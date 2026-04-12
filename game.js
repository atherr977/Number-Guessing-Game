let max, random, attempts;

function startGame() {
  max = parseInt(document.getElementById('max-input').value);
  if (!max || max < 1) {
    alert("Enter a valid number greater than 0.");
    return;
  }
  random = Math.floor(Math.random() * max) + 1;
  attempts = 0;

  document.getElementById('hud-max').textContent = max;
  document.getElementById('hud-attempts').textContent = 0;
  document.getElementById('hint-text').textContent = 'ENTER YOUR GUESS';
  document.getElementById('progress-bar').style.width = '0%';

  show('game-screen');
  document.getElementById('guess-input').focus();
}

function makeGuess() {
  const input = document.getElementById('guess-input');
  const guess = parseInt(input.value);
  input.value = '';

  if (isNaN(guess)) return;

  attempts++;
  document.getElementById('hud-attempts').textContent = attempts;

  // Update bar: progress based on how close (logarithmic feel)
  const closeness = 1 - Math.abs(guess - random) / max;
  document.getElementById('progress-bar').style.width = (closeness * 100) + '%';

  if (guess === random) {
    showResult(true);
  } else if (guess < random) {
    document.getElementById('hint-text').textContent = 'TOO LOW — TRY HIGHER';
  } else {
    document.getElementById('hint-text').textContent = 'TOO HIGH — TRY LOWER';
  }

  document.getElementById('guess-input').focus();
}

function quitGame() {
  showResult(false);
}

function showResult(won) {
  const title = document.getElementById('result-title');
  const msg = document.getElementById('result-msg');

  if (won) {
    title.textContent = 'YOU GOT IT';
    title.className = 'result-title';
    msg.textContent = `The number was ${random}.\nYou cracked it in ${attempts} attempt${attempts !== 1 ? 's' : ''}.`;
  } else {
    title.textContent = 'GAME OVER';
    title.className = 'result-title fail';
    msg.textContent = `You quit after ${attempts} attempt${attempts !== 1 ? 's' : ''}.\nThe number was ${random}.`;
  }

  show('result-screen');
}

function resetGame() {
  document.getElementById('max-input').value = '';
  show('setup-screen');
}

function show(id) {
  document.querySelectorAll('.container').forEach(el => el.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

// Allow Enter key to submit guess
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !document.getElementById('game-screen').classList.contains('hidden')) {
    makeGuess();
  }
  if (e.key === 'Enter' && !document.getElementById('setup-screen').classList.contains('hidden')) {
    startGame();
  }
});
