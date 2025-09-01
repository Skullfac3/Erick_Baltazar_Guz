const cart = (() => {
    let items = []; // El estado del carrito es privado

    // Cargar el carrito desde localStorage al iniciar
    function loadCart() {
        const storedCart = localStorage.getItem('gameStoreCart');
        if (storedCart) {
            items = JSON.parse(storedCart);
        }
    }

    // Guardar el carrito en localStorage
    function saveCart() {
        localStorage.setItem('gameStoreCart', JSON.stringify(items));
    }

    // Actualizar el contador del carrito en la UI
    function updateCartCounter() {
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    }

    // Añadir un item al carrito
    function addItem(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) {
            console.error('Producto no encontrado!');
            return;
        }

        const cartItem = items.find(item => item.id === productId);

        if (cartItem) {
            cartItem.quantity++;
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        saveCart();
        updateCartCounter();
        // Opcional: mostrar una notificación
        alert(`${product.name} ha sido añadido al carrito.`);
    }

    // Eliminar un item del carrito
    function removeItem(productId) {
        items = items.filter(item => item.id !== productId);
        saveCart();
        updateCartCounter();
    }

    // Actualizar cantidad
    function updateQuantity(productId, quantity) {
        const cartItem = items.find(item => item.id === productId);
        if (cartItem) {
            if (quantity > 0) {
                cartItem.quantity = quantity;
            } else {
                // Si la cantidad es 0 o menos, eliminar el item
                removeItem(productId);
            }
        }
        saveCart();
        updateCartCounter();
    }

    // Obtener los items del carrito (para la página del carrito)
    function getItems() {
        return items;
    }

    // Función de inicialización
    function init() {
        loadCart();
        updateCartCounter();
    }

    // Inicializar al cargar el script
    init();

    // Exponer las funciones públicas
    return {
        addItem,
        removeItem,
        updateQuantity,
        getItems,
        init // Exponer init si se necesita reinicializar
    };
})();
