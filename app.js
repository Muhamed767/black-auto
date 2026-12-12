'use strict';

const categoryButtons = [...document.querySelectorAll('[data-filter]')];
const serviceCards = [...document.querySelectorAll('[data-category]')];

function filterServices(category) {
  categoryButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });

  serviceCards.forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
}

categoryButtons.forEach(button => {
  button.addEventListener('click', () => filterServices(button.dataset.filter));
});

const estimate = document.querySelector('#estimate');
const carClass = document.querySelector('#car');
const total = document.querySelector('#total');
const contact = document.querySelector('#send-estimate');
const telegram = 'https://t.me/Prog767';

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0
});

function updateEstimate() {
  const services = [...estimate.querySelectorAll('input[name="service"]:checked')];
  if (!services.length) {
    total.value = 'Выберите услуги';
    contact.href = telegram;
    return;
  }

  const basePrice = services.reduce((sum, service) => sum + Number(service.value), 0);
  const sum = currency.format(basePrice * Number(carClass.value));
  const names = services.map(service => service.closest('label').textContent.trim());
  const message = [
    'Здравствуйте! Хочу уточнить стоимость детейлинга.',
    `Автомобиль: ${carClass.selectedOptions[0].textContent}.`,
    `Услуги: ${names.join(', ')}.`,
    `Расчёт на сайте: ${sum}.`
  ].join('\n');

  total.value = `от ${sum}`;
  contact.href = `${telegram}?text=${encodeURIComponent(message)}`;
}

estimate.addEventListener('change', updateEstimate);
estimate.addEventListener('submit', event => event.preventDefault());

document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    const field = document.getElementById(button.dataset.service);
    field.checked = true;
    updateEstimate();
    document.querySelector('#calculator').scrollIntoView();
    field.focus({ preventScroll: true });
  });
});

updateEstimate();
