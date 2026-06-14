// select elements from HTML
const productInput = document.querySelector("#product");
const priceInput = document.querySelector("#price");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#list");
const items = document.querySelector("#items");
const total = document.querySelector("#total");

// Array is used to store the cart products
let cart = [];


// function is used to total price and total items
const calculateTotal = () => {

    // Reduce is used to add the every product
    // 0 is used to initialization in the  reduce 
    // (acc is accumulator is built-in & reduce feature)
    const sum = cart.reduce((acc, item) => acc + item.price,0);

    // Show Total price
    total.textContent = sum;

    //  Show Total products 
    items.textContent = cart.length;
};


// Products ko screen par dikhana
const displayProducts = () => {

    // Old list blank
    list.innerHTML = "";

    // Display every product,price,  id is used to recognize & delete the product 
    cart.forEach(({ name, price, id }) => {
        //Template Literal is used or string interpolation
        //work as order position inject in the html 
        list.innerHTML += `
        <div class="item">

            <div>
                <h3>${name}</h3>
                <p>Rs ${price}</p>
            </div>

            <button onclick="removeItem(${id})">
                Delete
            </button>

        </div>
        `;
    });

    // update Total
    calculateTotal();
};


// New Products add
const addProduct = () => {

     // Get data  trim() is used to remove the space start to end
    const name = productInput.value.trim();
    const price = Number(priceInput.value);

    // if data wrong 
    if (!name || price <= 0) {
        alert("Invalid Data");
        return;
    }

    // make  objects 
    const product = {
        id: Date.now(),
        name,
        price
    };

    // Add the product in the cart
    cart.push(product);

    // Screen update
    displayProducts();

    // empty Input box 
    productInput.value = "";
    priceInput.value = "";
};


// Del the product
const removeItem = (id) => {

    // any products id does not match that show
    cart = cart.filter(item => item.id !== id);

    // Screen update
    displayProducts();
};


// Product add by click the button
addBtn.addEventListener("click", addProduct);


// if the press enter the product should be add
productInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        addProduct();
    }

});