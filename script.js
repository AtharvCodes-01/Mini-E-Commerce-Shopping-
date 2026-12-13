// =====================================
// 1. PRODUCT DATA
// =====================================

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        description: "Premium sound quality",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "Modern fitness smartwatch",
        price: 2299,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        description: "Comfortable sports shoes",
        price: 1899,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        description: "Stylish everyday backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Camera",
        description: "Capture beautiful moments",
        price: 4599,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 6,
        name: "Sunglasses",
        description: "Classic stylish sunglasses",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 7,
        name: "Smartphone",
        description: "Modern mobile device",
        price: 12999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        id: 8,
        name: "Keyboard",
        description: "Mechanical gaming keyboard",
        price: 1599,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
    }
];


// =====================================
// 2. CART DATA
// =====================================

let cart = [];


// =====================================
// 3. HTML ELEMENTS
// =====================================

const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const totalItems =
    document.getElementById("totalItems");

const totalPrice =
    document.getElementById("totalPrice");

const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

const checkoutDetails =
    document.getElementById("checkoutDetails");

const checkoutTotal =
    document.getElementById("checkoutTotal");

const closeModal =
    document.getElementById("closeModal");

const confirmBtn =
    document.getElementById("confirmBtn");


// =====================================
// 4. DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.alt = "Product image unavailable";
            image.src = "https://placehold.co/400x300?text=Product";
        });

        const name = document.createElement("h3");
        name.textContent = product.name;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("div");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.className = "add-cart-btn";
        button.textContent = "Add to Cart";

        button.addEventListener("click", () => {
            addToCart(product.id);
        });

        card.append(
            image,
            name,
            description,
            price,
            button
        );

        productContainer.appendChild(card);

    });

}


// =====================================
// 5. FORMAT PRICE
// =====================================

function formatPrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// =====================================
// 6. ADD PRODUCT TO CART
// =====================================

function addToCart(productId) {

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }

    updateCart();

}


// =====================================
// 7. INCREASE QUANTITY
// =====================================

function increaseQuantity(productId) {

    const item = cart.find(
        item => item.id === productId
    );

    if (item) {

        item.quantity++;

        updateCart();

    }

}


// =====================================
// 8. DECREASE QUANTITY
// =====================================

function decreaseQuantity(productId) {

    const item = cart.find(
        item => item.id === productId
    );

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {

            removeFromCart(productId);

        } else {

            updateCart();

        }

    }

}


// =====================================
// 9. REMOVE PRODUCT
// =====================================

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    updateCart();

}


// =====================================
// 10. DISPLAY CART
// =====================================

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-cart";
        emptyMessage.textContent = "Your cart is empty.";

        cartItems.appendChild(emptyMessage);

        return;

    }

    cart.forEach(item => {

        const product = products.find(
            product => product.id === item.id
        );

        if (!product) return;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(
            product.price * item.quantity
        );

        details.append(name, price);

        const quantityControls =
            document.createElement("div");

        quantityControls.className = "quantity-controls";

        const decreaseBtn =
            document.createElement("button");

        decreaseBtn.textContent = "-";
        decreaseBtn.setAttribute("aria-label", "Decrease quantity");

        decreaseBtn.addEventListener("click", () => {
            decreaseQuantity(item.id);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increaseBtn =
            document.createElement("button");

        increaseBtn.textContent = "+";
        increaseBtn.setAttribute("aria-label", "Increase quantity");

        increaseBtn.addEventListener("click", () => {
            increaseQuantity(item.id);
        });

        quantityControls.append(
            decreaseBtn,
            quantity,
            increaseBtn
        );

        const removeBtn = document.createElement("button");

        removeBtn.className = "remove-btn";
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartItem.append(
            details,
            quantityControls,
            removeBtn
        );

        cartItems.appendChild(cartItem);

    });

}


// =====================================
// 11. UPDATE CART TOTALS
// =====================================

function updateCart() {

    displayCart();

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalAmount = cart.reduce(
        (total, item) => {

            const product = products.find(
                product => product.id === item.id
            );

            return total + product.price * item.quantity;

        },
        0
    );

    cartCount.textContent = totalQuantity;

    totalItems.textContent = totalQuantity;

    totalPrice.textContent = formatPrice(totalAmount);

}


// =====================================
// 12. CHECKOUT MODAL
// =====================================

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    checkoutDetails.innerHTML = "";

    cart.forEach(item => {

        const product = products.find(
            product => product.id === item.id
        );

        const row = document.createElement("p");

        row.textContent =
            `${product.name} × ${item.quantity} = ${
                formatPrice(product.price * item.quantity)
            }`;

        checkoutDetails.appendChild(row);

    });

    checkoutTotal.textContent = totalPrice.textContent;

    checkoutModal.hidden = false;

});


// =====================================
// 13. CLOSE MODAL
// =====================================

closeModal.addEventListener("click", () => {

    checkoutModal.hidden = true;

});

checkoutModal.addEventListener("click", (event) => {

    if (event.target === checkoutModal) {

        checkoutModal.hidden = true;

    }

});


// =====================================
// 14. CONFIRM DEMO ORDER
// =====================================

confirmBtn.addEventListener("click", () => {

    alert("Your demo order has been placed successfully!");

    cart = [];

    updateCart();

    checkoutModal.hidden = true;

});


// =====================================
// 15. INITIALIZE WEBSITE
// =====================================

displayProducts();

updateCart();