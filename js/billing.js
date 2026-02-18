// ===== Billing Management Module =====

let currentBill = [];

function renderAvailableItems(filteredItems = null) {
    const container = document.getElementById('availableItemsList');
    const itemsToRender = filteredItems || items;
    
    if (itemsToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #64748b; padding: 2rem;">No items available. Add items in the Inventory section.</p>';
        return;
    }
    
    container.innerHTML = itemsToRender.map(item => `
        <div class="available-item" onclick="addToBill('${item.id}')">
            <h4>${item.name}</h4>
            <div class="price">₹${item.price.toFixed(2)}</div>
            ${item.description ? `<p style="font-size: 0.875rem; color: #64748b;">${item.description}</p>` : ''}
        </div>
    `).join('');
}

function handleBillItemSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm)
    );
    renderAvailableItems(filtered);
}

function addToBill(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    
    const existingItem = currentBill.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        currentBill.push({
            ...item,
            quantity: 1
        });
    }
    
    renderCurrentBill();
}

function removeFromBill(itemId) {
    currentBill = currentBill.filter(item => item.id !== itemId);
    renderCurrentBill();
}

function updateQuantity(itemId, delta) {
    const item = currentBill.find(i => i.id === itemId);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity < 1) {
        removeFromBill(itemId);
    } else {
        renderCurrentBill();
    }
}

function renderCurrentBill() {
    const container = document.getElementById('billItems');
    const emptyState = document.getElementById('emptyBill');
    const summary = document.getElementById('billSummary');
    
    if (currentBill.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        summary.style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    summary.style.display = 'block';
    
    container.innerHTML = currentBill.map(item => {
        const subtotal = item.price * item.quantity;
        return `
            <div class="bill-item">
                <div class="bill-item-header">
                    <h4>${item.name}</h4>
                    <button class="remove-btn" onclick="removeFromBill('${item.id}')" title="Remove Item">
                        <i data-lucide="x"></i>
                    </button>
                </div>
                <div class="quantity-control">
                    <label>Quantity:</label>
                    <div class="quantity-input">
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">
                            <i data-lucide="minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">
                            <i data-lucide="plus"></i>
                        </button>
                    </div>
                </div>
                <div class="bill-item-total">
                    ₹${item.price.toFixed(2)} × ${item.quantity} = <strong>₹${subtotal.toFixed(2)}</strong>
                </div>
            </div>
        `;
    }).join('');
    lucide.createIcons();
    
    // Update summary
    const totalItems = currentBill.reduce((sum, item) => sum + item.quantity, 0);
    const grandTotal = currentBill.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('grandTotal').textContent = `₹${grandTotal.toFixed(2)}`;
}

function clearCurrentBill() {
    if (currentBill.length > 0 && confirm('Are you sure you want to clear the current bill?')) {
        currentBill = [];
        renderCurrentBill();
    }
}

function openCustomerModal() {
    if (currentBill.length === 0) {
        alert('Please add items to the bill first!');
        return;
    }
    document.getElementById('customerModal').classList.add('active');
}

function closeCustomerModal() {
    document.getElementById('customerModal').classList.remove('active');
    document.getElementById('customerForm').reset();
}

function handleCustomerSubmit(e) {
    e.preventDefault();
    
    const bill = {
        id: Date.now().toString(),
        customer: {
            name: document.getElementById('customerName').value.trim(),
            phone: document.getElementById('customerPhone').value.trim()
        },
        items: [...currentBill],
        total: currentBill.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toISOString()
    };
    
    bills.unshift(bill);
    saveData();
    
    closeCustomerModal();
    showBill(bill);
    
    // Clear current bill
    currentBill = [];
    renderCurrentBill();
    renderBillHistory();
}
