// Product Data - Add your products here manually with product types and colors
const products = {
    lenovo: [
        {
            id: 1,
            name: "ThinkPad X1 Carbon G12 ",
            price: "₱126,146.83 ",
            image: "lenovo/ThinkPad X1 Carbon G12.png",
            description: "Intel® Core™ Ultra 7 155H Processor (E-cores up to 3.80 GHz P-cores up to 4.80 GHz) <br>Windows 11 Pro 64 <br>Integrated Intel® Arc™ Graphics <br>32 GB LPDDR5X-7500MT/s (Soldered) <br>1 TB SSD M.2 2280 PCIe Gen4 Performance TLC Opal",
            type: "laptops",
            color: "Black"
        },
        {
            id: 2,
            name: "ThinkPad T14s G5",
            price: "90,641.99",
            image: "lenovo/ThinkPad T14s G5.png",
            description: "Intel® Core™ Ultra 7 155U Processor (E-cores up to 3.80 GHz P-cores up to 4.80 GHz) <br>Windows 11 Pro 64 <br>Integrated Intel® Graphics <br>16 GB LPDDR5X-7500MHz (Soldered) <br>512 GB SSD M.2 2280 PCIe",
            type: "laptops",
            color: "Thunder Black"
        }
    ],
    hp: [
        {
            id: 3,
            name: "HP Pavilion",
            price: "₱55,000",
            image: "asus/asusimage1.png",
            description: "Versatile laptop for everyday use.",
            type: "laptops",
            color: "Silver"
        },
        {
            id: 4,
            name: "HP Elite Dragonfly",
            price: "₱95,000",
            image: "asus/asusimage1.png",
            description: "Ultra-lightweight business laptop.",
            type: "laptops",
            color: "Dragonfly Blue"
        }
    ],
    asus: [
        {
            id: 5,
            name: "ASUS ROG Phone",
            price: "₱50,000",
            image: "asus/asusimage1.png",
            description: "Ultimate gaming smartphone.",
            type: "smartphones",
            color: "Phantom Black"
        },
        {
            id: 6,
            name: "ASUS ZenBook",
            price: "₱65,000",
            image: "asus/asusimage1.png",
            description: "Sleek and powerful ultrabook.",
            type: "laptops",
            color: "Pine Grey"
        },
        {
            id: 7,
            name: "ASUS Gaming Headset",
            price: "₱8,500",
            image: "asus/asusimage1.png",
            description: "Immersive gaming audio experience.",
            type: "audio",
            color: "Black"
        }
    ],
    acer: [
        {
            id: 5,
            name: "Acer ROG Phone",
            price: "₱50,000",
            image: "asus/asusimage1.png",
            description: "Ultimate gaming smartphone.",
            type: "smartphones",
            color: "Silver"
        },
        {
            id: 6,
            name: "Acer ZenBook",
            price: "₱65,000",
            image: "asus/asusimage1.png",
            description: "Sleek and powerful ultrabook.",
            type: "laptops",
            color: "Gold"
        },
        {
            id: 7,
            name: "Acer Gaming Headset",
            price: "₱8,500",
            image: "asus/asusimage1.png",
            description: "Immersive gaming audio experience.",
            type: "audio",
            color: "Red"
        }
    ],
    epson: [
        {
            id: 5,
            name: "Epson Printer",
            price: "₱50,000",
            image: "asus/asusimage1.png",
            description: "Epson Printer",
            type: "printer",
            color: "White"
        },
        {
            id: 6,
            name: "Epson Printer",
            price: "₱65,000",
            image: "asus/asusimage1.png",
            description: "Sleek and powerful ultrabook.",
            type: "printer",
            color: "Black"
        },
        {
            id: 7,
            name: "Epson Printer",
            price: "₱8,500",
            image: "asus/asusimage1.png",
            description: "Epson Printer",
            type: "printer",
            color: "Grey"
        }
    ],
    jbl: [
        {
            id: 5,
            name: "JBL Speaker",
            price: "₱50,000",
            image: "asus/asusimage1.png",
            description: "JBL Speaker",
            type: "printer",
            color: "Blue"
        },
        {
            id: 6,
            name: "JBL Speaker",
            price: "₱65,000",
            image: "asus/asusimage1.png",
            description: "JBL Speaker",
            type: "printer",
            color: "Red"
        },
        {
            id: 7,
            name: "JBL Speaker",
            price: "₱8,500",
            image: "asus/asusimage1.png",
            description: "JBL Speaker",
            type: "printer",
            color: "Black"
        }
    ]
};

// Current state
let currentBrand = 'lenovo';
let currentFilter = 'all';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Check if there's a hash in the URL on page load
    const hash = window.location.hash.substring(1); // Remove the # symbol
    const validSections = ['home', 'brands', 'product-type', 'about-us'];
    
    if (hash && validSections.includes(hash)) {
        // Update active nav link based on hash
        updateActiveNavLink(hash);
        loadSection(hash);
    } else {
        // Default to home
        updateActiveNavLink('home');
        loadSection('home');
    }
    
    setupNavigation();
    setupModal();
});

