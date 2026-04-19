import { data } from "./data.js";
// 1. В результаті виконная цієї функції ми повинні отримати відфільтровані годинники по категорії .
// 2. Ми повинні використати filterByCategory в  renderPremiumCart, щоб логіка, яка є на даний час по виводу цих годинників не зломалася.
// 3. Використати цю ж функцію в forms.js. 
// 4. Результат ми можемо отримати в submit тільки після виконання filterByCategory і filterByPrice.


// ========= FILTER =========

export function filterByPrice(products, minPrice, maxPrice) {
   // const filterArray = array.filter((elem) => {
   //    if (elem.price >= minPrice && elem.price <= maxPrice) {
   //       return true;
   //    }

   // });
   // return filterArray;
   // or
   return products.filter((elem) => (elem.price >= minPrice && elem.price <= maxPrice));
}

export function filterByCategory(products, type="all") {
   if(type === 'all') return products;

   return products.filter(elem => {
      if (type === 'premium') {

         return elem.premium;
      } else {
         return !elem.premium;
      }
   });
}

// ==================

function renderCard(cards, parentElement) {
   const result = cards.map((elem) =>
      `
         <li class="watches" data-id=${elem.id}>
            <img data-v-c91ac8e8="" alt="${elem.name}" src=${elem.url} loading="lazy" />
            <p>${elem.name}</p>
            <p class="price">${elem.price} $</p>
         </li>
      `).join('');
      parentElement.innerHTML = result;
}

// ========= Render premium product =========
function renderPremiumCart(products, type = 'premium') {
   const premium = document.getElementById("premiumWatches");
   const filteredByCategory = filterByCategory(products, type);

   renderCard(filteredByCategory, premium);
}
// ==================

// ========= Render ALL product =========
export function renderCollectionProducts(products, type = 'all') {
   const collection = document.getElementById("catalogOfWatch");
   const filteredProducts = filterByCategory(products, type);

   renderCard(filteredProducts, collection);
}
// ==================

renderCollectionProducts(data, 'all');
renderPremiumCart(data, 'premium');