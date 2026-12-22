// Purpose: show one view at a time, chosen by the part of the address after #.
// Limitation: with JavaScript off, all views show one after another.
{
  const pages = [...document.querySelectorAll('.page')];
  const links = [...document.querySelectorAll('nav a, .menu div a')];
  const menu = document.querySelector('.menu');

  // Take the ids off, so the browser doesn't jump past the header to a view.
  pages.forEach((p) => { p.dataset.view = p.id; p.removeAttribute('id'); });

  const show = () => {
    const id = location.hash.slice(1);
    const page = pages.find((p) => p.dataset.view === id) || pages[0];
    pages.forEach((p) => p.classList.toggle('on', p === page));
    links.forEach((a) => {
      if (a.hash === '#' + page.dataset.view) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    menu.open = false;
    scrollTo(0, 0);
  };

  menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
  addEventListener('hashchange', show);
  show();
}
