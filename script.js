// Снежинки
(function createSnowflakes() {
  const container = document.getElementById('snowflakes');
  const symbols = ['❄', '❅', '❆'];
  const count = 40;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'snowflake';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (10 + Math.random() * 14) + 'px';
    el.style.animationDuration = (6 + Math.random() * 10) + 's';
    el.style.animationDelay = (Math.random() * 10) + 's';
    el.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
    container.appendChild(el);
  }
})();

// Модальное окно входа
const modal = document.getElementById('authModal');
const openBtn = document.getElementById('openAuth');
const submitBtn = document.getElementById('submitBtn');
const statusBox = document.getElementById('statusBox');

openBtn.addEventListener('click', () => {
  statusBox.classList.add('hidden');
  modal.classList.remove('hidden');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

submitBtn.addEventListener('click', () => {
  const login = document.getElementById('login').value.trim();
  const password = document.getElementById('password').value;

  statusBox.classList.add('hidden');
  statusBox.classList.remove('error', 'success');

  if (!login || !password) {
    statusBox.textContent = 'Заполните все поля';
    statusBox.classList.add('error');
    statusBox.classList.remove('hidden');
    return;
  }

  // Локальная демонстрационная проверка (без отправки данных вовне и без сохранения на диск).
  if (login === 'TimaFriend20132511' && password.length >= 8) {
    statusBox.textContent = 'Демо-режим: вход выполнен локально';
    statusBox.classList.add('success');
  } else {
    statusBox.textContent = 'Неверный логин или пароль';
    statusBox.classList.add('error');
  }
  statusBox.classList.remove('hidden');
});
