const products = [
    {
        id: 1,
        name: "Classic White T-Shirt",
        price: 300,
        image: "https://images.pexels.com/photos/4066293/pexels-photo-4066293.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        category: "tshirt"
    },
    {
        id: 2,
        name: "Vintage Blue Jeans",
        price: 600,
        image: "https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        category: "jeans"
    },
    {
        id: 3,
        name: "Black Graphic T-Shirt",
        price: 250,
        image: "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        category: "tshirt"
    },
    {
        id: 4,
        name: "Slim Fit Dark Jeans",
        price: 750,
        image: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        category: "jeans"
    }
];

let cartItems = [];
let activeCategory = 'all';

const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const categoryButtons = document.querySelectorAll('.category-btn');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});


categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        activeCategory = button.dataset.category;
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll(`[data-category="${activeCategory}"]`)
            .forEach(btn => btn.classList.add('active'));
        renderProduList.remove('active');
    });
});


function addToCart(productId) {
    cartItems.push(productId);
    cartCount.textContent = cartItems.length;

    cartCount.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);
}


function renderProducts() {
    const filteredProducts = activeCategory === 'all'
        ? products
        : products.filter(product => product.category === activeCategory);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
        </div>
    `).join('');
}


renderProducts();
