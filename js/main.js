class TechStore {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('techstore-cart')) || [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateCartCount();
        this.loadProducts();
    }

    bindEvents() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) {
                this.addToCart(e.target.dataset.productId);
            }
            
            if (e.target.classList.contains('nav-link')) {
                e.preventDefault();
                this.scrollToSection(e.target.getAttribute('href'));
            }
        });
    }

    loadProducts() {
        const products = [
            {
                id: 1,
                name: "MacBook Pro M2",
                category: "Laptops",
                price: 2499,
                image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
                features: ["Chip M2", "16GB RAM", "1TB SSD", "Retina Display"]
            },
            {
                id: 2,
                name: "iPhone 15 Pro",
                category: "Smartphones",
                price: 1199,
                image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
                features: ["Chip A17 Pro", "5G", "48MP Camera", "Titanium"]
            },
            {
                id: 3,
                name: "Samsung Odyssey",
                category: "Monitores",
                price: 799,
                image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
                features: ["49' Curvo", "240Hz", "QHD", "HDR1000"]
            },
            {
                id: 4,
                name: "Sony WH-1000XM5",
                category: "Áudio",
                price: 399,
                image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=300&fit=crop",
                features: ["Noise Canceling", "30h Battery", "Hi-Res", "Touch Control"]
            },
            {
                id: 5,
                name: "iPad Air",
                category: "Tablets",
                price: 749,
                image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
                features: ["Chip M1", "10.9'", "5G", "Apple Pencil"]
            },
            {
                id: 6,
                name: "Apple Watch Ultra",
                category: "Wearables",
                price: 799,
                image: "https://images.unsplash.com/photo-1579586337278-3f4364269b5a?w=400&h=300&fit=crop",
                features: ["Titanium", "GPS", "Heart Monitor", "Waterproof"]
            }
        ];

        this.renderProducts(products);
    }

    renderProducts(products) {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        grid.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">Tecnologia de ponta para profissionais criativos.</p>
                <div class="product-price">$${product.price}</div>
                <ul class="product-features">
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">
                    Adicionar ao Carrinho
                </button>
            </div>
        `).join('');
    }

    addToCart(productId) {
        const product = this.getProductById(productId);
        if (product) {
            this.cart.push({...product, cartId: Date.now()});
            this.saveCart();
            this.updateCartCount();
            this.showNotification(`${product.name} adicionado ao carrinho!`);
        }
    }

    getProductById(id) {
        const products = [
            {id: 1, name: "MacBook Pro M2", price: 2499},
            {id: 2, name: "iPhone 15 Pro", price: 1199},
            {id: 3, name: "Samsung Odyssey", price: 799},
            {id: 4, name: "Sony WH-1000XM5", price: 399},
            {id: 5, name: "iPad Air", price: 749},
            {id: 6, name: "Apple Watch Ultra", price: 799}
        ];
        return products.find(p => p.id == id);
    }

    updateCartCount() {
        const countElement = document.getElementById('cart-count');
        if (countElement) {
            countElement.textContent = this.cart.length;
        }
    }

    saveCart() {
        localStorage.setItem('techstore-cart', JSON.stringify(this.cart));
    }

    scrollToSection(sectionId) {
        const section = document.querySelector(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #10b981;
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            z-index: 10000;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

const techStore = new TechStore();