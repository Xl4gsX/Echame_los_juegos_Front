<template>
  <nav class="main-nav">
    <router-link to="/" class="nav-logo">EchamelosJuegos</router-link>

    <button @click="$emit('toggleCategories')" id="categories-button">☰ Categorías</button>

    <input
      type="text"
      v-model="searchQuery"
      @keyup.enter="handleSearch"
      placeholder="¿Qué estás buscando?"
    >

    <button @click="$emit('toggleLanguage')" id="language-button">English US-USD</button>

    <router-link to="/cart" id="shopping-car-btn" class="cart-btn">
      <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 12.7499H5.386C5.1498 12.75 4.9212 12.6664 4.74067 12.5139C4.5602 12.3615 4.43953 12.1502 4.4 11.9173L2.642 1.58395C2.60233 1.35119 2.4816 1.13996 2.30113 0.987686C2.12067 0.835406 1.89213 0.7519 1.656 0.751953H1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.75 14.75C10.8881 14.75 11 14.6381 11 14.5C11 14.3619 10.8881 14.25 10.75 14.25" stroke="currentColor"></path>
        <path d="M10.75 14.75C10.6119 14.75 10.5 14.6381 10.5 14.5C10.5 14.3619 10.6119 14.25 10.75 14.25" stroke="currentColor"></path>
        <path d="M5.75 14.75C5.88807 14.75 6 14.6381 6 14.5C6 14.3619 5.88807 14.25 5.75 14.25" stroke="currentColor"></path>
        <path d="M5.75 14.75C5.61193 14.75 5.5 14.6381 5.5 14.5C5.5 14.3619 5.61193 14.25 5.75 14.25" stroke="currentColor"></path>
        <path d="M4.03141 9.75007H12.0787C12.5247 9.75001 12.9578 9.60094 13.3093 9.32647C13.6608 9.05207 13.9105 8.66801 14.0187 8.23541L14.9854 4.36873C15.0038 4.29499 15.0052 4.21802 14.9895 4.14366C14.9737 4.0693 14.9412 3.99952 14.8944 3.93961C14.8476 3.87971 14.7878 3.83126 14.7194 3.79795C14.6511 3.76465 14.5761 3.74736 14.5001 3.7474H3.01075" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
      <span id="cart-text">Carrito</span>
      <span v-show="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
    </router-link>

    <div v-if="isLoggedIn">
      <button @click="$emit('toggleConfig')" id="configuration-button" class="user-btn">
        Hola, <strong style="text-transform: capitalize;">{{ currentUser.name.split(' ')[0] }}</strong> ▾
      </button>
    </div>

    <div v-else class="auth-buttons-group">
      <button @click="$emit('openAuth', 'login')" class="btn-login-nav">Iniciar Sesión</button>
      <button @click="$emit('openAuth', 'register')" class="btn-register-nav">Registrarse</button>
    </div>

  </nav>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { cartCount } from '../store/cart.js';
import { isLoggedIn, currentUser } from '../store/auth.js';

const searchQuery = ref('');
const router = useRouter();

const handleSearch = () => {
  if (searchQuery.value.trim() !== '') {
    router.push({ path: '/', query: { search: searchQuery.value.trim() } });
  }
};
</script>

<style scoped>
.main-nav { 
  background-color: #0a3d3d; 
  display: flex; 
  align-items: center; 
  justify-content: space-between; 
  padding: 12px 24px; 
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); 
}

.nav-logo { 
  color: #a4e5e5; 
  font-size: 20px; 
  font-weight: bold; 
  text-decoration: none; 
  margin-right: 15px; 
}

.main-nav button, .cart-btn { 
  background: transparent; 
  border: none; 
  color: #ffffff; 
  font-size: 14px; 
  font-weight: 500; 
  padding: 10px 18px; 
  border-radius: 20px; 
  cursor: pointer; 
  transition: background-color 0.2s ease; 
  text-decoration: none; 
  display: flex; 
  align-items: center; 
  gap: 8px; 
}

.main-nav button:hover, .cart-btn:hover { 
  background-color: #135656; 
}

.main-nav input[type="text"] { 
  flex-grow: 1; 
  max-width: 500px; 
  margin: 0 20px; 
  padding: 10px 20px; 
  border-radius: 25px; 
  border: none; 
  background-color: #ffffff; 
  color: #333333; 
  font-size: 14px; 
  outline: none; 
}

.cart-badge { 
  background-color: #ff5e00; 
  color: white; 
  border-radius: 50%; 
  width: 18px; 
  height: 18px; 
  font-size: 11px; 
  font-weight: bold; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  box-shadow: 0 2px 5px rgba(0,0,0,0.3); 
}

.auth-buttons-group { 
  display: flex; 
  gap: 12px; 
}

.btn-login-nav {
  border: 1px solid #a4e5e5 !important;
  color: #a4e5e5 !important;
  padding: 8px 20px !important;
}

.btn-login-nav:hover { 
  background-color: #a4e5e5 !important; 
  color: #0a3d3d !important; 
  font-weight: bold; 
}

.btn-register-nav {
  background-color: #ff5e00 !important;
  color: white !important;
  font-weight: bold !important;
  padding: 8px 20px !important;
  border: none !important;
}

.btn-register-nav:hover { 
  background-color: #e65500 !important; 
}

.user-btn { 
  background-color: #114242 !important; 
  border: 1px solid #216b6b !important; 
}
</style>