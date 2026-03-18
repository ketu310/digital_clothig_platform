/**
 * ShopHub Products Data
 * Inventory tracking per size, real images from Unsplash
 */

const products = [
    {
        id: 1,
        name: "Women's Floral Printed Kurti",
        category: "Women",
        price: 999,
        discount: 50,
        image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=530&fit=crop&q=80",
        sizes: ["XS", "S", "M", "L", "XL"],
        inventory: { "XS": 10, "S": 15, "M": 20, "L": 18, "XL": 8 },
        color: "Blue",
        freeDelivery: true,
        trending: true,
        popular: true,
        keywords: ["kurti", "women", "floral", "ethnic", "top", "printed", "summer"],
        specs: { material: "Cotton", neckStyle: "Round Neck", pattern: "Floral Print" },
        description: "A beautiful floral printed kurti made from 100% soft cotton. Perfect for casual and festive occasions. Features a classic round neck design with comfortable fit for all-day wear."
    },
    {
        id: 2,
        name: "Men's Slim Fit Polo T-Shirt",
        category: "Men",
        price: 799,
        discount: 40,
        image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400&h=530&fit=crop&q=80",
        sizes: ["S", "M", "L", "XL", "XXL"],
        inventory: { "S": 12, "M": 25, "L": 30, "XL": 20, "XXL": 10 },
        color: "Navy Blue",
        freeDelivery: true,
        trending: true,
        popular: false,
        keywords: ["polo", "men", "t-shirt", "tshirt", "slim fit", "casual", "top"],
        specs: { material: "Cotton Pique", neckStyle: "Polo Collar", pattern: "Solid" },
        description: "A premium slim fit polo t-shirt crafted from high-quality cotton pique fabric. Features a classic polo collar, short sleeves, and a clean solid look perfect for both casual and semi-formal occasions."
    },
    {
        id: 3,
        name: "Kids Graphic Hoodie",
        category: "Kids",
        price: 899,
        discount: 30,
        image: "https://images.pexels.com/photos/6034790/pexels-photo-6034790.jpeg?auto=compress&cs=tinysrgb&w=400&h=530&fit=crop",
        sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
        inventory: { "3-4Y": 8, "5-6Y": 12, "7-8Y": 15, "9-10Y": 10 },
        color: "Red",
        freeDelivery: false,
        trending: false,
        popular: true,
        keywords: ["kids", "hoodie", "graphic", "children", "sweatshirt", "boys", "girls"],
        specs: { material: "Fleece Blend", neckStyle: "Hooded", pattern: "Graphic Print" },
        description: "A cozy and vibrant kids graphic hoodie made from soft fleece blend fabric. Features a fun graphic print, kangaroo pocket, and adjustable drawstring hood. Perfect for playtime and casual outings."
    },
    {
        id: 4,
        name: "Women's Summer Maxi Dress",
        category: "Women",
        price: 1499,
        discount: 45,
        image: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=400&h=530&fit=crop&q=80",
        sizes: ["XS", "S", "M", "L", "XL"],
        inventory: { "XS": 6, "S": 14, "M": 18, "L": 12, "XL": 3 },
        color: "Multicolor",
        freeDelivery: true,
        trending: true,
        popular: true,
        keywords: ["dress", "women", "maxi", "summer", "casual", "long dress", "floral"],
        specs: { material: "Chiffon", neckStyle: "V-Neck", pattern: "Floral" },
        description: "An elegant summer maxi dress in lightweight chiffon fabric. The flowy silhouette and vibrant floral print make it perfect for beach outings, vacations, and summer parties."
    },
    {
        id: 5,
        name: "Men's Regular Fit Cargo Pants",
        category: "Men",
        price: 1299,
        discount: 35,
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=530&fit=crop&q=80",
        sizes: ["28", "30", "32", "34", "36"],
        inventory: { "28": 8, "30": 20, "32": 25, "34": 18, "36": 10 },
        color: "Olive Green",
        freeDelivery: false,
        trending: false,
        popular: true,
        keywords: ["cargo", "pants", "men", "trousers", "regular fit", "bottoms"],
        specs: { material: "Cotton Twill", neckStyle: "N/A", pattern: "Solid" },
        description: "Durable and stylish regular fit cargo pants made from sturdy cotton twill. Features multiple utility pockets, adjustable waistband, and a relaxed fit offering both comfort and functionality."
    },
    {
        id: 6,
        name: "Kids Denim Jacket",
        category: "Kids",
        price: 1199,
        discount: 40,
        image: "https://images.pexels.com/photos/12158341/pexels-photo-12158341.jpeg?auto=compress&cs=tinysrgb&w=400&h=530&fit=crop",
        sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y"],
        inventory: { "3-4Y": 5, "5-6Y": 10, "7-8Y": 12, "9-10Y": 8, "11-12Y": 2 },
        color: "Blue",
        freeDelivery: true,
        trending: true,
        popular: false,
        keywords: ["kids", "denim", "jacket", "children", "outerwear", "jeans jacket"],
        specs: { material: "Denim", neckStyle: "Shirt Collar", pattern: "Solid" },
        description: "A classic kids denim jacket made from quality denim fabric. Features button front closure, chest pockets, and a timeless design that pairs well with any outfit."
    },
    {
        id: 7,
        name: "Women's Embroidered Ethnic saree",
        category: "Women",
        price: 2499,
        discount: 55,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=530&fit=crop&q=80",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        inventory: { "XS": 4, "S": 8, "M": 14, "L": 16, "XL": 10, "XXL": 5 },
        color: "Green",
        freeDelivery: true,
        trending: true,
        popular: true,
        keywords: ["ethnic", "suit", "women", "embroidered", "salwar", "traditional", "kurti", "festive"],
        specs: { material: "Cotton Silk", neckStyle: "Boat Neck", pattern: "Embroidered" },
        description: "A stunning embroidered ethnic suit in premium cotton silk fabric. The intricate embroidery work, elegant boat neck, and flowing silhouette make it perfect for festivals and special occasions."
    },
    {
        id: 8,
        name: "Men's Formal Dress Shirt",
        category: "Men",
        price: 1099,
        discount: 30,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=530&fit=crop&q=80",
        sizes: ["S", "M", "L", "XL", "XXL"],
        inventory: { "S": 10, "M": 22, "L": 28, "XL": 16, "XXL": 8 },
        color: "White",
        freeDelivery: false,
        trending: false,
        popular: true,
        keywords: ["formal", "shirt", "men", "office", "dress shirt", "white shirt"],
        specs: { material: "Cotton", neckStyle: "Spread Collar", pattern: "Solid" },
        description: "A crisp and refined formal dress shirt in premium cotton fabric. Features a spread collar, button-down placket, and a tailored fit that ensures a polished look for office and formal events."
    },
    {
        id: 9,
        name: "Kids Printed Cotton T-Shirt",
        category: "Kids",
        price: 499,
        discount: 20,
        image: "https://images.pexels.com/photos/4144147/pexels-photo-4144147.jpeg?auto=compress&cs=tinysrgb&w=400&h=530&fit=crop",
        sizes: ["2-3Y", "3-4Y", "5-6Y", "7-8Y"],
        inventory: { "2-3Y": 15, "3-4Y": 20, "5-6Y": 18, "7-8Y": 12 },
        color: "Yellow",
        freeDelivery: false,
        trending: false,
        popular: true,
        keywords: ["kids", "t-shirt", "tshirt", "printed", "cotton", "children", "boys", "girls", "top"],
        specs: { material: "100% Cotton", neckStyle: "Round Neck", pattern: "Cartoon Print" },
        description: "A fun and comfortable kids printed cotton t-shirt made from 100% soft cotton. Features cheerful cartoon prints that kids love, with a comfortable round neck and easy-wear fit."
    },
    {
        id: 10,
        name: "men's Casual Denim Jacket",
        category: "Women",
        price: 1799,
        discount: 42,
        image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=400&h=530&fit=crop&q=80",
        sizes: ["XS", "S", "M", "L", "XL"],
        inventory: { "XS": 6, "S": 12, "M": 16, "L": 10, "XL": 4 },
        color: "Light Blue",
        freeDelivery: true,
        trending: true,
        popular: false,
        keywords: ["denim", "jacket", "women", "casual", "outerwear", "jeans jacket"],
        specs: { material: "Denim", neckStyle: "Shirt Collar", pattern: "Solid" },
        description: "A versatile casual denim jacket for women, crafted from quality stretch denim for a comfortable fit. Features classic button closure, chest and side pockets, and a timeless design that goes with everything."
    },
    {
        id: 11,
        name: "Men's Striped Casual Shirt",
        category: "Men",
        price: 899,
        discount: 40,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=530&fit=crop&q=80",
        sizes: ["S", "M", "L", "XL", "XXL"],
        inventory: { "S": 9, "M": 18, "L": 22, "XL": 14, "XXL": 6 },
        color: "Blue & White",
        freeDelivery: false,
        trending: true,
        popular: false,
        keywords: ["striped", "shirt", "men", "casual", "half sleeve"],
        specs: { material: "Cotton", neckStyle: "Regular Collar", pattern: "Stripes" },
        description: "A stylish striped casual shirt in breathable cotton fabric. The classic stripe pattern with a relaxed regular collar makes it a versatile wardrobe staple for casual outings and weekend wear."
    },
    {
        id: 12,
        name: "Women's High Waist Leggings",
        category: "Women",
        price: 699,
        discount: 35,
        image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=530&fit=crop&q=80",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        inventory: { "XS": 20, "S": 30, "M": 35, "L": 28, "XL": 18, "XXL": 10 },
        color: "Black",
        freeDelivery: true,
        trending: false,
        popular: true,
        keywords: ["leggings", "women", "high waist", "yoga", "workout", "bottoms"],
        specs: { material: "Polyester Spandex", neckStyle: "N/A", pattern: "Solid" },
        description: "Premium high waist leggings designed for maximum comfort and flexibility. Made from moisture-wicking polyester-spandex blend, perfect for yoga, workouts, or everyday casual wear."
    }
];

