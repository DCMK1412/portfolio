/**
 * Products Page JavaScript
 * Handles shopping cart functionality and product management
 */

// Shopping cart state
let cart = [];
let cartCount = 0;
let totalPrice = 0;

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get all add to cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    // Add click event listener to each button
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get product details from data attributes
            const productName = this.getAttribute('data-product');
            const productPrice = parseFloat(this.getAttribute('data-price'));
            
            // Add product to cart
            addToCart(productName, productPrice);
            
            // Update button state temporarily
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="bi bi-check"></i> Added!';
            this.classList.remove('btn-primary');
            this.classList.add('btn-success');
            
            // Reset button after 1 second
            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.remove('btn-success');
                this.classList.add('btn-primary');
            }, 1000);
        });
    });
    
    // Clear cart button
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    // Checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Event delegation for cart item buttons (update quantity, remove)
    const cartItemsElement = document.getElementById('cartItems');
    if (cartItemsElement) {
        cartItemsElement.addEventListener('click', function(e) {
            const button = e.target.closest('button');
            if (!button) return;
            
            const action = button.getAttribute('data-action');
            const itemName = button.closest('li').querySelector('strong').textContent;
            
            if (action === 'increase') {
                updateQuantity(itemName, 1);
            } else if (action === 'decrease') {
                updateQuantity(itemName, -1);
            } else if (action === 'remove') {
                removeFromCart(itemName);
            }
        });
    }
    
    // Load cart from localStorage if available
    loadCartFromStorage();
    
    // Add animation on scroll for product cards using common utility
    initScrollAnimations('.product-card', 'fade-in');
    
    // Console message to confirm script loaded
    console.log('Products JavaScript loaded successfully');
});

/**
 * Add product to shopping cart
 * @param {string} name - Product name
 * @param {number} price - Product price
 */
function addToCart(name, price) {
    // Check if product already exists in cart
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        // Increment quantity if product exists
        existingItem.quantity++;
    } else {
        // Add new product to cart
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    // Update cart count and total price
    cartCount++;
    totalPrice += price;
    
    // Update UI
    updateCartUI();
    
    // Save cart to localStorage
    saveCartToStorage();
    
    // Log action for debugging
    console.log(`Added to cart: ${name} - $${price}`);
}

/**
 * Remove product from shopping cart
 * @param {string} name - Product name to remove
 */
function removeFromCart(name) {
    const itemIndex = cart.findIndex(item => item.name === name);
    
    if (itemIndex !== -1) {
        const item = cart[itemIndex];
        
        // Update cart count and total price
        cartCount -= item.quantity;
        totalPrice -= (item.price * item.quantity);
        
        // Remove item from cart array
        cart.splice(itemIndex, 1);
        
        // Update UI
        updateCartUI();
        
        // Save cart to localStorage
        saveCartToStorage();
        
        // Log action for debugging
        console.log(`Removed from cart: ${name}`);
    }
}

/**
 * Update quantity of a product in cart
 * @param {string} name - Product name
 * @param {number} change - Quantity change (+1 or -1)
 */
function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    
    if (item) {
        if (change > 0) {
            // Increase quantity
            item.quantity++;
            cartCount++;
            totalPrice += item.price;
        } else if (change < 0 && item.quantity > 1) {
            // Decrease quantity (but not below 1)
            item.quantity--;
            cartCount--;
            totalPrice -= item.price;
        }
        
        // Update UI
        updateCartUI();
        
        // Save cart to localStorage
        saveCartToStorage();
        
        // Log action for debugging
        console.log(`Updated quantity for: ${name} - New quantity: ${item.quantity}`);
    }
}

/**
 * Update cart UI elements
 */
function updateCartUI() {
    // Update cart counter
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
    
    // Update total items
    const totalItemsElement = document.getElementById('totalItems');
    if (totalItemsElement) {
        totalItemsElement.textContent = cartCount;
    }
    
    // Update total price
    const totalPriceElement = document.getElementById('totalPrice');
    if (totalPriceElement) {
        totalPriceElement.textContent = '$' + totalPrice.toFixed(2);
    }
    
    // Update cart items list
    const cartItemsElement = document.getElementById('cartItems');
    if (cartItemsElement) {
        if (cart.length === 0) {
            cartItemsElement.innerHTML = '<p class="text-muted">Your cart is empty. Add some products!</p>';
        } else {
            let cartHTML = '<ul class="list-group">';
            cart.forEach(item => {
                cartHTML += `
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${item.name}</strong>
                            <br>
                            <small class="text-muted">$${item.price.toFixed(2)} x ${item.quantity}</small>
                        </div>
                        <div class="d-flex align-items-center">
                            <button class="btn btn-sm btn-outline-secondary me-1" data-action="decrease">-</button>
                            <span class="mx-2">${item.quantity}</span>
                            <button class="btn btn-sm btn-outline-secondary me-2" data-action="increase">+</button>
                            <button class="btn btn-sm btn-outline-danger" data-action="remove">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </li>
                `;
            });
            cartHTML += '</ul>';
            cartItemsElement.innerHTML = cartHTML;
        }
    }
}

/**
 * Clear all items from cart
 */
function clearCart() {
    if (cart.length === 0) {
        alert('Your cart is already empty!');
        return;
    }
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        cartCount = 0;
        totalPrice = 0;
        
        // Update UI
        updateCartUI();
        
        // Save cart to localStorage
        saveCartToStorage();
        
        // Log action for debugging
        console.log('Cart cleared');
    }
}

/**
 * Checkout function
 */
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products before checkout!');
        return;
    }
    
    const orderSummary = cart.map(item => 
        `${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    
    const message = `Order Summary:\n\n${orderSummary}\n\nTotal: $${totalPrice.toFixed(2)}\n\nThank you for your order!`;
    
    alert(message);
    
    // Clear cart after checkout
    cart = [];
    cartCount = 0;
    totalPrice = 0;
    
    // Update UI
    updateCartUI();
    
    // Save cart to localStorage
    saveCartToStorage();
    
    // Log action for debugging
    console.log('Checkout completed');
}

/**
 * Save cart to localStorage
 */
function saveCartToStorage() {
    safeLocalStorage('shoppingCart', cart, 'set');
    safeLocalStorage('cartCount', cartCount, 'set');
    safeLocalStorage('totalPrice', totalPrice, 'set');
}

/**
 * Load cart from localStorage
 */
function loadCartFromStorage() {
    const savedCart = safeLocalStorage('shoppingCart', null, 'get');
    const savedCartCount = safeLocalStorage('cartCount', null, 'get');
    const savedTotalPrice = safeLocalStorage('totalPrice', null, 'get');
    
    if (savedCart) {
        cart = savedCart;
    }
    
    if (savedCartCount) {
        cartCount = savedCartCount;
    }
    
    if (savedTotalPrice) {
        totalPrice = savedTotalPrice;
    }
    
    // Update UI with loaded data
    updateCartUI();
    
    // Log action for debugging
    console.log('Cart loaded from storage');
}
