/**
 * Nammastreet - User Logic
 * Handles vendor data, rendering, filtering, and user interactions.
 */

// --- Mock Data ---
const defaultVendors = [
    {
        id: 1,
        name: "Tea Corner",
        category: "tea",
        priceRange: "low",
        purpose: "food",
        studentFriendly: true,
        isOpen: true,
        rating: 4.5,
        totalRatings: 85,
        approved: true,
        image: "assets/tea_corner.png",
        description: "Authentic masala tea and hot snacks. A favorite hangout spot for students.",
        address: "45, North Car Street, Near Temple",
        special: true,
        menu: [
            { name: "Masala Tea", price: 12 },
            { name: "Ginger Tea", price: 15 },
            { name: "Bun Butter", price: 20 },
            { name: "Samosa", price: 15 }
        ]
    },
    {
        id: 2,
        name: "Sri Krishna Flowers",
        category: "flowers",
        priceRange: "medium",
        purpose: "stationery",
        studentFriendly: false,
        isOpen: true,
        rating: 4.8,
        totalRatings: 12,
        approved: true,
        image: "assets/sri_krishna_flowers.png",
        description: "Fresh flowers for all occasions. Garlands and bouquets available.",
        address: "12, Market Road, Opp. Bus Stand",
        special: false,
        menu: [
            { name: "Jasmine String (1 ft)", price: 40 },
            { name: "Rose Garland", price: 150 },
            { name: "Lotus", price: 20 }
        ]
    },
    {
        id: 3,
        name: "Annapoorna Mess",
        category: "food",
        priceRange: "low",
        purpose: "food",
        studentFriendly: true,
        isOpen: true,
        rating: 4.2,
        totalRatings: 230,
        approved: true,
        image: "assets/annapoorna_mess.png",
        description: "Homely meals at affordable prices. Unlimited rice.",
        address: "88, College Road",
        special: true,
        menu: [
            { name: "Full Meals", price: 80 },
            { name: "Variety Rice", price: 40 },
            { name: "Omelette", price: 20 }
        ]
    },
    {
        id: 4,
        name: "Raja Petty Shop",
        category: "petty",
        priceRange: "low",
        purpose: "utility",
        studentFriendly: true,
        isOpen: false,
        rating: 3.9,
        totalRatings: 45,
        approved: true,
        image: "assets/raja_petty_shop.png",
        description: "All daily essentials, recharge, and snacks available.",
        address: "Corner layout, 4th Cross",
        special: false,
        menu: [
            { name: "Biscuit Packet", price: 10 },
            { name: "Chips", price: 20 },
            { name: "Water Bottle", price: 20 }
        ]
    },
    {
        id: 5,
        name: "Evening Snacks Point",
        category: "snacks",
        priceRange: "low",
        purpose: "food",
        studentFriendly: true,
        isOpen: true,
        rating: 4.7,
        totalRatings: 150,
        approved: true,
        image: "assets/evening_snacks.png",
        description: "Hot bhajjis, bondas and pani puri. Best in the evening.",
        address: "Near Park Gate",
        special: true,
        menu: [
            { name: "Pani Puri", price: 25 },
            { name: "Mirchi Bhajji", price: 20 },
            { name: "Bhel Puri", price: 30 }
        ]
    }
];

// Initialize vendors from localStorage or use default
let vendors = JSON.parse(localStorage.getItem('svc_vendors')) || defaultVendors;

function saveVendors() {
    localStorage.setItem('svc_vendors', JSON.stringify(vendors));
}

const reports = []; // Store reports in memory (would ideally be sent to backend)

// --- Helper Functions ---

// Get URL params
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Generate Star Rating HTML
function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let html = '';
    for (let i = 0; i < fullStars; i++) html += '★';
    if (hasHalfStar) html += '½';
    return html;
}

// --- Home Page Logic ---

function initHome() {
    const vendorContainer = document.getElementById('vendor-list');
    const specialsContainer = document.getElementById('specials-list');

    // Filters
    const searchInput = document.getElementById('search-name');
    const categorySelect = document.getElementById('filter-category');
    const priceSelect = document.getElementById('filter-price');
    const studentToggle = document.getElementById('filter-student');

    function renderList() {
        // Filter logic
        const query = searchInput.value.toLowerCase();
        const category = categorySelect.value;
        const price = priceSelect.value;
        const isStudentBtn = studentToggle.checked;

        const filtered = vendors.filter(v => {
            const matchesName = v.name.toLowerCase().includes(query);
            const matchesCategory = category === 'all' || v.category === category;
            const matchesPrice = price === 'all' || v.priceRange === price;
            const matchesStudent = !isStudentBtn || v.studentFriendly;
            return matchesName && matchesCategory && matchesPrice && matchesStudent;
        });

        // Render Main List
        vendorContainer.innerHTML = filtered.map(v => createVendorCard(v)).join('');

        // Render Specials (randomly pick one or use property)
        // Render Specials (respecting filters)
        // Use 'filtered' instead of 'vendors' so that specials also match the category/search
        const specials = filtered.filter(v => v.special && v.isOpen);

        console.log(`RenderList: Query="${query}", Category="${category}", Price="${price}". Found ${filtered.length} total, ${specials.length} specials.`);

        if (specialsContainer) {
            if (specials.length === 0) {
                specialsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No specials match your filter.</p>';
            } else {
                specialsContainer.innerHTML = specials.map(v => createVendorCard(v, true)).join('');
            }
        }
    }

    // Event Listeners for Live Filtering
    searchInput.addEventListener('input', renderList);
    categorySelect.addEventListener('change', renderList);
    priceSelect.addEventListener('change', renderList);
    studentToggle.addEventListener('change', renderList);

    // Initial Render
    renderList();
}