/* ==================== INVENTORY MANAGEMENT ==================== */

/**
 * Get live inventory - merges base inventory with any saved overrides from orders
 * This allows stock to persist across page loads after orders are placed
 */
function getLiveInventory() {
    const saved = localStorage.getItem('inventoryOverrides');
    if (!saved) return null;
    return JSON.parse(saved);
}

/**
 * Get stock count for a specific product + size (accounts for placed orders)
 */
function getInventory(productId, size) {
    const overrides = getLiveInventory();
    if (overrides && overrides[productId] && overrides[productId][size] !== undefined) {
        return overrides[productId][size];
    }
    const product = products.find(p => p.id === productId);
    if (!product || !product.inventory) return 0;
    return product.inventory[size] || 0;
}

/**
 * Check if a specific size is in stock
 */
function isInStock(productId, size) {
    return getInventory(productId, size) > 0;
}

/**
 * Deduct stock for all items in a placed order.
 * Saves updated inventory to localStorage so it persists across pages.
 * @param {Array} cartItems - Array of { id, selectedSize, quantity }
 */
function deductInventoryForOrder(cartItems) {
    // Start with current live inventory (or clone base inventory)
    const overrides = getLiveInventory() || {};

    cartItems.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;

        const productId = item.id;
        const size = item.selectedSize;

        // Initialize this product in overrides if not present
        if (!overrides[productId]) {
            overrides[productId] = { ...product.inventory };
        }

        // Current stock (from overrides or base)
        const currentStock = overrides[productId][size] !== undefined
            ? overrides[productId][size]
            : (product.inventory[size] || 0);

        // Deduct (never go below 0)
        overrides[productId][size] = Math.max(0, currentStock - item.quantity);
    });

    localStorage.setItem('inventoryOverrides', JSON.stringify(overrides));
}

/**
 * Get effective inventory object for a product (with overrides applied)
 * Used by product_details.html to show current stock
 */
function getEffectiveInventory(productId) {
    const overrides = getLiveInventory();
    const product = products.find(p => p.id === productId);
    if (!product) return {};

    const base = { ...product.inventory };
    if (!overrides || !overrides[productId]) return base;

    return { ...base, ...overrides[productId] };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, getInventory, isInStock, deductInventoryForOrder, getEffectiveInventory };
}