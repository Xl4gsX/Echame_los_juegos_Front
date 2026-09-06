<template>
  <div class="app-container">
    <div v-if="globalAnnouncements.length > 0" class="global-banners">
      <div v-for="(ann, idx) in globalAnnouncements" :key="idx" class="global-banner" :class="ann.color">
        <span>{{ ann.emoji }} <strong>{{ ann.title }}</strong>: {{ ann.content }}</span>
      </div>
    </div>
    <div v-show="isOverlayActive" class="blur-overlay" @click="closeAllPanels"></div>
    
    <Navbar 
      @toggleCategories="togglePanel('categories')"
      @toggleLanguage="togglePanel('language')"
      @toggleConfig="togglePanel('config')"
      @openAuth="openAuthModal"
    />

    <CategoriesMenu @closePanel="closeAllPanels" v-show="activePanel === 'categories'"/>
    
    <div v-show="activePanel === 'config' && isLoggedIn" class="ui-panel config-menu">
      <div class="user-info">
        <p class="user-name" style="text-transform: capitalize;">{{ currentUser?.name }}</p>
        <p class="user-email">{{ currentUser?.email }}</p>
      </div>
      <router-link to="/account" @click="closeAllPanels">Mi Cuenta / Perfil</router-link>
      <router-link v-if="currentUser?.rol === 'vendedor' || currentUser?.rol === 'admin'" to="/seller" @click="closeAllPanels">Panel de Vendedor</router-link>      
      <router-link v-if="currentUser?.rol === 'admin'" to="/admin" @click="closeAllPanels" style="color: #ea580c; font-weight: bold;">Panel de Administrador</router-link>      
      <div class="divider"></div>
      <button class="logout-btn" @click="handleLogout">Cerrar Sesión</button>
    </div>

    <transition name="fade">
      <div v-if="activeTabAuth" class="auth-fullscreen-layout">
        
        <div class="auth-side-form">
          <button class="btn-close-auth" @click="closeAllPanels">✕</button>

          <div class="auth-content-wrapper">
            <h2 class="auth-title">
              {{ 
                authMode === 'login' ? 'Inicia sesión' : 
                authMode === 'register' ? 'Crea una cuenta' : 
                authMode === 'reset' ? 'Nueva contraseña' : 'Recuperar acceso' 
              }}
            </h2>

            <form @submit.prevent="handleAuthFlow" class="auth-form-split">
              <template v-if="authMode === 'login'">
                <input type="email" v-model="authForm.email" placeholder="Email" required class="input-dark">
                <input type="password" v-model="authForm.password" placeholder="Contraseña" required class="input-dark">
              </template>

              <template v-if="authMode === 'register'">
                <input type="text" v-model="authForm.name" placeholder="Nombre de usuario" required class="input-dark">
                <input type="email" v-model="authForm.email" placeholder="Email" required class="input-dark">
                <input type="password" v-model="authForm.password" placeholder="Contraseña" required class="input-dark">
                <input type="tel" v-model="authForm.phone" placeholder="Número de teléfono" required class="input-dark">
              </template>

              <template v-if="authMode === 'forgot' || authMode === 'code'">
                <p style="color: #a1a1aa; font-size: 14px; margin-bottom: 10px;">
                  Ingresa tu correo y teléfono para enviarte un código de recuperación.
                </p>
                <input type="email" v-model="authForm.email" placeholder="Email" required class="input-dark" :disabled="authMode === 'code'">
                <input type="tel" v-model="authForm.phone" placeholder="Teléfono" required class="input-dark" :disabled="authMode === 'code'">
                <input v-if="authMode === 'code'" type="text" v-model="authForm.code" placeholder="Ingresa el código de 6 dígitos" required class="input-dark">
              </template>

              <template v-if="authMode === 'reset'">
                <input type="password" v-model="authForm.password" placeholder="Nueva Contraseña" required class="input-dark">
                <input type="password" v-model="authForm.confirmPassword" placeholder="Confirmar Contraseña" required class="input-dark">
              </template>

              <button type="submit" class="btn-auth-orange">
                {{ 
                  authMode === 'login' ? 'Iniciar sesión' : 
                  authMode === 'register' ? 'Registrarse' : 
                  authMode === 'forgot' ? 'Enviar código' :
                  authMode === 'code' ? 'Confirmar código' : 'Actualizar contraseña' 
                }}
              </button>
              
              <div class="auth-bottom-links">
                <template v-if="authMode === 'login'">
                  <span @click="goTo('register')">¿No tienes una cuenta?</span>
                  <span @click="goTo('forgot')">¿Has olvidado la contraseña?</span>
                </template>
                <template v-else-if="authMode === 'register'">
                  <span @click="goTo('login')">¿Ya tienes una cuenta? Inicia sesión</span>
                </template>
                <template v-else>
                  <span @click="goTo('login')">Volver al inicio de sesión</span>
                </template>
              </div>
            </form>
          </div>
        </div>

        <div class="auth-side-image">
          <div class="image-overlay"></div>
        </div>
      </div>
    </transition>

    <router-view :key="$route.fullPath" />
    
    <footer class="main-footer">
      CódigoGamer es una página destinada a la venta de claves de videojuegos digitales, 
      así como pone a dispocisión de cualquier persona la posibilidad de descargar cualquier 
      juego abandonware de forma gratuita.
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from './components/Navbar.vue';
import CategoriesMenu from './components/CategoriesMenu.vue';
import { currentUser, isLoggedIn, loginUser, registerUser, logoutUser } from './store/auth.js';

