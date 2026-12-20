// Menú móvil + año automático. La validación del formulario la añade Nicole en contacto.
document.querySelector('.menu-toggle')?.addEventListener('click', (e) => {
  const nav = document.querySelector('.site-nav');
  const open = nav.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
