
const PRODUCTS = [
    { id: 1, name: "Premium T-Shirt", price: 29.99, image: "tshirt.png", description: "100% organic cotton, comfortable fit, available in multiple sizes." },
    { id: 2, name: "Designer Jeans", price: 79.50, image: "jeans.png", description: "Slim fit, distressed look, high-quality denim for all-day wear." },
    { id: 3, name: "Wireless Headphones", price: 129.99, image: "headphone.png", description: "Noise-cancelling, 20-hour battery life, superb audio quality." },
    { id: 1, name: "Premium T-Shirt", price: 29.99, image: "tshirt.png", description: "100% organic cotton, comfortable fit, available in multiple sizes." },
    { id: 2, name: "Designer Jeans", price: 79.50, image: "jeans.png", description: "Slim fit, distressed look, high-quality denim for all-day wear." },
    { id: 3, name: "Wireless Headphones", price: 129.99, image: "headphone.png", description: "Noise-cancelling, 20-hour battery life, superb audio quality." },    { id: 1, name: "Premium T-Shirt", price: 29.99, image: "tshirt.png", description: "100% organic cotton, comfortable fit, available in multiple sizes." },
    { id: 2, name: "Designer Jeans", price: 79.50, image: "jeans.png", description: "Slim fit, distressed look, high-quality denim for all-day wear." },
    { id: 3, name: "Wireless Headphones", price: 129.99, image: "headphone.png", description: "Noise-cancelling, 20-hour battery life, superb audio quality." },    { id: 1, name: "Premium T-Shirt", price: 29.99, image: "tshirt.png", description: "100% organic cotton, comfortable fit, available in multiple sizes." },
    { id: 2, name: "Designer Jeans", price: 79.50, image: "jeans.png", description: "Slim fit, distressed look, high-quality denim for all-day wear." },
    { id: 3, name: "Wireless Headphones", price: 129.99, image: "headphone.png", description: "Noise-cancelling, 20-hour battery life, superb audio quality." },    { id: 1, name: "Premium T-Shirt", price: 29.99, image: "tshirt.png", description: "100% organic cotton, comfortable fit, available in multiple sizes." },
    { id: 2, name: "Designer Jeans", price: 79.50, image: "jeans.png", description: "Slim fit, distressed look, high-quality denim for all-day wear." },
    { id: 3, name: "Wireless Headphones", price: 129.99, image: "headphone.png", description: "Noise-cancelling, 20-hour battery life, superb audio quality." },

];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
const appContainer = document.getElementById('app-container');
const cartCountSpan = document.getElementById('cart-count');
const logo = document.getElementById('logo');
const cartButton = document.getElementById('cart-button');


document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    renderProductsPage();
});

logo.addEventListener('click', renderProductsPage);
cartButton.addEventListener('click', renderCartPage);


///////////////////



function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCountSpan.textContent = totalItems;
    localStorage.setItem('cart', JSON.stringify(cart));
}


function addToCart(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }

    updateCartCount();
    alert(`${product.name} added to cart!`);
}


function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartPage(); // Re-render the cart to show changes
}

/////////////////




function renderProductsPage() {
    appContainer.innerHTML = `
        <h2 class="text-3xl font-extrabold text-gray-900 mb-8">All Products</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" id="product-list">
            </div>
    `;

    const productList = document.getElementById('product-list');

    PRODUCTS.forEach(product => {
        const card = document.createElement('div');
        card.className = "bg-white p-6 rounded-lg shadow-xl transform transition duration-500 hover:scale-[1.02]";
        card.innerHTML = `
            <img class="w-full h-48 object-cover rounded-md mb-4 cursor-pointer" src="${product.image}" alt="${product.name}" onclick="renderProductDetailPage(${product.id})">
            <h3 class="text-xl font-semibold text-gray-900 truncate">${product.name}</h3>
            <p class="text-2xl font-bold text-indigo-600 my-2">$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})" class="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-300">
                Add to Cart
            </button>
        `;
        productList.appendChild(card);
    });
}



