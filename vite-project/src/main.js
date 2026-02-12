import { renderProductDetails } from './dom-helpers';
import { fetchData, getProducts, getProductById } from './fetch-helpers'    

getProducts().then((data) => {
  if (data === null) {
    console.log("failed to load")
  } else {
    renderProductDetails(data);
  }
});

const list = document.querySelector("#products-list")

list.addEventListener('click', () => {
  const clickedLi = event.target.closest('li');
  console.log(clickedLi)
});

fetchData("https://dummyjson.com/products")