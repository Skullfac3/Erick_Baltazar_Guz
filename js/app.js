document.addEventListener('DOMContentLoaded', () => {
    const productContainer = document.getElementById('product-container');

    // Cargar productos dinámicamente
    if (productContainer) {
        renderProducts();
    }

    // --- Funciones ---

    /**
     * Renderiza los productos en la página principal.
     */
    function renderProducts() {
        const userRole = auth.getRole();
        productContainer.innerHTML = ''; // Limpiar el contenedor

        products.forEach(product => {
            const adminButtons = `
                <div class="card-footer bg-transparent border-top-0 mt-2">
                    <div class="d-flex justify-content-end">
                        <button class="btn btn-sm btn-outline-secondary me-2">
                            <i class="fas fa-edit"></i> Editar
                        </button>
                        <button class="btn btn-sm btn-outline-danger">
                            <i class="fas fa-trash"></i> Eliminar
                        </button>
                    </div>
                </div>
            `;

            const productCard = `
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="card h-100">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${product.name}</h5>
                            <p class="card-text flex-grow-1">${product.description}</p>
                            <h5 class="card-text text-end mb-3">$${product.price.toFixed(2)}</h5>
                            <button class="btn btn-primary mt-auto" onclick="cart.addItem(${product.id})">
                                <i class="fas fa-cart-plus"></i> Añadir al carrito
                            </button>
                        </div>
                        ${userRole === 'admin' ? adminButtons : ''}
                    </div>
                </div>
            `;
            productContainer.innerHTML += productCard;
        });
    }

    // --- Lógica de autenticación en la UI ---
    const loginNav = document.getElementById('login-nav');
    const userNav = document.getElementById('user-nav');
    const userNameEl = document.getElementById('user-name');
    const adminPanelLink = document.getElementById('admin-panel-link');
    const logoutBtn = document.getElementById('logout-btn');

    function updateLoginUI() {
        if (auth.isLoggedIn()) {
            const user = auth.getCurrentUser();
            // Escondemos el botón de login y mostramos el menú de usuario
            loginNav.classList.add('d-none');
            userNav.classList.remove('d-none');
            userNameEl.textContent = user.name;

            // Mostrar opciones según el rol
            if (auth.getRole() === 'admin') {
                adminPanelLink.classList.remove('d-none');
            } else {
                adminPanelLink.classList.add('d-none');
            }

        } else {
            // Mostramos el botón de login y escondemos el menú de usuario
            loginNav.classList.remove('d-none');
            userNav.classList.add('d-none');
            adminPanelLink.classList.add('d-none'); // Asegurarse que esté oculto si no hay sesión
        }
    }

    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        auth.logout();
    });

    // Inicializar UI al cargar
    updateLoginUI();
});
