
const signBtn = document.querySelector(".sign");

signBtn.addEventListener("click", function () {
    window.location.href = "signup.html";
});

const cartBtn = document.querySelector(".cart-btn");
const homeScreen = document.querySelector(".home-screen");
const cartScreen = document.querySelector(".cart-screen");
const backBtn = document.querySelector(".back-btn");
const checkoutBtn = document.querySelector(".checkout-btn");
const continueBtn = document.querySelector(".continue-btn");
const cartCount = document.querySelector("#cart-count");

const buyBtn = document.querySelectorAll(".buy-btn");
const cartItems = document.querySelector(".cart-items");
const totalPriceElement = document.querySelector("#total-price");

let cart = [];

continueBtn.addEventListener("click", function () {

    cartScreen.style.display = "none";
    homeScreen.style.display = "block";
    checkoutForm.style.display = "none";

});

cartBtn.addEventListener("click", function () {
    homeScreen.style.display = "none";
    cartScreen.style.display = "block";
});

backBtn.addEventListener("click", function () {
    cartScreen.style.display = "none";
    homeScreen.style.display = "block";
    checkoutForm.style.display = "none";
});

checkoutBtn.addEventListener("click", function () {


    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        document.querySelector(".checkout-form").style.display = "block";

     

        
    }

});

buyBtn.forEach(function (button) {

    button.addEventListener("click", function () {

        const card = button.closest(".card");

        const foodName = card.querySelector("h3").innerText;
        const foodPrice = card.querySelector(".price").innerText;

        const price = parseFloat(foodPrice.replace("$", ""));

        const existingItem = cart.find(function (item) {
            return item.name === foodName;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: foodName,
                price: price,
                quantity: 1
            });
        }

        showCart();

        cartScreen.style.display = "block";
        homeScreen.style.display = "none";

    });

});

function showCart() {

    cartItems.innerHTML = "";
    let totalItems = 0;

    cart.forEach(function (item) {
        totalItems += item.quantity;
    });

    cartCount.innerText = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
        totalPriceElement.innerText = "0.00";
        return;
    }

    let totalPrice = 0;

    cart.forEach(function (item, index) {

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
              <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>

                <div class="quantity-control">
                    <button class="decrease-btn" data-index="${index}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-btn" data-index="${index}">+</button>
                </div>

                <button class="remove-btn" data-index="${index}">Remove</button>
            </div>
        `;

        totalPrice += item.price * item.quantity;

    });

    totalPriceElement.innerText = totalPrice.toFixed(2);

}


// Cart click listener — showCart() ke bahar sirf ek baar

cartItems.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);

    if (button.classList.contains("remove-btn")) {

        cart.splice(index, 1);

    }

    else if (button.classList.contains("increase-btn")) {

        cart[index].quantity++;

    }

    else if (button.classList.contains("decrease-btn")) {

        cart[index].quantity--;

        if (cart[index].quantity === 0) {
            cart.splice(index, 1);
        }

    }

    showCart();

});

const homeMenu = document.querySelector(".home-menu");
const dropdownMenu = document.querySelector(".dropdown-menu");
dropdownMenu.style.display = "none";

homeMenu.addEventListener("click", function () {
    if (dropdownMenu.style.display === "none") {
        dropdownMenu.style.display = "block"
    } else {
        dropdownMenu.style.display = "none"
    }
});

document.addEventListener("click", function (event) {
    if (!homeMenu.contains(event.target)) {
        dropdownMenu.style.display = "none"
    }


});


document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        dropdownMenu.style.display = "none"
    }
});


const searchBtn = document.querySelector(".search-btn");
const searchInput = document.querySelector(".search-input");
searchInput.style.display = "none"
const searchSuggestions = document.querySelector(".search-suggestions")
const foodCard = document.querySelectorAll(".menu .card")

searchBtn.addEventListener("click", function () {
    if (searchInput.style.display === "none") {
        searchInput.style.display = "block"
    } else {

        searchInput.style.display = "none";
        searchInput.value = "";
        searchSuggestions.innerHTML = "";
        searchSuggestions.style.display = "none";
    }


})

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase().trim();

    searchSuggestions.innerHTML = "";

    if (searchValue !== "") {

        let found = false;

        foodCard.forEach(function (card) {

            const dishName = card.querySelector("h3").innerText;

            if (dishName.toLowerCase().includes(searchValue)) {

                const suggestion = document.createElement("div");

                suggestion.classList.add("suggestion-item");
                suggestion.innerText = dishName;


                suggestion.addEventListener("click", function () {
                    card.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                    searchSuggestions.style.display = "none";
                    searchInput.value = "";
                    searchSuggestions.innerHTML = "";
                    searchSuggestions.style.display = "none";
                });

                searchSuggestions.appendChild(suggestion);

                found = true;
            }
        });

        searchSuggestions.style.display = "block";

        if (!found) {
            searchSuggestions.innerHTML = `<div class="no-results">No dishes found!</div>`;
        }

    } else {
        searchSuggestions.style.display = "none";
    }

});

const checkoutForm = document.querySelector(".checkout-form")
const nameInput = document.querySelector("#name")
const numberInput = document.querySelector("#number")
const addressInput = document.querySelector("#address")

checkoutForm.addEventListener("submit", function (event) {

    event.preventDefault()

    const name = nameInput.value.trim();
    const number = numberInput.value.trim();
    const address = addressInput.value.trim();

    if (name === "" || number === "" || address === "") {
        alert("please fill all fields")
    } else {
        alert("Order Placed")
        cart = [];
        showCart();

        checkoutForm.reset();
        checkoutForm.style.display = "none";
    }
})

