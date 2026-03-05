console.log("hentet");
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

console.log("id:", id);

// const id = 1528;
const productURL = "https://kea-alt-del.dk/t7/api/products/" + id;
const productcontainer = document.querySelector("#productContainer");

function getData() {
  fetch(productURL).then((res) => res.json().then((data) => show(data)));
}

function show(data) {
  productcontainer.innerHTML = `
     <div class="produkt_grid">
            <div>
                <img src="https://kea-alt-del.dk/t7/images/webp/640/${+id}.webp" alt="produkt">
            </div>
            <div class="produkt_info">
                <h3> ${data.productdisplayname} </h3>
                <p> ${data.brandname} </p>
                <p class="price"> ${data.price} kr.</p>
                <a href="#">
                    <button>Læg i kurv</button>
                </a>
                ${data.soldout >= 1 ? `<p class="lagerstatus">Lagerstatus: ${data.soldout} på lager</p>` : `<p class="soldout">Ikke på lager</p>`}
            </div>
        </div>
  `;
}

getData();