function renderProductDetailPage(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return renderProductsPage(); 

    appContainer.innerHTML = `
        <div class="bg-white shadow-xl rounded-lg p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div class="relative">
                <img class="w-full h-auto object-cover rounded-lg shadow-md" 
                     src="${product.image}"}" 
                     alt="${product.name}">
            </div>
            
            <div>
                <h2 class="text-4xl font-extrabold text-gray-900 mb-4">${product.name}</h2>
                <p class="text-4xl font-bold text-indigo-600 mb-6">$${product.price.toFixed(2)}</p>
                
                <h3 class="text-xl font-semibold text-gray-700 mb-2">Description</h3>
                <p class="text-gray-600 leading-relaxed mb-8">${product.description}</p>
                
                <div class="flex items-center space-x-4">
                    <input type="number" id="quantity-${product.id}" value="1" min="1" class="w-20 p-2 border border-gray-300 rounded-lg text-center focus:ring-indigo-500 focus:border-indigo-500">
                    <button onclick="
                        const qty = parseInt(document.getElementById('quantity-${product.id}').value); 
                        addToCart(${product.id}, qty);
                    " class="flex-1 bg-indigo-600 text-white text-lg py-3 rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md">
                        Add to Cart
                    </button>
                </div>
                
                <button onclick="renderProductsPage()" class="mt-6 text-indigo-600 hover:text-indigo-800 transition duration-300">&larr; Back to Shopping</button>
            </div>
        </div>
    `;
}



