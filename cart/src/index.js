import { faker } from '@faker-js/faker';
let cartItems = '';


  const items = faker.number.int({ min: 1, max: 1000 });
  cartItems += `<div>You have ${items} items in your cart</div>`;


const cartContainer = document.getElementById('dev-cart');
if (cartContainer) {
  cartContainer.innerHTML = cartItems;
}
