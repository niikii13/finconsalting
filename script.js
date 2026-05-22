const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.16 }
);
revealItems.forEach((item) => observer.observe(item));

const form = document.querySelector('.form');
const note = document.querySelector('.form__note');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const email = String(data.get('email') || '').trim();

  const phoneOk = /^\+?[\d\s()-]{10,}$/.test(phone);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || !phoneOk || !emailOk) {
    note.textContent = 'Проверьте корректность введённых данных.';
    note.style.color = '#d13e37';
    return;
  }

  note.textContent = 'Спасибо! Заявка принята, мы свяжемся с вами.';
  note.style.color = '#2c4294';
  form.reset();
});
