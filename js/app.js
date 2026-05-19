function initSwitch() {
  const cards = document.querySelectorAll('.js-card');

  cards.forEach(card => {
    const image = card.querySelector('.js-image-car');
    const source = card.querySelector('.js-source');
    const selects = card.querySelectorAll('.js-select');

    let current = 0;

    function changeCar(index) {
      current = index;

      const webp = selects[current].dataset.webp;
      const img = selects[current].dataset.img;

      source.srcset = webp;
      image.src = img;

      selects.forEach(btn => {
        btn.classList.remove('active');
      });

      selects[current].classList.add('active');
    }

    selects.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        changeCar(index);
      });
    });

    image.addEventListener('click', () => {
      current++;

      if (current >= selects.length) {
        current = 0;
      }

      changeCar(current);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSwitch();
  Fancybox.bind("[data-fancybox]");
});