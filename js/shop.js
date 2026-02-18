// ===== Shop Management Module =====

function showSetupModal() {
    document.getElementById('setupModal').classList.add('active');
    document.getElementById('app').style.display = 'none';
}

function showApp() {
    document.getElementById('setupModal').classList.remove('active');
    document.getElementById('app').style.display = 'flex';
}

function displayShopName() {
    document.getElementById('shopNameDisplay').textContent = shopDetails.name;
}

function handleShopSetup(e) {
    e.preventDefault();
    shopDetails = {
        name: document.getElementById('shopName').value.trim(),
        owner: document.getElementById('ownerName').value.trim(),
        contact: document.getElementById('shopContact').value.trim()
    };
    saveData();
    showApp();
    displayShopName();
}

function handleEditShop() {
    document.getElementById('shopName').value = shopDetails.name;
    document.getElementById('ownerName').value = shopDetails.owner || '';
    document.getElementById('shopContact').value = shopDetails.contact || '';
    showSetupModal();
}
