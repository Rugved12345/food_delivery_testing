document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Shopping Cart Logic
    let cart = [];
    const cartBtn = document.getElementById('cartBtn');
    const closeCart = document.getElementById('closeCart');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCountDisplay = document.getElementById('cartCount');
    const cartTotalDisplay = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    // Open Cart
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
    });

    // Close Cart
    const closeCartFunc = () => {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
    };

    closeCart.addEventListener('click', closeCartFunc);
    cartOverlay.addEventListener('click', closeCartFunc);

    // Add item to cart
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const img = btn.getAttribute('data-img');

            addItemToCart(id, name, price, img);
            
            // Animation feedback on button
            const originalHtml = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
            btn.style.backgroundColor = 'var(--success)';
            btn.style.color = 'var(--white)';
            
            setTimeout(() => {
                btn.innerHTML = originalHtml;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 1000);
            
            // Automatically open cart to show it was added
            // cartSidebar.classList.add('open');
            // cartOverlay.classList.add('active');
        });
    });

    function addItemToCart(id, name, price, img) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id, name, price, img, quantity: 1 });
        }
        updateCartUI();
    }

    function changeQuantity(id, delta) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(product => product.id !== id);
            }
            updateCartUI();
        }
    }

    function removeItem(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    }

    function updateCartUI() {
        // Update total items count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountDisplay.textContent = totalItems;

        // Clear container
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty.</div>';
            cartTotalDisplay.textContent = '$0.00';
            checkoutBtn.classList.add('disabled');
            return;
        }

        checkoutBtn.classList.remove('disabled');
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItemHTML = `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-actions">
                            <button class="qty-btn minus" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
                            <span class="qty-display">${item.quantity}</span>
                            <button class="qty-btn plus" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
                            <button class="remove-item" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            `;
            cartItemsContainer.insertAdjacentHTML('beforeend', cartItemHTML);
        });

        cartTotalDisplay.textContent = `$${total.toFixed(2)}`;

        // Attach event listeners to new buttons
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                changeQuantity(btn.getAttribute('data-id'), 1);
            });
        });

        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                changeQuantity(btn.getAttribute('data-id'), -1);
            });
        });

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Find nearest button in case icon is clicked
                const button = e.target.closest('.remove-item');
                if(button) removeItem(button.getAttribute('data-id'));
            });
        });
    }
    
    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if(cart.length > 0) {
            alert('Proceeding to checkout with total: ' + cartTotalDisplay.textContent);
            cart = [];
            updateCartUI();
            closeCartFunc();
        }
    });
});
