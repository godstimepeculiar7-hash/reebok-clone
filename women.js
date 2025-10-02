import { products } from "./products.js";
import { cart } from "./cart.js";
import { addToCart } from "./cart.js";
document.querySelector('#home').addEventListener('click', () => {
  window.location.href = 'index.html';
})
let productsHTML = '';

products.forEach((product) => {
  productsHTML += `
      <div class="product-inner">
      <img src="${product.image}" alt="">
    <div class="name">${product.name}</div>
    <div class="rating">
      <img src="ratings/rating-${product.rating.stars * 10}.png" alt="" class="rating-image">
      <div class="count">${product.rating.count}</div>
    </div>
    <div class="price-cent">$${(product.priceCents / 100).toFixed(2)}</div>
    <div class="add-to-cart js-add-to-cart" data-product-id="${product.id}">Add to Cart</div>
    </div>

  `
})
document.querySelector('.js-product').innerHTML = productsHTML;

function updateCartQuantity () {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  })
  document.querySelector('#notification').innerHTML = cartQuantity;
}

document.querySelectorAll('.js-add-to-cart')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const { productId } = button.dataset
      addToCart(productId);
      updateCartQuantity();
    });
  });
