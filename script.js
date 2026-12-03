const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

const form = document.getElementById('form');
const status = document.getElementById('status');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('input,textarea').forEach(f => {
    const valid = f.value.trim() && f.checkValidity();
    f.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  status.classList.toggle('err', !ok);
  status.textContent = ok
    ? 'تم استلام النموذج للتجربة فقط. لم تُرسل أي بيانات.'
    : 'يرجى تعبئة جميع الحقول بشكل صحيح.';
  if (ok) form.reset();
});
