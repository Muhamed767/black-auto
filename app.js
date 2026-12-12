'use strict';

const estimate = document.querySelector('#estimate');
const carClass = document.querySelector('#car');
const total = document.querySelector('#total');
const booking = document.querySelector('#booking-form');
const dateField = document.querySelector('#date');
const timeField = document.querySelector('#time');
const bookingResult = document.querySelector('#booking-result');

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0
});

function updateEstimate() {
  const services = [...estimate.querySelectorAll('input[name="service"]:checked')];
  const basePrice = services.reduce((sum, service) => sum + Number(service.value), 0);
  total.value = services.length
    ? currency.format(basePrice * Number(carClass.value))
    : 'Выберите хотя бы одну услугу';
}

function localDateValue(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

dateField.min = localDateValue(new Date());
estimate.addEventListener('change', updateEstimate);
estimate.addEventListener('submit', event => event.preventDefault());
updateEstimate();

booking.addEventListener('input', () => {
  bookingResult.textContent = '';
});

booking.addEventListener('submit', event => {
  event.preventDefault();
  const date = new Date(`${dateField.value}T12:00:00`);
  const formattedDate = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' }).format(date);
  bookingResult.textContent = `Демо-заявка на ${formattedDate}, ${timeField.value}. Данные не отправлены.`;
});
