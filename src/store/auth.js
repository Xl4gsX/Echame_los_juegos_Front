import { ref, computed } from 'vue';

const storedUser = JSON.parse(localStorage.getItem('echamelosjuegos_auth_user'));

export const currentUser = ref(storedUser || null);

export const isLoggedIn = computed(() => currentUser.value !== null);

export const loginUser = (email, password) => {
  const user = { 
    id: Date.now(), 
    name: email.split('@')[0],
    email: email,
    rol: email.includes('admin') ? 'admin' 
       : email.includes('vendedor') ? 'vendedor' 
       : 'comprador'  };
  currentUser.value = user;
  localStorage.setItem('echamelosjuegos_auth_user', JSON.stringify(user));
};

export const registerUser = (name, email, password) => {
  const newUser = { id: Date.now(), name, email };
  currentUser.value = newUser;
  localStorage.setItem('echamelosjuegos_auth_user', JSON.stringify(newUser));
};

export const logoutUser = () => {
  currentUser.value = null;
  localStorage.removeItem('echamelosjuegos_auth_user');
};