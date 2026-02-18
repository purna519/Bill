// ===== Main Application Entry Point =====

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initializeApp();
    attachEventListeners();
});

function initializeApp() {
    if (!shopDetails) {
        showSetupModal();
    } else {
        showApp();
        displayShopName();
        renderItems();
        renderBillHistory();
        renderAvailableItems();
    }
}

function attachEventListeners() {
    // Shop setup
    document.getElementById('shopSetupForm').addEventListener('submit', handleShopSetup);
    document.getElementById('editShopBtn').addEventListener('click', handleEditShop);
    
    // Navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', handleNavigation);
    });
    
    // Items
    document.getElementById('addItemBtn').addEventListener('click', () => {
        openItemModal();
    });
    document.getElementById('itemForm').addEventListener('submit', handleItemSubmit);
    document.getElementById('itemSearch').addEventListener('input', handleItemSearch);
    
    // Billing
    document.getElementById('billItemSearch').addEventListener('input', handleBillItemSearch);
    document.getElementById('clearBillBtn').addEventListener('click', clearCurrentBill);
    document.getElementById('proceedToCustomerBtn').addEventListener('click', openCustomerModal);
    document.getElementById('customerForm').addEventListener('submit', handleCustomerSubmit);
    
    // History
    document.getElementById('historySearch').addEventListener('input', handleHistorySearch);
    
    // Data import/export
    document.getElementById('exportDataBtn').addEventListener('click', exportData);
    document.getElementById('importDataBtn').addEventListener('click', () => {
        document.getElementById('fileInput').click();
    });
    document.getElementById('fileInput').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            importData(file);
            e.target.value = '';
        }
    });
}

// Make functions available globally for onclick handlers
window.openItemModal = openItemModal;
window.closeItemModal = closeItemModal;
window.deleteItem = deleteItem;
window.addToBill = addToBill;
window.removeFromBill = removeFromBill;
window.updateQuantity = updateQuantity;
window.closeCustomerModal = closeCustomerModal;
window.showBill = showBill;
window.closeBillViewModal = closeBillViewModal;
window.printBill = printBill;
