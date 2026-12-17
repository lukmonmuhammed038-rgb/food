
/* =====================================================
   TASTYBITE - UNIVERSAL JAVASCRIPT
   Homepage + 50 Food Menu + WhatsApp Checkout
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       1. CONFIGURATION
    ========================================== */

    const WHATSAPP_NUMBER = "2349012154115";
    const CART_STORAGE_KEY = "tastyBiteCart";


    /* ==========================================
       2. FOOD CATALOGUE - 50 FOODS
    ========================================== */

    const foodCatalog = [

        // PIZZA (8)

        {name:"Margherita Pizza",category:"pizza",price:12000,image:"photo-1579751626657-72bc17010498"},
        {name:"Pepperoni Pizza",category:"pizza",price:14000,image:"photo-1513104890138-7c749659a591"},
        {name:"BBQ Chicken Pizza",category:"pizza",price:15500,image:"photo-1571407970349-bc81e7e96d47"},
        {name:"Cheese Pizza",category:"pizza",price:11000,image:"photo-1574071318508-1cdbab80d002"},
        {name:"Hawaiian Pizza",category:"pizza",price:14500,image:"photo-1593560708920-61dd98c46a4e"},
        {name:"Vegetable Pizza",category:"pizza",price:12500,image:"photo-1579751626657-72bc17010498"},
        {name:"Meat Lovers Pizza",category:"pizza",price:18000,image:"photo-1513104890138-7c749659a591"},
        {name:"Chicken Supreme Pizza",category:"pizza",price:16500,image:"photo-1571407970349-bc81e7e96d47"},

        // BURGERS (8)

        {name:"Classic Burger",category:"burger",price:10500,image:"photo-1568901346375-23c9450c58cd"},
        {name:"Double Cheese Burger",category:"burger",price:13000,image:"photo-1553979459-d2229ba7433a"},
        {name:"Chicken Burger",category:"burger",price:9500,image:"photo-1606755962773-d324e0a13086"},
        {name:"Beef Burger",category:"burger",price:11500,image:"photo-1568901346375-23c9450c58cd"},
        {name:"Spicy Burger",category:"burger",price:12000,image:"photo-1553979459-d2229ba7433a"},
        {name:"BBQ Burger",category:"burger",price:13500,image:"photo-1571091718767-18b5b1457add"},
        {name:"Crispy Chicken Burger",category:"burger",price:11000,image:"photo-1606755962773-d324e0a13086"},
        {name:"Special TastyBite Burger",category:"burger",price:16000,image:"photo-1568901346375-23c9450c58cd"},

        // RICE (10)

        {name:"Special Jollof Rice",category:"rice",price:8500,image:"photo-1512058564366-18510be2db19"},
        {name:"Special Fried Rice",category:"rice",price:9000,image:"photo-1603133872878-684f208fb84b"},
        {name:"Coconut Rice",category:"rice",price:9500,image:"photo-1512058564366-18510be2db19"},
        {name:"Chinese Fried Rice",category:"rice",price:12000,image:"photo-1603133872878-684f208fb84b"},
        {name:"Chicken Rice Bowl",category:"rice",price:11500,image:"photo-1512058564366-18510be2db19"},
        {name:"Vegetable Rice",category:"rice",price:8000,image:"photo-1603133872878-684f208fb84b"},
        {name:"Ofada Rice",category:"rice",price:10000,image:"photo-1512058564366-18510be2db19"},
        {name:"White Rice and Stew",category:"rice",price:7500,image:"photo-1512058564366-18510be2db19"},
        {name:"Rice and Chicken",category:"rice",price:13000,image:"photo-1603133872878-684f208fb84b"},
        {name:"Special Seafood Rice",category:"rice",price:18000,image:"photo-1603133872878-684f208fb84b"},

        // SALADS (8)

        {name:"Fresh Garden Salad",category:"salad",price:6000,image:"photo-1512621776951-a57141f2eefd"},
        {name:"Vegetable Salad",category:"salad",price:5500,image:"photo-1540420773420-3366772f4999"},
        {name:"Chicken Salad",category:"salad",price:8500,image:"photo-1512621776951-a57141f2eefd"},
        {name:"Greek Salad",category:"salad",price:7500,image:"photo-1540420773420-3366772f4999"},
        {name:"Caesar Salad",category:"salad",price:8000,image:"photo-1512621776951-a57141f2eefd"},
        {name:"Avocado Salad",category:"salad",price:7000,image:"photo-1540420773420-3366772f4999"},
        {name:"Fruit Salad",category:"salad",price:5000,image:"photo-1490474418585-ba9bad8fd0ea"},
        {name:"Tuna Salad",category:"salad",price:9000,image:"photo-1512621776951-a57141f2eefd"},

        // DRINKS (8)

        {name:"Fresh Fruit Juice",category:"drinks",price:3500,image:"photo-1544145945-f90425340c7e"},
        {name:"Fresh Lemon Drink",category:"drinks",price:2500,image:"photo-1513558161293-cdaf765edfd4"},
        {name:"Orange Juice",category:"drinks",price:3000,image:"photo-1600271886742-f049cd451bba"},
        {name:"Strawberry Smoothie",category:"drinks",price:4500,image:"photo-1505252585461-04db1eb84625"},
        {name:"Mango Smoothie",category:"drinks",price:4500,image:"photo-1505252585461-04db1eb84625"},
        {name:"Watermelon Juice",category:"drinks",price:3000,image:"photo-1544145945-f90425340c7e"},
        {name:"Iced Coffee",category:"drinks",price:4000,image:"photo-1461023058943-07fcbe16d735"},
        {name:"Milkshake",category:"drinks",price:5000,image:"photo-1572490122747-3968b75cc699"},

        // DESSERTS (8)

        {name:"Chocolate Cake",category:"dessert",price:5000,image:"photo-1578985545062-69928b1d9587"},
        {name:"Vanilla Cake",category:"dessert",price:4500,image:"photo-1464349095431-e9a21285b5f3"},
        {name:"Ice Cream Dessert",category:"dessert",price:4000,image:"photo-1488477181946-6428a0291777"},
        {name:"Strawberry Cheesecake",category:"dessert",price:6500,image:"photo-1533134242443-d4fd215305ad"},
        {name:"Chocolate Brownie",category:"dessert",price:3500,image:"photo-1606313564200-e75d5e30476c"},
        {name:"Cupcakes",category:"dessert",price:3000,image:"photo-1486427944299-d1955d23e34d"},
        {name:"Chocolate Donuts",category:"dessert",price:2500,image:"photo-1551024506-0bccd828d307"},
        {name:"Fruit Parfait",category:"dessert",price:4500,image:"photo-1488477181946-6428a0291777"}

    ];


    /* ==========================================
       3. GENERATE 50 FOOD CARDS
    ========================================== */

    const fullMenuGrid =
        document.getElementById("fullMenuGrid");

    if (fullMenuGrid) {

        fullMenuGrid.innerHTML = foodCatalog.map(food => {

            const imageURL =
                `https://images.unsplash.com/${food.image}?w=600&auto=format&fit=crop`;

            return `
                <article class="product-card"
                    data-category="${food.category}">

                    <div class="product-image">
                        <img
                            src="${imageURL}"
                            alt="${food.name}"
                            loading="lazy"
                        >
                    </div>

                    <div class="product-info">

                        <div class="rating">
                            ★★★★★
                            <span>Our Menu</span>
                        </div>

                        <h3>${food.name}</h3>

                        <p>
                            Delicious ${food.name.toLowerCase()}
                            prepared with quality ingredients.
                        </p>

                        <div class="product-bottom">

                            <strong>
                                ₦${food.price.toLocaleString("en-NG")}
                            </strong>

                            <button
                                class="add-cart"
                                data-name="${food.name}"
                                data-price="${food.price}"
                                data-image="${imageURL}"
                            >
                                + Add
                            </button>

                        </div>

                    </div>

                </article>
            `;

        }).join("");

    }


    /* ==========================================
       4. ELEMENTS
    ========================================== */

    const menuToggle =
        document.getElementById("menuToggle");

    const navLinks =
        document.getElementById("navLinks");

    const cartButton =
        document.getElementById("cartButton");

    const cartSidebar =
        document.getElementById("cartSidebar");

    const cartOverlay =
        document.getElementById("cartOverlay");

    const closeCart =
        document.getElementById("closeCart");

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");

    const checkoutButton =
        document.getElementById("checkoutButton");


    /* ==========================================
       5. LOAD SAVED CART
    ========================================== */

    let cart = [];

    try {

        const savedCart =
            JSON.parse(localStorage.getItem(CART_STORAGE_KEY));

        if (Array.isArray(savedCart)) {

            cart = savedCart.filter(product =>
                product &&
                typeof product.name === "string" &&
                Number.isFinite(Number(product.price)) &&
                Number(product.price) > 0 &&
                Number.isInteger(Number(product.quantity)) &&
                Number(product.quantity) > 0
            );

            cart.forEach(product => {
                product.price = Number(product.price);
                product.quantity = Number(product.quantity);
            });

        }

    } catch (error) {

        console.error("Cart loading error:", error);
        cart = [];

    }


    /* ==========================================
       6. FORMAT MONEY
    ========================================== */

    function formatMoney(amount) {

        return "₦" + Number(amount).toLocaleString("en-NG");

    }


    /* ==========================================
       7. SAVE CART
    ========================================== */

    function saveCart() {

        try {

            localStorage.setItem(
                CART_STORAGE_KEY,
                JSON.stringify(cart)
            );

        } catch (error) {

            console.error("Could not save cart:", error);

        }

    }


    /* ==========================================
       8. OPEN AND CLOSE CART
    ========================================== */

    function openCart() {

        if (!cartSidebar || !cartOverlay) return;

        cartSidebar.classList.add("open");
        cartOverlay.classList.add("show");

        document.body.style.overflow = "hidden";

    }


    function hideCart() {

        if (!cartSidebar || !cartOverlay) return;

        cartSidebar.classList.remove("open");
        cartOverlay.classList.remove("show");

        document.body.style.overflow = "";

    }


    if (cartButton) {
        cartButton.addEventListener("click", openCart);
    }

    if (closeCart) {
        closeCart.addEventListener("click", hideCart);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener("click", hideCart);
    }


    /* ==========================================
       9. MOBILE NAVIGATION
    ========================================== */

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            menuToggle.textContent =
                navLinks.classList.contains("active")
                    ? "✕"
                    : "☰";

        });


        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";

            });

        });

    }


    /* ==========================================
       10. ADD TO CART
    ========================================== */

    document.querySelectorAll(".add-cart").forEach(button => {

        button.addEventListener("click", () => {

            const name = button.dataset.name;
            const price = Number(button.dataset.price);
            const image = button.dataset.image || "";

            if (
                !name ||
                !Number.isFinite(price) ||
                price <= 0
            ) return;


            const existingProduct = cart.find(
                product => product.name === name
            );


            if (existingProduct) {

                existingProduct.quantity++;

            } else {

                cart.push({
                    name,
                    price,
                    image,
                    quantity: 1
                });

            }


            saveCart();
            updateCart();

            const originalText = button.textContent;

            button.textContent = "Added ✓";
            button.disabled = true;

            setTimeout(() => {

                button.textContent = originalText;
                button.disabled = false;

            }, 1000);

        });

    });


    /* ==========================================
       11. UPDATE CART
    ========================================== */

    function updateCart() {

        let totalQuantity = 0;
        let totalPrice = 0;


        if (cartItems) {

            cartItems.innerHTML = "";

            if (cart.length === 0) {

                cartItems.innerHTML =
                    '<p class="empty-cart">Your cart is empty.</p>';

            }


            cart.forEach((product, index) => {

                totalQuantity += product.quantity;

                totalPrice +=
                    product.price * product.quantity;


                const item = document.createElement("div");
                item.className = "cart-item";


                const image = document.createElement("img");
                image.src = product.image || "";
                image.alt = product.name;

                image.onerror = () => {
                    image.style.display = "none";
                };


                const details = document.createElement("div");

                const name = document.createElement("h3");
                name.textContent = product.name;

                const price = document.createElement("p");
                price.textContent = formatMoney(product.price);


                const controls = document.createElement("div");
                controls.className = "quantity-controls";


                const decrease = document.createElement("button");
                decrease.textContent = "-";
                decrease.setAttribute("aria-label", "Decrease quantity");

                decrease.addEventListener("click", () => {
                    changeQuantity(index, -1);
                });


                const quantity = document.createElement("span");
                quantity.textContent = product.quantity;


                const increase = document.createElement("button");
                increase.textContent = "+";
                increase.setAttribute("aria-label", "Increase quantity");

                increase.addEventListener("click", () => {
                    changeQuantity(index, 1);
                });


                controls.append(decrease, quantity, increase);

                details.append(name, price, controls);


                const remove = document.createElement("button");
                remove.className = "remove-item";
                remove.textContent = "Remove";

                remove.addEventListener("click", () => {
                    removeProduct(index);
                });


                item.append(image, details, remove);

                cartItems.appendChild(item);

            });

        }


        if (cartCount) {
            cartCount.textContent = totalQuantity;
        }

        if (cartTotal) {
            cartTotal.textContent = formatMoney(totalPrice);
        }

        saveCart();

    }


    /* ==========================================
       12. CHANGE QUANTITY
    ========================================== */

    function changeQuantity(index, amount) {

        if (!cart[index]) return;

        cart[index].quantity += amount;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        updateCart();

    }


    /* ==========================================
       13. REMOVE PRODUCT
    ========================================== */

    function removeProduct(index) {

        if (index < 0 || index >= cart.length) return;

        cart.splice(index, 1);

        updateCart();

    }


    /* ==========================================
       14. MENU SEARCH AND FILTER
    ========================================== */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const menuSearch =
        document.getElementById("menuSearch");

    const searchButton =
        document.getElementById("searchButton");

    const menuNoResults =
        document.getElementById("menuNoResults");

    let currentFilter = "all";


    function filterMenu() {

        const searchText = menuSearch
            ? menuSearch.value.toLowerCase().trim()
            : "";

        const products = document.querySelectorAll(
            "#fullMenuGrid .product-card"
        );

        let visibleCount = 0;


        products.forEach(product => {

            const category = product.dataset.category;

            const name =
                product.querySelector("h3").textContent.toLowerCase();

            const description =
                product.querySelector(".product-info p")
                    ?.textContent.toLowerCase() || "";


            const categoryMatch =
                currentFilter === "all" ||
                category === currentFilter;

            const searchMatch =
                name.includes(searchText) ||
                description.includes(searchText);


            const show =
                categoryMatch && searchMatch;

            product.style.display = show ? "" : "none";

            if (show) visibleCount++;

        });


        if (menuNoResults) {

            menuNoResults.style.display =
                visibleCount === 0 ? "block" : "none";

        }


        const foodCount =
            document.getElementById("foodCount");

        if (foodCount) {
            foodCount.textContent = visibleCount;
        }

    }


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            currentFilter = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterMenu();

        });

    });


    if (menuSearch) {

        menuSearch.addEventListener("input", filterMenu);

        menuSearch.addEventListener("keydown", event => {

            if (event.key === "Enter") {
                filterMenu();
            }

        });

    }


    if (searchButton) {
        searchButton.addEventListener("click", filterMenu);
    }


    /* ==========================================
       15. HOMEPAGE CATEGORY FILTERING
    ========================================== */

    const homeCategoryButtons =
        document.querySelectorAll(".category-card");

    const homeProducts =
        document.querySelectorAll(
            "#popular .product-card"
        );

    const homeNoResults =
        document.getElementById("noResults");


    homeCategoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory =
                button.dataset.category;

            homeCategoryButtons.forEach(card => {
                card.classList.remove("active");
            });

            button.classList.add("active");

            let visibleCount = 0;

            homeProducts.forEach(product => {

                const matches =
                    product.dataset.category === selectedCategory;

                product.style.display =
                    matches ? "" : "none";

                if (matches) visibleCount++;

            });


            if (homeNoResults) {

                homeNoResults.style.display =
                    visibleCount === 0 ? "block" : "none";

            }


            const popular =
                document.getElementById("popular");

            if (popular) {

                popular.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    /* ==========================================
       16. WHATSAPP CHECKOUT
    ========================================== */

    if (checkoutButton) {

        checkoutButton.addEventListener("click", () => {

            // CHECK CART

            if (cart.length === 0) {

                alert(
                    "Your cart is empty. Please add food first."
                );

                return;

            }


            // CUSTOMER DETAILS

            const customerName =
                document.getElementById("customerName");

            const customerPhone =
                document.getElementById("customerPhone");

            const deliveryAddress =
                document.getElementById("deliveryAddress");

            const orderNote =
                document.getElementById("orderNote");


            // CHECK THAT REQUIRED FIELDS EXIST

            if (
                !customerName ||
                !customerPhone ||
                !deliveryAddress
            ) {

                alert(
                    "The checkout details are missing from this page. Please add the customer details fields."
                );

                return;

            }


            const name = customerName.value.trim();
            const phone = customerPhone.value.trim();
            const address = deliveryAddress.value.trim();

            const note = orderNote
                ? orderNote.value.trim()
                : "";


            // VALIDATE CUSTOMER DETAILS

            if (!name || !phone || !address) {

                alert(
                    "Please enter your name, phone number and delivery address."
                );

                return;

            }


            const cleanPhone = phone.replace(/[\s()-]/g, "");

            if (!/^\+?\d{10,16}$/.test(cleanPhone)) {

                alert(
                    "Please enter a valid phone number."
                );

                return;

            }


            // CALCULATE ORDER TOTAL

            const total = cart.reduce(
                (sum, product) =>
                    sum + product.price * product.quantity,
                0
            );


            // BUILD WHATSAPP MESSAGE

            let message = "";

            message += "🍽️ *NEW TASTYBITE ORDER*\n\n";

            message += "*CUSTOMER DETAILS*\n";

            message += "Name: " + name + "\n";
            message += "Phone: " + phone + "\n";
            message += "Delivery Address: " + address + "\n\n";

            message += "*ORDER DETAILS*\n";


            cart.forEach((product, index) => {

                const subtotal =
                    product.price * product.quantity;

                message += "\n" + (index + 1) + ". " +
                    product.name + "\n";

                message += "   Quantity: " +
                    product.quantity + "\n";

                message += "   Price: " +
                    formatMoney(product.price) + "\n";

                message += "   Subtotal: " +
                    formatMoney(subtotal) + "\n";

            });


            message += "\n--------------------------\n";

            message += "*TOTAL: " +
                formatMoney(total) + "*\n";

            if (note) {

                message += "\n*Additional Instructions*\n";
                message += note + "\n";

            }

            message += "\nPlease confirm my order. Thank you!";


            // CREATE WHATSAPP URL

            const whatsappURL =
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                encodeURIComponent(message);


            // OPEN WHATSAPP

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    }


    /* ==========================================
       17. RESERVATION FORM
    ========================================== */

    const reservationForm =
        document.getElementById("reservationForm");

    if (reservationForm) {

        const bookingDate =
            document.getElementById("bookingDate");

        if (bookingDate) {

            const today = new Date();

            const minDate =
                today.getFullYear() + "-" +
                String(today.getMonth() + 1).padStart(2, "0") + "-" +
                String(today.getDate()).padStart(2, "0");

            bookingDate.min = minDate;

        }


        reservationForm.addEventListener("submit", event => {

            event.preventDefault();

            const name =
                document.getElementById("guestName")?.value.trim();

            const email =
                document.getElementById("guestEmail")?.value.trim();

            const date =
                document.getElementById("bookingDate")?.value;

            const guests =
                document.getElementById("guestNumber")?.value;


            if (!name || !email || !date || !guests) {

                alert("Please complete all reservation fields.");

                return;

            }


            // SEND RESERVATION REQUEST TO WHATSAPP

            const message =
                "🍽️ *TASTYBITE RESERVATION REQUEST*\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Date: " + date + "\n" +
                "Number of Guests: " + guests + "\n\n" +
                "Please confirm my reservation.";

            window.open(
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                encodeURIComponent(message),
                "_blank",
                "noopener,noreferrer"
            );

            reservationForm.reset();

        });

    }


    /* ==========================================
       18. NEWSLETTER FORM
    ========================================== */

    const newsletterForm =
        document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", event => {

            event.preventDefault();

            const email =
                document.getElementById("newsletterEmail")
                    ?.value.trim();

            if (!email) return;

            alert(
                "Thank you for subscribing! " +
                "Newsletter database integration is still required."
            );

            newsletterForm.reset();

        });

    }


    /* ==========================================
       19. INITIALIZE WEBSITE
    ========================================== */

    updateCart();

    console.log(
        "TastyBite loaded successfully. WhatsApp checkout is ready."
    );

});
