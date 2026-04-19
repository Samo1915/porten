{/* <form id="calc-form">
   <label>
      min price:
      <input type="number" id="num1" required />
   </label>

   <label>
      max price:
      <input type="number" id="num2" required />
   </label>

   <button type="submit">filter</button>
</form> */}
import { data } from './data.js';
import { renderCollectionProducts, filterByPrice, filterByCategory } from './script.js';

const form = document.getElementById('calc-form');

// Function for filter
form.addEventListener('submit', (event) => {
   event.preventDefault();
   const minPrice = document.getElementById('num1');
   const maxPrice = document.getElementById('num2');
   const category = document.getElementById('category');

   const byPrice = filterByPrice(data, minPrice.value, maxPrice.value);
   console.log(byPrice);
   console.log(category.value);
   const filteredResults = filterByCategory(byPrice, category.value);

   console.log(filteredResults);
   renderCollectionProducts(filteredResults, category.value);
});

form.addEventListener('reset', () => {
   renderCollectionProducts(data, 'all');
});