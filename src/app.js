// Business Management System - Frontend Application

// Datos de ejemplo
let customers = [
    { id: 1, name: 'Juan Pérez', phone: '555-1234', email: 'juan@example.com', address: 'Calle 123' },
    { id: 2, name: 'María García', phone: '555-5678', email: 'maria@example.com', address: 'Av. Principal 456' },
    { id: 3, name: 'Carlos López', phone: '555-9012', email: 'carlos@example.com', address: 'Plaza Central 789' }
];

let products = [
    { id: 1, name: 'Laptop HP', quantity: 15, price: 750, supplier: 'TechWorld' },
    { id: 2, name: 'Mouse Logitech', quantity: 50, price: 25, supplier: 'Office Depot' },
    { id: 3, name: 'Teclado Mecánico', quantity: 30, price: 80, supplier: 'TechWorld' },
    { id: 4, name: 'Monitor 24"', quantity: 20, price: 200, supplier: 'Electronics Plus' }
];

let purchases = [
    { id: 1, customerId: 1, customerName: 'Juan Pérez', productId: 1, productName: 'Laptop HP', quantity: 2, total: 1500, date: '2025-10-20' },
    { id: 2, customerId: 2, customerName: 'María García', productId: 2, productName: 'Mouse Logitech', quantity: 5, total: 125, date: '2025-10-22' },
    { id: 3, customerId: 1, customerName: 'Juan Pérez', productId: 3, productName: 'Teclado Mecánico', quantity: 3, total: 240, date: '2025-10-23' }
];

// Estado de la aplicación
let currentPage = 'dashboard';

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sistema de Gestión Empresarial iniciado');
    initApp();
});

function initApp() {
    setupNavigation();
    renderPage(currentPage);
}

// Configurar navegación
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remover clase active de todos
            navItems.forEach(nav => nav.classList.remove('active'));
            // Agregar active al clickeado
            e.currentTarget.classList.add('active');
            // Renderizar página
            const page = e.currentTarget.dataset.page;
            renderPage(page);
        });
    });
}

// Renderizar página según selección
function renderPage(page) {
    currentPage = page;
    const app = document.getElementById('app');
    
    switch(page) {
        case 'dashboard':
            app.innerHTML = renderDashboard();
            break;
        case 'customers':
            app.innerHTML = renderCustomers();
            setupCustomerListeners();
            break;
        case 'products':
            app.innerHTML = renderProducts();
            setupProductListeners();
            break;
        case 'purchases':
            app.innerHTML = renderPurchases();
            setupPurchaseListeners();
            break;
    }
}

