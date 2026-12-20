// step-1 => selecet the HTML Element
const productContaine = document.getElementById("product-container");
const loading = document.getElementById("loading");
const error = document.getElementById("error");


// stepm-2 => Creat Async Function

const fetchProducts = async () => {
    try {
        // step-3 => fetch API Data
        const response = await fetch("https://fakestoreapi.com/products")

        // step-4 => Cheek response
        if (!response.ok) {
            throw new Error("Failed to fetch Data")
        }


        // step -5 => convert JSON Data
        const product = await response.json()

        // step-6 hide loading message
        loading.style.display = "none"

        // step-7 => Loop through products
        product.forEach((product) => {

            // step -8 => Creat HTML Element
            const card = document.createElement("div")
            card.classList.add("card")

            // Step-9 => Add products Data
            card.innerHTML = `
        <img src ="${product.image}" alt="${product.title}">
        <h3>${product.title} </h3>
        <div class="categoty">${product.category} </div>
        <p>${product.description}</p>
        <div class="price"> ${product.price}</div>


        `

                // step-10=> Add card to HTML
                productContaine.appendChild(card)


        })
    }
    catch {
        // step-11 handel error
        loading.style.display="none";
        error.textContent = error.message;
     }
}


// step-12=>> call function
fetchProducts()