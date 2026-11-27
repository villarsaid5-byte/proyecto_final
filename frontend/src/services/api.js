
const API_URL = process.env.API_BASE_URL.replace(/\/+$/, '');

export const api = {
    async request(endpoint, options = {}) {
        if (!API_URL) {
            throw new Error(
                'La URL del backend no está configurada. Define API_BASE_URL para el despliegue.'
            );
        }

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Ocurrió un error en la solicitud');
        }

        return data;
    },

    register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    },

    login(credentials) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
    },

    getProfile(token) {
    return this.request('/auth/profile', {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
},

    // Cerrar sesión
    logout(token) {
    return this.request('/auth/logout', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}
};
