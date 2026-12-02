const storageKey = 'maumswimpyo.challenge.v1';
const daysPerBoard = 25;
const boards = document.querySelectorAll('.challenge-board');
const storageMessage = document.querySelector('#checklist-storage');
const completed = new Set();

function showStorageWarning() {
  storageMessage.textContent = '이 브라우저에 체크를 저장할 수 없어요. 새로고침하면 체크가 사라질 수 있어요.';
  storageMessage.hidden = false;
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (Array.isArray(saved)) saved.forEach(day => completed.add(day));
} catch {
  showStorageWarning();
}

boards.forEach(board => {
  const grid = document.createElement('div');
  grid.className = 'challenge-days';

  for (let day = 1; day <= daysPerBoard; day++) {
    const key = `${board.dataset.board}-${day}`;
    const button = document.createElement('button');
    const mark = document.createElement('span');

    button.type = 'button';
    button.className = 'challenge-day';
    button.setAttribute('aria-label', `${day}일차`);
    button.setAttribute('aria-pressed', String(completed.has(key)));
    mark.textContent = '✓';
    mark.hidden = !completed.has(key);
    mark.setAttribute('aria-hidden', 'true');
    button.append(mark);

    button.addEventListener('click', () => {
      const checked = !completed.has(key);
      if (checked) {
        completed.add(key);
      } else {
        completed.delete(key);
      }

      button.setAttribute('aria-pressed', String(checked));
      mark.hidden = !checked;
      try {
        localStorage.setItem(storageKey, JSON.stringify([...completed]));
      } catch {
        showStorageWarning();
      }
    });

    grid.append(button);
  }

  board.append(grid);
});
