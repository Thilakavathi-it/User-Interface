/**
 * Test Script for User Logic
 * This script runs the core logic of user.js in a Node.js environment
 * to verify data integrity, filtering, and sorting.
 */

// --- Mock Data (Copied from user.js) ---
const vendors = [
    {
        id: 1,
        name: "Tea Corner",
        category: "tea",
        priceRange: "low",
        purpose: "food",
        studentFriendly: true,
        isOpen: true, // OPEN
        rating: 4.5,
        approved: true
    },
    {
        id: 2,
        name: "Sri Krishna Flowers",
        category: "flowers",
        priceRange: "medium",
        purpose: "stationery",
        studentFriendly: false,
        isOpen: true, // OPEN
        rating: 4.8,
        approved: true
    },
    {
        id: 3,
        name: "Annapoorna Mess",
        category: "food",
        priceRange: "low",
        purpose: "food",
        studentFriendly: true,
        isOpen: true, // OPEN
        rating: 4.2,
        approved: true
    },
    {
        id: 4,
        name: "Raju Petty Shop",
        category: "petty",
        priceRange: "low",
        purpose: "utility",
        studentFriendly: true,
        isOpen: false, // CLOSED
        rating: 3.9,
        approved: true
    },
    {
        id: 5,
        name: "Evening Snacks Point",
        category: "snacks",
        priceRange: "low",
        purpose: "food",
        studentFriendly: true,
        isOpen: true, // OPEN
        rating: 4.7,
        approved: true
    },
    {
        id: 6,
        name: "Fake Shop (Unapproved)",
        category: "food",
        priceRange: "high",
        purpose: "food",
        studentFriendly: false,
        isOpen: true,
        rating: 1.0,
        approved: false // UNAPPROVED
    }
];

// --- Logic to Test ---

function filterAndSortVendors(criteria) {
    console.log(`\n--- Testing Criteria: ${JSON.stringify(criteria)} ---`);

    // 1. FILTERING
    let filtered = vendors.filter(v => {
        // Must be approved
        if (!v.approved) return false;

        const matchesName = !criteria.query || v.name.toLowerCase().includes(criteria.query.toLowerCase());
        const matchesCategory = !criteria.category || criteria.category === 'all' || v.category === criteria.category;
        const matchesPrice = !criteria.price || criteria.price === 'all' || v.priceRange === criteria.price;
        const matchesPurpose = !criteria.purpose || criteria.purpose === 'all' || v.purpose === criteria.purpose;
        const matchesStudent = !criteria.studentOnly || v.studentFriendly;

        return matchesName && matchesCategory && matchesPrice && matchesPurpose && matchesStudent;
    });

    console.log(`Found ${filtered.length} matching vendors.`);

    // 2. SORTING (Open vendors first)
    filtered.sort((a, b) => {
        if (a.isOpen && !b.isOpen) return -1;
        if (!a.isOpen && b.isOpen) return 1;
        return b.rating - a.rating;
    });

    // 3. DISPLAY RESULTS
    filtered.forEach(v => {
        const status = v.isOpen ? "OPEN" : "CLOSED";
        console.log(`- [${status}] ${v.name} (${v.category}) | Rating: ${v.rating} | Price: ${v.priceRange}`);
    });
}

// --- Run Tests ---

console.log("=== RUNNING LOGIC TEST FOR USER.JS ===");

// Test 1: Default View (Show all approved, Open first)
filterAndSortVendors({});

// Test 2: Search for "Tea"
filterAndSortVendors({ query: "Tea" });

// Test 3: Filter by Purpose "Food" and Low Price
filterAndSortVendors({ purpose: "food", price: "low" });

// Test 4: Filter by Category "Petty" (Expect 1 result, CLOSED)
filterAndSortVendors({ category: "petty" });

// Test 5: Verify Unapproved logic (Should not show Fake Shop)
filterAndSortVendors({ query: "Fake" });

console.log("\n=== TEST COMPLETE ===");
