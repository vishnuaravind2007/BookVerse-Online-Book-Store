const API = "http://127.0.0.1:8001";

const DEMO_MODE = !["localhost", "127.0.0.1", ""]
    .includes(window.location.hostname);

let books = [];
let cart = [];

const $ = id => document.getElementById(id);

// Safely display text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Local API and online demo support
async function request(path, options = {}) {

    if (DEMO_MODE) {

        if (path === "/orders") {

            if (options.method === "POST") {
                throw new Error(
                    "Online demo only. Order placement requires the local backend."
                );
            }

            return [];
        }

        if (path === "/books" || path.startsWith("/books/")) {

            const response = await fetch("./books.json");

            if (!response.ok) {
                throw new Error("Unable to load books.");
            }

            const data = await response.json();

            if (path === "/books") {
                return data;
            }

            const id = Number(path.split("/").pop());

            const book = data.find(
                b => Number(b.id) === id
            );

            if (!book) {
                throw new Error("Book not found.");
            }

            return book;
        }

        throw new Error("Unavailable in demo mode.");
    }

    const response = await fetch(API + path, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            typeof data.detail === "string"
                ? data.detail
                : data.message || "Request failed: " + response.status
        );
    }

    return data;
}

// Retrieve books through Spring Boot API or JSON
async function loadBooks() {

    $("bookStatus").textContent = "Loading books...";

    try {

        books = await request("/books");

        const categories = [...new Set(
            books.map(book => book.category).filter(Boolean)
        )];

        $("category").innerHTML =
            '<option value="">All Categories</option>';

        categories.forEach(category => {

            const option = document.createElement("option");

            option.value = category;
            option.textContent = category;

            $("category").appendChild(option);
        });

        $("bookStatus").textContent = DEMO_MODE
            ? "Online Demo Mode — Browse books and explore the shopping cart."
            : "";

        displayBooks();

    } catch (error) {

        $("bookStatus").textContent = DEMO_MODE
            ? "Unable to load demo books."
            : "Unable to load books. Check the backend server.";

        console.error(error);
    }
}

// Search and category filtering
function displayBooks() {

    const search = $("search").value.toLowerCase();
    const category = $("category").value;

    const filtered = books.filter(book =>
        (
            String(book.title).toLowerCase().includes(search) ||
            String(book.author).toLowerCase().includes(search)
        ) &&
        (category === "" || book.category === category)
    );

    $("bookList").innerHTML = filtered.map(book => `
        <div class="book-card">

            <img src="${escapeHTML(book.image)}"
                 alt="${escapeHTML(book.title)}">

            <h3>${escapeHTML(book.title)}</h3>

            <p>${escapeHTML(book.author)}</p>

            <p>${escapeHTML(book.category)}</p>

            <p class="price">
                ₹${Number(book.price).toFixed(2)}
            </p>

            <button onclick="viewBook(${Number(book.id)})">
                View Details
            </button>

            <button onclick="addToCart(${Number(book.id)})">
                Add to Cart
            </button>

        </div>
    `).join("");

    if (filtered.length === 0) {
        $("bookList").textContent = "No books found.";
    }
}

// Retrieve individual book details
async function viewBook(id) {

    try {

        const book = await request("/books/" + id);

        $("bookDetails").innerHTML = `

            <img src="${escapeHTML(book.image)}"
                 alt="${escapeHTML(book.title)}">

            <h2>${escapeHTML(book.title)}</h2>

            <p>Author: ${escapeHTML(book.author)}</p>

            <p>${escapeHTML(book.description)}</p>

            <h3>₹${Number(book.price).toFixed(2)}</h3>

            <button onclick="addToCart(${Number(book.id)})">
                Add to Cart
            </button>
        `;

        $("bookModal").showModal();

    } catch (error) {

        alert(error.message);
    }
}

// Add books to shopping cart
function addToCart(id) {

    const book = books.find(b => Number(b.id) === id);

    if (!book) return;

    const existing = cart.find(item => item.book_id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            book_id: id,
            title: book.title,
            price: Number(book.price),
            quantity: 1
        });
    }

    updateCart();
}

// Change quantity
function changeQuantity(id, amount) {

    const item = cart.find(item => item.book_id === id);

    if (!item) return;

    item.quantity += amount;

    cart = cart.filter(item => item.quantity > 0);

    updateCart();
}

// Display cart and calculate total
function updateCart() {

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    $("cartCount").textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    $("total").textContent = total.toFixed(2);

    $("cartItems").innerHTML = cart.map(item => `

        <div class="cart-row">

            <strong>${escapeHTML(item.title)}</strong>

            <div class="cart-controls">

                <button onclick="changeQuantity(${item.book_id}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.book_id}, 1)">
                    +
                </button>

            </div>

            <span>
                ₹${(item.price * item.quantity).toFixed(2)}
            </span>

        </div>

    `).join("");

    if (cart.length === 0) {

        $("cartItems").textContent = "Your cart is empty.";
    }
}

// Place order using Spring Boot and MySQL
async function placeOrder() {

    if (DEMO_MODE) {

        $("orderMessage").textContent =
            "Online demo only. Order placement is available in local full stack mode.";

        return;
    }

    const name = $("customerName").value.trim();

    if (!name) {

        alert("Please enter customer name.");

        return;
    }

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    const order = {

        customer_name: name,

        items: cart.map(item => ({
            book_id: item.book_id,
            quantity: item.quantity
        }))
    };

    $("placeOrderBtn").disabled = true;

    $("orderMessage").textContent = "Placing order...";

    try {

        const result = await request("/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(order)
        });

        $("orderMessage").textContent =
            "Order placed successfully! Order ID: " +
            result.order_id + " | Total: ₹" + result.total;

        cart = [];

        updateCart();

        $("customerName").value = "";

        loadOrders();

    } catch (error) {

        $("orderMessage").textContent = error.message;

    } finally {

        $("placeOrderBtn").disabled = false;
    }
}

// Retrieve saved orders from MySQL
async function loadOrders() {

    if (DEMO_MODE) {

        $("orderList").textContent =
            "Order history is available in local full stack mode only.";

        return;
    }

    $("orderList").textContent = "Loading orders...";

    try {

        const orders = await request("/orders");

        $("orderList").innerHTML = orders.map(order => `

            <div class="order-row">

                <strong>Order #${escapeHTML(order.id)}</strong>

                <span>${escapeHTML(order.customer_name)}</span>

                <span>₹${Number(order.total).toFixed(2)}</span>

                <span>${escapeHTML(order.order_date)}</span>

            </div>

        `).join("");

        if (orders.length === 0) {

            $("orderList").textContent = "No orders found.";
        }

    } catch (error) {

        $("orderList").textContent = error.message;
    }
}

// Search and filter events
$("search").addEventListener("input", displayBooks);

$("category").addEventListener("change", displayBooks);

// Online demo notification
if (DEMO_MODE) {

    $("customerName").disabled = true;

    $("placeOrderBtn").disabled = true;

    $("orderMessage").textContent =
        "Online Demo Mode — Order placement requires the local backend.";
}

// Initialize BookVerse
loadBooks();
updateCart();
loadOrders();