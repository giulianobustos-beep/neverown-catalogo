const modal = document.querySelector('.modal');
const modalImg = document.querySelector('#modal-img');
const modalName = document.querySelector('#modal-name');
const modalSize = document.querySelector('#modal-size');
const modalPrice = document.querySelector('#modal-price');
const modalWa = document.querySelector('#modal-wa');

// REEMPLAZÁ ESTE NÚMERO POR TU WHATSAPP, con código de país y sin + ni espacios.
const WHATSAPP = '5491123450764';

document.querySelectorAll('.product').forEach(card => {
  card.querySelector('.product-image').addEventListener('click', () => {
    const name = card.dataset.name;
    const size = card.dataset.size;
    const price = card.dataset.price;
    const image = card.dataset.image;
    modalImg.src = image;
    modalImg.alt = name;
    modalName.textContent = name;
    modalSize.textContent = 'TALLE ' + size;
    modalPrice.textContent = price;
    modalWa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola NeverOwn, quiero consultar por ' + name + ' — talle ' + size)}`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelector('.close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.product').forEach(card => {
      card.style.display = filter === 'todos' || card.dataset.category === filter ? '' : 'none';
    });
  });
});