function createVendorCard(v, minimal = false) {
    const statusColor = v.isOpen ? 'green' : 'gray';
    const statusText = v.isOpen ? 'OPEN' : 'CLOSED';

    return `
        <div class="card">
            <img src="${v.image}" alt="${v.name}">
            <div class="card-content">
                <h3>${v.name}</h3>
                <p class="meta">Location: ${v.address}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem;">
                    <span class="badge" style="background-color: var(--primary-color)">${v.category}</span>
                    <span style="color: ${statusColor}; font-weight: bold; font-size: 0.8rem;">Status: ${statusText}</span>
                </div>
                ${!minimal ? `<p style="margin-top: 0.5rem; color: #666;">Rating: ${v.rating} (${v.totalRatings})</p>` : ''}
                <a href="shop-details.html?id=${v.id}" class="btn btn-secondary" style="width: 100%; margin-top: 1rem;">View Details</a>
            </div>
        </div>
    `;
}

// --- Shop Details Logic ---

function initShopDetails() {
    const shopId = parseInt(getQueryParam('id'));
    const shop = vendors.find(v => v.id === shopId);

    if (!shop) {
        document.querySelector('.container').innerHTML = '<h2>Shop not found!</h2><a href="home.html" class="btn btn-primary">Go Back</a>';
        return;
    }

    // Populate Info
    document.getElementById('shop-img').src = shop.image;
    document.getElementById('shop-name').textContent = shop.name;
    document.getElementById('shop-desc').textContent = shop.description;
    document.getElementById('shop-address').textContent = 'Location: ' + shop.address;
    document.getElementById('shop-status').textContent = shop.isOpen ? 'Open Now' : 'Closed';
    document.getElementById('shop-status').style.color = shop.isOpen ? 'green' : 'red';

    // Rating
    updateRatingDisplay(shop);

    // Populate Menu
    const menuContainer = document.getElementById('menu-list');
    menuContainer.innerHTML = shop.menu.map(item => `
        <div class="menu-item">
            <span><strong>${item.name}</strong></span>
            <span style="color: var(--primary-color); font-weight: bold;">₹${item.price}</span>
        </div>
    `).join('');

    // Event Listeners
    // --- Manual Rating Logic ---
    let selectedRating = 0;
    const starContainer = document.getElementById('user-rating-input');
    const submitBtn = document.getElementById('btn-submit-rating');
    const msg = document.getElementById('rating-msg');

    // Create 5 stars
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('span');
        star.innerHTML = '★';
        star.dataset.value = i;
        star.addEventListener('click', () => {
            selectedRating = i;
            updateStarVisuals(i);
        });
        starContainer.appendChild(star);
    }

    function updateStarVisuals(rating) {
        const stars = starContainer.querySelectorAll('span');
        stars.forEach(s => {
            if (parseInt(s.dataset.value) <= rating) {
                s.classList.add('active');
                s.style.color = 'orange';
            } else {
                s.classList.remove('active');
                s.style.color = '#ccc';
            }
        });
    }

    submitBtn.addEventListener('click', () => {
        if (selectedRating === 0) {
            alert('Please select a star rating first!');
            return;
        }

        // Update Shop Data
        shop.totalRatings++;
        // New Average = ((Old Rating * Old Count) + New Rating) / New Count
        const oldTotal = (shop.rating * (shop.totalRatings - 1));
        shop.rating = (oldTotal + selectedRating) / shop.totalRatings;
        shop.rating = parseFloat(shop.rating.toFixed(1));

        saveVendors(); // Save to localStorage

        updateRatingDisplay(shop);

        // UI Feedback
        submitBtn.style.display = 'none';
        starContainer.style.pointerEvents = 'none'; // Disable further clicks
        msg.style.display = 'block';
    });

    document.getElementById('btn-report').addEventListener('click', () => {
        const reason = prompt("What is the issue? (e.g., Closed when said Open, Wrong Location)");
        if (reason) {
            reports.push({ shopId: shop.id, reason: reason, date: new Date() });
            console.log("Report filed:", reports);
            alert('Report submitted. We will investigate.');
        }
    });
}

function updateRatingDisplay(shop) {
    document.querySelector('.rating-large').textContent = shop.rating;
    document.getElementById('rating-count').textContent = `(${shop.totalRatings} ratings)`;
    document.getElementById('rating-stars').textContent = getStarRating(shop.rating);
}

// --- Router ---
// --- Router ---
// Robust check using DOM elements instead of URL pathname (which can fail in some envs)
if (document.getElementById('vendor-list')) {
    console.log("Detected Home Page via #vendor-list");
    initHome();
} else if (document.getElementById('shop-desc') || document.getElementById('shop-name')) {
    console.log("Detected Shop Details Page via #shop-desc");
    initShopDetails();
} else {
    console.log("Unknown page layout. No init logic run.");
}
