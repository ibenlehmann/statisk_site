const listURL = "https://kea-alt-del.dk/t7/api/products?limit=20";
const listContainer = document.querySelector(".product-gallery");

function getProducts() {
  fetch(listURL).then((res) =>
    res.json().then((products) => showProducts(products)),
  );
}

function showProducts(products) {
  // Start med tom container
  listContainer.innerHTML = "";

  // products er et array af objekter
  products.forEach((product) => {
    listContainer.innerHTML += `

        <article class="product">
            <span class="udsolgt">Udsolgt</span>
            <span class="deal">Tilbud</span>
            <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="Produkt 1" />
            <h3>${product.productdisplayname}</h3>
            <p>${product.brandname}</p>
            <p class="price">${product.price} kr.</p>
            <p></p>
            <a href="product.html">
                <button>Læs mere</button>
             </a>
        </article>
    `;
  });
}

getProducts();
