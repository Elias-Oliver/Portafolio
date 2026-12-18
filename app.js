const language = document.querySelector('#lang');
const theme = document.querySelector('#theme');
const labels = document.querySelectorAll('[data-en]');
labels.forEach(el => el.dataset.es = el.textContent);
language.onclick = () => {
  const lang = document.documentElement.lang === 'es' ? 'en' : 'es';
  document.documentElement.lang = lang;
  language.textContent = lang === 'es' ? 'EN' : 'ES';
  labels.forEach(el => el.textContent = el.dataset[lang]);
};
theme.onclick = () => {
  theme.textContent = document.body.classList.toggle('light') ? '☾' : '☼';
};
