
// Step-1 => Select the HTML Elements

const productContaine = document.getElementById("product-container");
const loading = document.getElementById("loading");
const error = document.getElementById("error");


// Step-2 => Create Async Function

const fetchProducts = async () => {

    try {

        // Step-3 => Fetch API Data

        const response = await fetch("https://fakestoreapi.com/products");


        // Step-4 => Check Response

        if (!response.ok) {
            throw new Error("Failed to fetch Data");
        }


        // Step-5 => Convert JSON Data

        const product = await response.json();


        // Step-6 => Hide Loading Message

        loading.style.display = "none";


        // Step-7 => Loop Through Products

        product.forEach((product) => {


            // Step-8 => Create HTML Element

            const card = document.createElement("div");

            card.classList.add("card", "col-12", "col-sm-6", "col-lg-3");


            // Step-9 => Add Product Data

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">

                <h3>${product.title}</h3>

                <div class="categoty">
                    ${product.category}
                </div>

                <p>${product.description}</p>

                <div class="price">
                    ${product.price}
                </div>
            `;


            // Step-10 => Add Card to HTML

            productContaine.appendChild(card);

        });

    }

    catch (err) {

        // Step-11 => Handle Error

        loading.style.display = "none";

        error.textContent = err.message;

    }

};


// Step-12 => Call Function

fetchProducts();