// ============ DASHBOARD ============
function renderDashboard() {
    const totalCustomers = customers.length;
    const totalProducts = products.length;
    const totalPurchases = purchases.length;
    const totalRevenue = purchases.reduce((sum, p) => sum + p.total, 0);
    
    return `
        <div class="dashboard">
            <h1>Dashboard</h1>
            <div class="stats-grid">
                <div class="stat-card">
                    <i class="fas fa-users"></i>
                    <h3>${totalCustomers}</h3>
                    <p>Clientes</p>
                </div>
                <div class="stat-card">
                    <i class="fas fa-box"></i>
                    <h3>${totalProducts}</h3>
                    <p>Productos</p>
                </div>
                <div class="stat-card">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>${totalPurchases}</h3>
                    <p>Compras</p>
                </div>
                <div class="stat-card">
                    <i class="fas fa-dollar-sign"></i>
                    <h3>$${totalRevenue.toFixed(2)}</h3>
                    <p>Ingresos Totales</p>
                </div>
            </div>
            
            <div class="recent-activity">
                <h2>Actividad Reciente</h2>
                <div class="activity-list">
                    ${purchases.slice(-5).reverse().map(p => `
                        <div class="activity-item">
                            <i class="fas fa-shopping-bag"></i>
                            <span><strong>${p.customerName}</strong> compró ${p.quantity} x ${p.productName}</span>
                            <span class="date">${p.date}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// ============ CLIENTES ============
function renderCustomers() {
    return `
        <div class="page-header">
            <h1>Gestión de Clientes</h1>
            <button class="btn btn-primary" onclick="showAddCustomerForm()">
                <i class="fas fa-plus"></i> Agregar Cliente
            </button>
        </div>
        
        <div class="search-section">
            <input type="text" id="customerSearch" class="search-input" placeholder="Buscar por nombre, teléfono o email...">
        </div>
        
        <div id="customerFormContainer"></div>
        
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Teléfono</th>
                    <th>Email</th>
                    <th>Dirección</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="customerTableBody">
                ${renderCustomerRows(customers)}
            </tbody>
        </table>
    `;
}

function renderCustomerRows(customerList) {
    return customerList.map(c => `
        <tr>
            <td>${c.id}</td>
            <td>${c.name}</td>
            <td>${c.phone}</td>
            <td>${c.email}</td>
            <td>${c.address}</td>
            <td>
                <button class="btn-icon" onclick="editCustomer(${c.id})" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-danger" onclick="deleteCustomer(${c.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function setupCustomerListeners() {
    const searchInput = document.getElementById('customerSearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = customers.filter(c => 
            c.name.toLowerCase().includes(query) ||
            c.phone.includes(query) ||
            c.email.toLowerCase().includes(query)
        );
        document.getElementById('customerTableBody').innerHTML = renderCustomerRows(filtered);
    });
}

// ============ PRODUCTOS ============
function renderProducts() {
    return `
        <div class="page-header">
            <h1>Gestión de Productos</h1>
            <button class="btn btn-primary" onclick="showAddProductForm()">
                <i class="fas fa-plus"></i> Agregar Producto
            </button>
        </div>
        
        <div class="search-section">
            <input type="text" id="productSearch" class="search-input" placeholder="Buscar por nombre o proveedor...">
        </div>
        
        <div id="productFormContainer"></div>
        
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Precio</th>
                    <th>Proveedor</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="productTableBody">
                ${renderProductRows(products)}
            </tbody>
        </table>
    `;
}

function renderProductRows(productList) {
    return productList.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.name}</td>
            <td>${p.quantity}</td>
            <td>$${p.price.toFixed(2)}</td>
            <td>${p.supplier}</td>
            <td>
                <button class="btn-icon" onclick="editProduct(${p.id})" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-danger" onclick="deleteProduct(${p.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function setupProductListeners() {
    const searchInput = document.getElementById('productSearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = products.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.supplier.toLowerCase().includes(query)
        );
        document.getElementById('productTableBody').innerHTML = renderProductRows(filtered);
    });
}

// ============ COMPRAS ============
function renderPurchases() {
    return `
        <div class="page-header">
            <h1>Historial de Compras</h1>
            <button class="btn btn-primary" onclick="showAddPurchaseForm()">
                <i class="fas fa-plus"></i> Registrar Compra
            </button>
        </div>
        
        <div class="search-section">
            <input type="text" id="purchaseSearch" class="search-input" placeholder="Buscar por cliente o producto...">
        </div>
        
        <div id="purchaseFormContainer"></div>
        
        <table class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Cliente</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Total</th>
                    <th>Fecha</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="purchaseTableBody">
                ${renderPurchaseRows(purchases)}
            </tbody>
        </table>
    `;
}

function renderPurchaseRows(purchaseList) {
    return purchaseList.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.customerName}</td>
            <td>${p.productName}</td>
            <td>${p.quantity}</td>
            <td>$${p.total.toFixed(2)}</td>
            <td>${p.date}</td>
            <td>
                <button class="btn-icon btn-danger" onclick="deletePurchase(${p.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function setupPurchaseListeners() {
    const searchInput = document.getElementById('purchaseSearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = purchases.filter(p => 
            p.customerName.toLowerCase().includes(query) ||
            p.productName.toLowerCase().includes(query)
        );
        document.getElementById('purchaseTableBody').innerHTML = renderPurchaseRows(filtered);
    });
}

// ============ FUNCIONES CRUD (Placeholder) ============
function showAddCustomerForm() {
    alert('Formulario de agregar cliente (por implementar)');
}

function editCustomer(id) {
    alert(`Editar cliente ${id} (por implementar)`);
}

function deleteCustomer(id) {
    if(confirm('¿Estás seguro de eliminar este cliente?')) {
        customers = customers.filter(c => c.id !== id);
        renderPage('customers');
    }
}

function showAddProductForm() {
    alert('Formulario de agregar producto (por implementar)');
}

function editProduct(id) {
    alert(`Editar producto ${id} (por implementar)`);
}

function deleteProduct(id) {
    if(confirm('¿Estás seguro de eliminar este producto?')) {
        products = products.filter(p => p.id !== id);
        renderPage('products');
    }
}

function showAddPurchaseForm() {
    alert('Formulario de registrar compra (por implementar)');
}

function deletePurchase(id) {
    if(confirm('¿Estás seguro de eliminar esta compra?')) {
        purchases = purchases.filter(p => p.id !== id);
        renderPage('purchases');
    }
}