function initStartMenu() {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  const close = document.querySelector('[data-close-menu]');

  if (!burger || !menu || !close) return;

  Object.assign(menu.style, {
    display: 'none',
    opacity: 0,
    transform: 'translateX(100%)'
  });

  const animateMenu = open => {
    if (open) menu.style.display = 'block';

    menu.animate(
      [
        {
          transform: `translateX(${open ? '100%' : '0'})`,
          opacity: open ? 0 : 1
        },
        {
          transform: `translateX(${open ? '0' : '100%'})`,
          opacity: open ? 1 : 0
        }
      ],
      {
        duration: open ? 500 : 400,
        easing: open
          ? 'cubic-bezier(0.16, 1, 0.3, 1)'
          : 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards'
      }
    ).onfinish = () => {
      if (!open) {
        menu.style.display = 'none';
      }
    };
  };

  burger.addEventListener('click', () => {
    document.body.classList.add('lock-scroll');
    animateMenu(true);
  });

  close.addEventListener('click', () => {
    document.body.classList.remove('lock-scroll');
    animateMenu(false);
  });
}

document.addEventListener('DOMContentLoaded', initStartMenu);