import { faker } from '@faker-js/faker';
let products = '';

for (let i = 0; i < 5; i++) {
  const name = faker.commerce.productName();
  products += `<div>${name}</div>`;
}

const productsContainer = document.getElementById('dev-products');
if (productsContainer) {
  productsContainer.innerHTML = products;
}