// Navigation setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            
            // Update URL hash
            window.location.hash = section;
            
            // Update active state
            updateActiveNavLink(section);
            
            // Load section
            loadSection(section);
            
            // Close mobile menu
            navMenu.classList.remove('active');
        });
    });

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Update active navigation link
function updateActiveNavLink(section) {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('data-section') === section) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Load section dynamically
async function loadSection(section) {
    const container = document.getElementById('content-container');
    
    try {
        const response = await fetch(`${section}/${section}.html`);
        const html = await response.text();
        
        // Fade out
        container.style.opacity = '0';
        
        setTimeout(() => {
            container.innerHTML = html;
            
            // Initialize section-specific functionality
            if (section === 'brands') {
                initBrands();
            } else if (section === 'product-type') {
                initProductTypes();
            }
            
            // Fade in
            container.style.opacity = '1';
        }, 200);
        
    } catch (error) {
        console.error('Error loading section:', error);
        container.innerHTML = '<div class="section-container"><h2>Error loading content</h2></div>';
    }
}

// Initialize brands section
function initBrands() {
    const brandTabs = document.querySelectorAll('.brand-tab');
    
    brandTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            brandTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const brand = tab.getAttribute('data-brand');
            currentBrand = brand;
            displayProducts(brand);
        });
    });
    
    // Display initial products
    displayProducts(currentBrand);
}

// Display products for selected brand
function displayProducts(brand) {
    const grid = document.getElementById('product-grid');
    const brandProducts = products[brand];
    
    if (!brandProducts || brandProducts.length === 0) {
        grid.innerHTML = '<p class="no-products">No products available for this brand.</p>';
        return;
    }
    
    grid.innerHTML = brandProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">${product.price}</p>
            ${product.color ? `<p class="product-color">Color: ${product.color}</p>` : ''}
            <button class="view-details" onclick="showProductDetails(${product.id}, '${brand}')">View Details</button>
        </div>
    `).join('');
}

// Show product details in modal
function showProductDetails(productId, brand) {
    const product = products[brand].find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="modal-image">
        <h2>${product.name}</h2>
        <p class="modal-price">${product.price}</p>
        ${product.color ? `<p class="modal-color"><strong>Color:</strong> ${product.color}</p>` : ''}
        <p class="modal-description">${product.description || 'No description available.'}</p>
        ${product.type ? `<p class="modal-category"><strong>Category:</strong> ${product.type.charAt(0).toUpperCase() + product.type.slice(1)}</p>` : ''}
    `;
    
    modal.style.display = 'block';
}

// Setup modal
function setupModal() {
    const modal = document.getElementById('product-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Initialize product types section
function initProductTypes() {
    const typeCards = document.querySelectorAll('.type-card');
    
    typeCards.forEach(card => {
        card.addEventListener('click', () => {
            const categoryName = card.querySelector('h3').textContent.toLowerCase();
            displayProductsByType(categoryName);
        });
    });
}

// Display products filtered by type
function displayProductsByType(type) {
    // Map category names to product types
    const typeMap = {
        'smartphones': 'smartphones',
        'laptops': 'laptops',
        'audio': 'audio',
        'tvs': 'tvs',
        'wearables': 'wearables',
        'gaming': 'gaming',
        'cameras': 'cameras',
        'accessories': 'accessories',
        'printers': 'printers'
    };
    
    const productType = typeMap[type];
    const container = document.getElementById('content-container');
    
    // Collect all products of this type from all brands
    let filteredProducts = [];
    Object.keys(products).forEach(brand => {
        products[brand].forEach(product => {
            if (product.type === productType) {
                filteredProducts.push({...product, brand: brand});
            }
        });
    });
    
    // Create filtered view HTML
    const html = `
        <section class="section-container">
            <div class="category-header">
                <button class="back-button" onclick="loadSection('product-type')">← Back to Categories</button>
                <h2 class="section-title">${type.charAt(0).toUpperCase() + type.slice(1)}</h2>
            </div>
            
            <div class="product-grid" id="filtered-product-grid">
                ${filteredProducts.length > 0 ? filteredProducts.map(product => `
                    <div class="product-card" data-product-id="${product.id}">
                        <div class="product-brand-badge">${product.brand.toUpperCase()}</div>
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">${product.price}</p>
                        ${product.color ? `<p class="product-color">Color: ${product.color}</p>` : ''}
                        <button class="view-details" onclick="showProductDetails(${product.id}, '${product.brand}')">View Details</button>
                    </div>
                `).join('') : '<p class="no-products">No products found in this category yet. Check back soon!</p>'}
            </div>
        </section>
    `;
    
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = html;
        container.style.opacity = '1';
    }, 200);
}