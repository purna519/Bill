// ===== Navigation & UI Module =====

function handleNavigation(e) {
    const targetSection = e.target.dataset.section;
    
    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Update active section
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${targetSection}Section`).classList.add('active');
    
    // Render content based on section
    if (targetSection === 'items') {
        renderItems();
    } else if (targetSection === 'billing') {
        renderAvailableItems();
    } else if (targetSection === 'history') {
        renderBillHistory();
    }
}