const router = useRouter();
const activePanel = ref(null);
const authMode = ref('login'); 

const globalAnnouncements = ref([]);
const loadAnnouncements = () => {
  globalAnnouncements.value = JSON.parse(localStorage.getItem('CódigoGamer_announcements')) || [];
};

onMounted(() => {
  loadAnnouncements();
  window.addEventListener('storage', loadAnnouncements);
});

const authForm = ref({
  name: '',
  email: '',
  password: '',
  phone: '',
  code: '',
  confirmPassword: ''
});

const isOverlayActive = computed(() => activePanel.value !== null);
const activeTabAuth = computed(() => activePanel.value === 'auth');

const togglePanel = (panelName) => {
  if (activePanel.value === panelName) {
    activePanel.value = null;
  } else {
    activePanel.value = panelName;
  }
};

const openAuthModal = (mode) => {
  authMode.value = mode;
  activePanel.value = 'auth';
};

const closeAllPanels = () => {
  activePanel.value = null;
  authMode.value = 'login';
  authForm.value = { name: '', email: '', password: '', phone: '', code: '', confirmPassword: '' };
};

const goTo = (mode) => { 
  authMode.value = mode; 
};

const handleAuthFlow = () => {
  if (authMode.value === 'login') {
    loginUser(authForm.value.email, authForm.value.password);
    closeAllPanels();
  } 
  else if (authMode.value === 'register') {
    registerUser(authForm.value.name, authForm.value.email, authForm.value.password);
    closeAllPanels();
  } 
  else if (authMode.value === 'forgot') {
    goTo('code');
  } 
  else if (authMode.value === 'code') {
    goTo('reset');
  } 
  else if (authMode.value === 'reset') {
    if (authForm.value.password !== authForm.value.confirmPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }
    alert("¡Contraseña actualizada con éxito!");
    goTo('login');
  }
};

const handleLogout = () => {
  logoutUser();
  closeAllPanels();
  router.push('/'); 
};
</script>

<style>

* { box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 0; }
body { background-color: #2b2d31; color: #f2f3f5; min-height: 100vh; }
.app-container { display: flex; flex-direction: column; min-height: 100vh; }

.blur-overlay {
  position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
  background-color: transparent; backdrop-filter: none; z-index: 900;
}

.ui-panel { 
  position: absolute; z-index: 1000; 
  background-color: #313338;
  border-radius: 12px; 
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3); 
  border: 1px solid #41434a;
}

