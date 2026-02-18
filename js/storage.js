// ===== LocalStorage Management Module =====

const STORAGE_KEYS = {
    SHOP_DETAILS: 'billGenerator_shopDetails',
    ITEMS: 'billGenerator_items',
    BILLS: 'billGenerator_bills'
};

// State
let shopDetails = null;
let items = [];
let bills = [];

// Load data from localStorage
function loadData() {
    const savedShop = localStorage.getItem(STORAGE_KEYS.SHOP_DETAILS);
    if (savedShop) {
        shopDetails = JSON.parse(savedShop);
    }

    const savedItems = localStorage.getItem(STORAGE_KEYS.ITEMS);
    if (savedItems) {
        items = JSON.parse(savedItems);
    }

    const savedBills = localStorage.getItem(STORAGE_KEYS.BILLS);
    if (savedBills) {
        bills = JSON.parse(savedBills);
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem(STORAGE_KEYS.SHOP_DETAILS, JSON.stringify(shopDetails));
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
    localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(bills));
}

// Export data as JSON
function exportData() {
    const data = {
        shopDetails,
        items,
        bills,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bill-generator-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// Import data from JSON
function importData(file) {
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            
            if (confirm('This will replace all your current data. Are you sure?')) {
                if (data.shopDetails) shopDetails = data.shopDetails;
                if (data.items) items = data.items;
                if (data.bills) bills = data.bills;
                
                saveData();
                location.reload();
            }
        } catch (error) {
            alert('Invalid backup file!');
        }
    };
    reader.readAsText(file);
}
