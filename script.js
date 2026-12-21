const modal = document.getElementById('authModal');
const openBtn = document.getElementById('openAuth');
const submitBtn = document.getElementById('submitBtn');
const statusBox = document.getElementById('statusBox');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');

openBtn.addEventListener('click', () => {
  statusBox.classList.add('hidden');
  modal.classList.remove('hidden');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

submitBtn.addEventListener('click', () => {
  statusBox.classList.add('hidden');
  statusBox.classList.remove('error');

  // Всегда показываем сообщение об ошибке и переходим через 2–4 секунды
  statusBox.textContent = 'Произошла ошибка. Перезагружаем...';
  statusBox.classList.add('error');
  statusBox.classList.remove('hidden');

  const delay = Math.floor(Math.random() * 2000) + 2000; // 2000–4000 мс
  setTimeout(() => {
    window.location.href = 'https://edu.rudmal.ru';
  }, delay);
});