.config-menu { top: 65px; right: 24px; width: 250px; }
.config-menu .user-info { padding: 10px 16px; border-bottom: 1px solid #41434a; margin-bottom: 5px; }
.config-menu .user-name { color: #ffffff; font-weight: bold; font-size: 16px; margin: 0; }
.config-menu .user-email { color: #b5bac1; font-size: 12px; margin: 0; }
.config-menu a, .config-menu button { 
  display: block; width: 100%; text-align: left; background: transparent; border: none; 
  color: #f2f3f5; padding: 12px 16px; font-size: 14px; text-decoration: none; cursor: pointer; 
}
.config-menu a:hover, .config-menu button:hover { background-color: #41434a; }
.config-menu .divider { height: 1px; background-color: #41434a; margin: 5px 0; }
.config-menu .logout-btn { color: #ff6b6b; font-weight: bold; }

.main-footer { 
  text-align: center; padding: 20px; color: #b5bac1; font-size: 13px; 
  margin-top: auto; border-top: 1px solid #41434a; background-color: #1e1f22; 
}

.global-banners { width: 100%; z-index: 2000; }
.global-banner { text-align: center; padding: 10px; color: white; font-size: 14px; }
.global-banner.indigo { background-color: #3f51b5; }
.global-banner.orange { background-color: #ea580c; }
.global-banner.red { background-color: #f44336; }

.auth-fullscreen-layout {
  position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
  z-index: 3000; display: flex; background-color: #1e1f22;
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.auth-side-form { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; position: relative; max-width: 50vw; }

.btn-close-auth {
  position: absolute; top: 30px; left: 40px; background: transparent; border: none;
  color: #b5bac1; font-size: 24px; cursor: pointer; transition: 0.2s;
}
.btn-close-auth:hover { color: #ffffff; transform: scale(1.1); }

.auth-content-wrapper { width: 100%; max-width: 400px; padding: 20px; }
.auth-title { color: #ffffff; font-size: 26px; font-weight: 700; margin-bottom: 25px; }

.auth-form-split { display: flex; flex-direction: column; gap: 15px; }

.input-dark {
  padding: 15px 18px; border-radius: 8px; border: 1px solid #41434a;
  background-color: #2b2d31; color: #ffffff; font-size: 15px; outline: none; transition: 0.2s;
}
.input-dark::placeholder { color: #80848e; }
.input-dark:focus { border-color: #ea580c; box-shadow: 0 0 0 2px rgba(194, 65, 12, 0.2); }
.input-dark:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-auth-orange {
  background: linear-gradient(90deg, #c2410c, #9a3412);
  color: #f8fafc; font-weight: bold; padding: 16px; border-radius: 8px; border: none;
  cursor: pointer; font-size: 16px; margin-top: 10px; transition: 0.2s;
  box-shadow: 0 4px 15px rgba(154, 52, 18, 0.2);
}
.btn-auth-orange:hover { background: linear-gradient(90deg, #ea580c, #c2410c); transform: translateY(-1px); }

.auth-bottom-links { display: flex; justify-content: space-between; margin-top: 15px; }
.auth-bottom-links span { font-size: 13px; color: #b5bac1; cursor: pointer; transition: 0.2s; }
.auth-bottom-links span:hover { color: #ffffff; text-decoration: underline; }

.auth-side-image {
  flex: 1; background-image: url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop');
  background-size: cover; background-position: center; position: relative;
}

.image-overlay {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(to right, #1e1f22 0%, rgba(30, 31, 34, 0) 15%);
}

@media (max-width: 900px) {
  .auth-side-form { max-width: 100vw; flex: none; width: 100%; padding: 40px 20px;}
  .auth-side-image { display: none; }
  .btn-close-auth { left: 20px; top: 20px; }
}
</style>