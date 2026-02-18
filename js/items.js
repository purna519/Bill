// ===== Item Management Module =====

let editingItemId = null;

function openItemModal(item = null) {
    const modal = document.getElementById('itemModal');
    const title = document.getElementById('itemModalTitle');
    
    if (item) {
        title.textContent = 'Edit Item';
        document.getElementById('itemId').value = item.id;
        document.getElementById('itemName').value = item.name;
        document.getElementById('itemPrice').value = item.price;
        document.getElementById('itemDescription').value = item.description || '';
        editingItemId = item.id;
    } else {
        title.textContent = 'Add New Item';
        document.getElementById('itemForm').reset();
        document.getElementById('itemId').value = '';
        editingItemId = null;
    }
    
    modal.classList.add('active');
}

function closeItemModal() {
    document.getElementById('itemModal').classList.remove('active');
    document.getElementById('itemForm').reset();
    editingItemId = null;
}

function handleItemSubmit(e) {
    e.preventDefault();
    
    const itemData = {
        name: document.getElementById('itemName').value.trim(),
        price: parseFloat(document.getElementById('itemPrice').value),
        description: document.getElementById('itemDescription').value.trim()
    };
    
    if (editingItemId) {
        const index = items.findIndex(item => item.id === editingItemId);
        items[index] = { ...items[index], ...itemData };
    } else {
        itemData.id = Date.now().toString();
        items.push(itemData);
    }
    
    saveData();
    renderItems();
    renderAvailableItems();
    closeItemModal();
}

function deleteItem(itemId) {
    if (confirm('Are you sure you want to delete this item?')) {
        items = items.filter(item => item.id !== itemId);
        saveData();
        renderItems();
        renderAvailableItems();
    }
}

function renderItems(filteredItems = null) {
    const container = document.getElementById('itemsList');
    const emptyState = document.getElementById('emptyItems');
    const itemsToRender = filteredItems || items;
    
    if (itemsToRender.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    emptyState.style.display = 'none';
    container.innerHTML = itemsToRender.map(item => `
        <div class="item-card">
            <h3>${item.name}</h3>
            <div class="item-price">₹${item.price.toFixed(2)}</div>
            ${item.description ? `<p class="item-description">${item.description}</p>` : ''}
            <div class="item-actions">
                <button class="btn btn-secondary btn-small" onclick="openItemModal(${JSON.stringify(item).replace(/"/g, '&quot;')})">
                    <i data-lucide="edit-2"></i> Edit
                </button>
                <button class="btn btn-danger btn-small" onclick="deleteItem('${item.id}')">
                    <i data-lucide="trash"></i> Delete
                </button>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function handleItemSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        (item.description && item.description.toLowerCase().includes(searchTerm))
    );
    renderItems(filtered);
}
