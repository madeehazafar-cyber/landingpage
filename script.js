// Initialize cart
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');

// Add to Cart functionality
const addToCartButtons = document.querySelectorAll('.add-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        cartCount++;
        cartCountElement.textContent = cartCount;
        
        // Visual feedback
        const originalText = this.textContent;
        this.textContent = '✓ Added!';
        this.style.background = 'linear-gradient(90deg, #F7931E, #FFB72B)';
        
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
        }, 1500);
    });
});

// Cart button click
document.querySelector('.cart-btn').addEventListener('click', function() {
    if (cartCount === 0) {
        alert('Your cart is empty. Start shopping!');
    } else {
        alert(`You have ${cartCount} item${cartCount !== 1 ? 's' : ''} in your cart!`);
    }
});

// Newsletter subscription
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const emailInput = document.querySelector('.newsletter-input');
    const email = emailInput.value.trim();
    
    if (email && email.includes('@')) {
        alert('Thank you for subscribing! Check your email for a 20% discount code.');
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
    }
});

// Search functionality
document.querySelector('.search-btn').addEventListener('click', function() {
    const searchInput = document.querySelector('.search-input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        alert(`Searching for: "${searchTerm}"\n\n(Links are non-functional in this recreation)`);
        searchInput.value = '';
    }
});

// Search on Enter key
document.querySelector('.search-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.querySelector('.search-btn').click();
    }
});

// Category navigation
document.querySelectorAll('.cat-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.cat-link').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
    });
});

// Category cards
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const categoryName = this.querySelector('h3').textContent;
        alert(`You selected: ${categoryName}\n\n(Navigation links are non-functional in this recreation)`);
    });
});

// Hero CTA button
document.querySelector('.hero-cta').addEventListener('click', function() {
    document.querySelector('.trending-section').scrollIntoView({ behavior: 'smooth' });
});

// Action items
document.querySelectorAll('.action-item').forEach(item => {
    item.addEventListener('click', function() {
        const label = this.querySelector('.label').textContent;
        alert(`${label} clicked\n\n(Navigation links are non-functional in this recreation)`);
    });
});

// Footer links
document.querySelectorAll('.footer-col a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        alert(`${this.textContent}\n\n(Navigation links are non-functional in this recreation)`);
    });
});

// View All links
document.querySelectorAll('.view-all').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        alert('View All - More products would load here\n\n(Navigation links are non-functional in this recreation)');
    });
});

// Log on load
console.log('TEMU Homepage Recreation - All systems loaded successfully!');
console.log('This is a school recreation project. Links do not navigate.');
