const auth = (() => {
    // --- Datos de prueba ---
    const users = [
        {
            email: 'admin@gamestore.com',
            password: 'admin123',
            name: 'Admin',
            role: 'admin'
        },
        {
            email: 'super@gamestore.com',
            password: 'super123',
            name: 'Supervisor',
            role: 'supervisor'
        },
        {
            email: 'cliente@gamestore.com',
            password: 'cliente123',
            name: 'Juan Cliente',
            role: 'customer'
        }
    ];

    const USER_SESSION_KEY = 'gameStoreUser';

    // --- Funciones Públicas ---

    function login(email, password) {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            // No guardar la contraseña en la sesión
            const { password, ...userToStore } = user;
            sessionStorage.setItem(USER_SESSION_KEY, JSON.stringify(userToStore));
            return true;
        }
        return false;
    }

    function logout() {
        sessionStorage.removeItem(USER_SESSION_KEY);
        // Redirigir a la página de inicio para refrescar el estado
        window.location.href = 'index.html';
    }

    function getCurrentUser() {
        try {
            return JSON.parse(sessionStorage.getItem(USER_SESSION_KEY));
        } catch (e) {
            return null;
        }
    }

    function isLoggedIn() {
        return getCurrentUser() !== null;
    }

    function getRole() {
        const user = getCurrentUser();
        return user ? user.role : null;
    }

    // Exponer las funciones públicas
    return {
        login,
        logout,
        isLoggedIn,
        getCurrentUser,
        getRole
    };
})();
