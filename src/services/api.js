
const API_BASE_URL = 'http://localhost:3000/api'; // Cambia esto por tu URL real

export const apiClient = {
  async getProducts() {

    return JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  },
  
  async updateProduct(id, data) {
    console.log(`Conectando al backend para actualizar producto ${id}...`, data);
  },

  async getSalesMetrics() {
    return {
      gross: 12500.50,
      commissions: 1250.05,
      ordersCount: 45
    };
  }
};

export const loginUser = (email, password) => {
  const user = { 
    id: Date.now(), 
    name: email.split('@')[0],
    email: email,
        rol: email.includes('admin') ? 'admin' 
       : email.includes('vendedor') ? 'vendedor' 
       : 'comprador'
  };
  currentUser.value = user;
  localStorage.setItem('echamelosjuegos_auth_user', JSON.stringify(user));
};