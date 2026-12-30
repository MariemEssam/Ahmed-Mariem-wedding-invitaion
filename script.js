// فتح الجواب
document.getElementById('seal').addEventListener('click', () => {
  document.getElementById('envelope').classList.add('open');
  document.body.classList.remove('locked');
});

// العداد التنازلي
const target = new Date(document.querySelector('.countdown').dataset.date);
function tick() {
  let t = Math.max(0, Math.floor((target - new Date()) / 1000));
  const values = { d: t / 86400, h: (t / 3600) % 24, m: (t / 60) % 60, s: t % 60 };
  for (const id in values) document.getElementById(id).textContent = Math.floor(values[id]);
}
tick();
setInterval(tick, 1000);

// ورد في أركان كل سكشن
document.querySelectorAll('main section').forEach(sec => {
  for (let i = 1; i <= 4; i++) sec.insertAdjacentHTML('beforeend', `<i class="corner c${i}"></i>`);
});

// ظهور المحتوى مع النزول (بيبدأ بعد فتح الجواب)
document.documentElement.classList.add('js');
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('show');
}), { threshold: 0.2 });
document.getElementById('seal').addEventListener('click', () => {
  setTimeout(() => document.querySelectorAll('main section').forEach(s => seen.observe(s)), 1800);
});

// ورق الورد المتساقط (غيّر 16 لعدد أكتر أو أقل)
for (let i = 0; i < 16; i++) {
  const petal = document.createElement('i');
  petal.className = 'petal';
  petal.style.left = Math.random() * 100 + '%';
  petal.style.animationDuration = 7 + Math.random() * 7 + 's';
  petal.style.animationDelay = -Math.random() * 10 + 's';
  document.body.appendChild(petal);
}
