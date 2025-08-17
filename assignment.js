const loadAllProduct = () => {
  fetch("https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail")
    .then((res) => res.json())
    .then((data) => {
      displayProduct(data.drinks.slice(0, 10));
    });
};

const searchDrinks = () => {
  const searchText = document.getElementById("search-input").value.trim();
  if (searchText === "") {
    alert("Please enter a drink name");
    return;
  }
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchText}`)
    .then((res) => res.json())
    .then((data) => {
      const container = document.getElementById("product-container");
      container.innerHTML = "";
      if (data.drinks) {
        displayProduct(data.drinks);
      } else {
        container.innerHTML = "<h3>No drinks found</h3>";
      }
    });
};

const displayProduct = (products) => {
  const productContainer = document.getElementById("product-container");
  productContainer.innerHTML = "";

  products.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <img class="card-img" src=${product.strDrinkThumb} alt="" />
      <h5>${product.strDrink}</h5>
      <button onclick="singleProduct('${product.idDrink}')">Details</button>
      <button onclick="handleAddToCart('${product.strDrink}',1)">Add to Cart</button>
    `;
    productContainer.appendChild(div);
  });
};

let cartLimit = 7;

const handleAddToCart = (name, price) => {
  let cartCount = parseInt(document.getElementById("count").innerText);
  if (cartCount >= cartLimit) {
    alert("You can only order up to 7 drinks!");
    return;
  }

  document.getElementById("count").innerText = cartCount + 1;

  const container = document.getElementById("cart-main-container");
  const div = document.createElement("div");
  div.classList.add("cart-info");
  div.innerHTML = `
    <p>${name}</p>
    <h3 class="price">${price}</h3>
  `;
  container.appendChild(div);

  UpdateTotal();
};

const UpdateTotal = () => {
  const allPrice = document.getElementsByClassName("price");
  let count = 0;
  for (const element of allPrice) {
    count += parseFloat(element.innerText);
  }
  document.getElementById("total").innerText = count.toFixed(2);
};

const singleProduct = (id) => {
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then((res) => res.json())
    .then((data) => {
      const drink = data.drinks[0];
      const modalBody = document.getElementById("modal-body");
      modalBody.innerHTML = `
        <h2>${drink.strDrink}</h2>
        <img src="${drink.strDrinkThumb}" width="200" style="border-radius:8px;">
        <p><strong>Category:</strong> ${drink.strCategory}</p>
        <p><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
        <p><strong>Instructions:</strong> ${drink.strInstructions}</p>
      `;

      const modal = document.getElementById("modal");
      modal.style.display = "flex";  // show modal
    });
};

const closeModal = () => {
  document.getElementById("modal").style.display = "none";
};


loadAllProduct();