function renderCartPage() {
    if (cart.length === 0) {
        appContainer.innerHTML = `
            <div class="text-center py-16">
                <h2 class="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty!</h2>
                <p class="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
                <button onclick="renderProductsPage()" class="bg-indigo-600 text-white py-2 px-6 rounded-lg hover:bg-indigo-700 transition duration-300">Start Shopping</button>
            </div>
        `;
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0.00 : 10.00;
    const total = subtotal + shipping;

 
    const cartItemsHtml = cart.map(item => `
        <div class="flex items-center border-b border-gray-200 py-4">
            <img class="w-16 h-16 object-cover rounded-md mr-4" 
                 src="${item.image}" 
                 alt="${item.name}">
            
            <div class="flex-grow">
                <h3 class="font-semibold text-lg text-gray-800">${item.name}</h3>
                <p class="text-gray-500">Price: $${item.price.toFixed(2)}</p>
            </div>

            <div class="flex items-center space-x-4">
                <span class="text-gray-700">Qty: ${item.quantity}</span>
                <span class="font-bold text-gray-900">$${(item.price * item.quantity).toFixed(2)}</span>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 transition">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>
        </div>
    `).join('');


    appContainer.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="lg:col-span-2 bg-white p-6 rounded-lg shadow-xl">
                <h2 class="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Shopping Cart</h2>
                ${cartItemsHtml}
            </div>

            <div class="lg:col-span-1 bg-white p-6 rounded-lg shadow-xl h-fit">
                <h2 class="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Order Summary</h2>
                
                <div class="space-y-2 text-gray-600">
                    <div class="flex justify-between"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
                    <div class="flex justify-between"><span>Shipping</span><span>${shipping > 0 ? '$' + shipping.toFixed(2) : '<span class="text-green-600">FREE</span>'}</span></div>
                    <div class="flex justify-between font-bold text-lg pt-4 border-t mt-4 text-gray-900">
                        <span>Order Total</span><span>$${total.toFixed(2)}</span>
                    </div>
                </div>

                <button onclick="renderCheckoutPage()" class="mt-8 w-full bg-indigo-600 text-white text-lg py-3 rounded-lg hover:bg-indigo-700 transition duration-300">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    `;
}








function renderCheckoutPage() {
    if (cart.length === 0) return renderProductsPage();

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0.00 : 10.00;
    const total = subtotal + shipping;

    appContainer.innerHTML = `
        <h2 class="text-4xl font-extrabold text-gray-900 mb-8">Checkout</h2>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div class="lg:col-span-2 bg-white p-8 rounded-lg shadow-xl">
                <h3 class="text-2xl font-bold text-gray-800 mb-6">Shipping Information</h3>
                <form id="checkout-form" class="space-y-4">
                    <input type="text" placeholder="Full Name" required class="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
                    <input type="email" placeholder="Email Address" required class="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
                    <input type="text" placeholder="Address Line 1" required class="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
                    <div class="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="City" required class="p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
                        <input type="text" placeholder="Postal Code" required class="p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
                    </div>
                    
                    <h3 class="text-2xl font-bold text-gray-800 pt-8 mb-4">Payment Method</h3>
                    <div class="bg-indigo-50 border-2 border-indigo-600 p-4 rounded-lg">
                        <label class="flex items-center text-lg font-semibold text-gray-800">
                            <input type="radio" name="payment-method" value="COD" checked class="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500 mr-3">
                            Cash on Delivery (COD) - <span class="font-normal ml-1">Pay when you receive the order.</span>
                        </label>
                    </div>

                    <button type="submit" class="mt-6 w-full bg-green-600 text-white text-lg py-3 rounded-lg hover:bg-green-700 transition duration-300 shadow-md">
                        Place Order ($${total.toFixed(2)})
                    </button>
                </form>
            </div>

            <div class="lg:col-span-1 bg-gray-50 p-6 rounded-lg shadow-inner h-fit border border-gray-200">
                <h3 class="text-2xl font-bold text-gray-800 mb-4 border-b pb-4">Your Order</h3>
                <ul class="space-y-3">
                    ${cart.map(item => `<li class="flex justify-between text-sm text-gray-700"><span>${item.name} (x${item.quantity})</span><span>$${(item.price * item.quantity).toFixed(2)}</span></li>`).join('')}
                </ul>
                <div class="space-y-2 text-gray-600 pt-4 border-t mt-4">
                    <div class="flex justify-between"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
                    <div class="flex justify-between"><span>Shipping</span><span>${shipping > 0 ? '$' + shipping.toFixed(2) : 'FREE'}</span></div>
                    <div class="flex justify-between font-bold text-xl pt-4 border-t mt-4 text-gray-900">
                        <span>Total</span><span>$${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;


    document.getElementById('checkout-form').addEventListener('submit', handlePlaceOrder);
}







function handlePlaceOrder(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const orderDetails = {
        name: formData.get('name'), 
        cart: cart,
        total: (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) > 100 ? 0.00 : 10.00)).toFixed(2),
        payment: 'Cash on Delivery (COD)'
    };

    console.log("Order Placed:", orderDetails);


    cart = [];
    updateCartCount();

  
    renderConfirmationPage(orderDetails);
}


function renderConfirmationPage(orderDetails) {
    appContainer.innerHTML = `
        <div class="text-center py-20 bg-white rounded-lg shadow-xl">
            <svg class="mx-auto w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h2 class="text-4xl font-extrabold text-gray-900 mt-4 mb-2">Order Placed Successfully!</h2>
            <p class="text-xl text-gray-600 mb-6">Your order #${Math.floor(Math.random() * 100000)} is confirmed.</p>
            <p class="text-lg font-semibold text-gray-700">Total Charged: <span class="text-indigo-600">$${orderDetails.total}</span></p>
            <p class="text-md text-gray-500 mt-1">Payment Method: ${orderDetails.payment}</p>
            
            <button onclick="renderProductsPage()" class="mt-8 bg-indigo-600 text-white py-2 px-6 rounded-lg hover:bg-indigo-700 transition duration-300">
                Continue Shopping
            </button>
        </div>
    `;
}