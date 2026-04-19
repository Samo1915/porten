import { data } from "./data.js";
const currency = document.getElementById('currency');

const exchange = async function (currentAmount, fromCurrency, toCurrency) {

   //   try {
   //    const response = await fetch('./currency.json');
   //    const data = await response.json();
   //    if (!data.rates.EUR) {
   //       throw new Error("помилка");
   //    }
   //    alert(currentAmount / data.rates[fromCurrency] * data.rates[toCurrency]);
   //   } catch (error) {

   //   } finally{

   //   }

   return fetch('./currency.json')
      .then(response => response.json())
      .then(currencyData => {
         if (fromCurrency === "USD") {
            // console.log(currentAmount * currencyData.rates[toCurrency]);
            return currentAmount * currencyData.rates[toCurrency];
         } else {
            return currentAmount / currencyData.rates[fromCurrency] * currencyData.rates[toCurrency];
         }
      }).catch(error => {
         console.dir(error);
      })
}

function changePrice() {
   data.forEach((elem) => {
      exchange(elem.price, "USD", currency.value).then(result => {
         // Якщо долар - не змінюємо
         const el = document.querySelectorAll(`[data-id='${elem.id}']`);
         console.log(currency);
         return el.forEach(item => {
            console.log(item);
            const priceElement = item.querySelector('.price');
            priceElement.textContent = `${result} ${currency.value}`;
         });
      })
   })
}
changePrice();
const currentPrice = currency.addEventListener("change", () => {
   console.log("2");
   changePrice();
})
console.log("2");