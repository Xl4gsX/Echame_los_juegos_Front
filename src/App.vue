<template>
  <div class="app-container">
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
      <router-link v-if="currentUser?.rol === 'admin'" to="/admin" @click="closeAllPanels" style="color: #a4e5e5; font-weight: bold;">Panel de Administrador</router-link>      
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

            <!-- Para el futuro con apis para registro externo
            <div class="social-login-grid" v-if="authMode === 'login' || authMode === 'register'">
              <button class="social-btn btn-fb">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z"/></svg>
              </button>
              <button class="social-btn btn-google">
                <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              </button>
              <button class="social-btn btn-apple">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.05 2.78.72 3.4 1.8-3.04 1.77-2.5 5.75.29 6.88-1.02 2.66-2.59 4.39-2.34 4.33zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
              </button>
              <button class="social-btn btn-discord">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
              </button>
            </div> 

            <div class="auth-separator" v-if="authMode === 'login' || authMode === 'register'">
              <span>O</span>
            </div>-->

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
                <p style="color: #a0a0a5; font-size: 14px; margin-bottom: 10px;">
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
          <!-- Se puede cambiar la url por cualquiera -->
          <div class="image-overlay"></div>
        </div>

      </div>
    </transition>

    <router-view />
    
    <footer class="main-footer">
      EchamelosJuegos.com es una página destinada a la venta de videojuegos y abandonware.
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from './components/Navbar.vue';
import CategoriesMenu from './components/CategoriesMenu.vue';
import { currentUser, isLoggedIn, loginUser, registerUser, logoutUser } from './store/auth.js';

const router = useRouter();
const activePanel = ref(null);
const authMode = ref('login'); 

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
body { background-color: #0d4f4f; color: #ffffff; min-height: 100vh; }
.app-container { display: flex; flex-direction: column; min-height: 100vh; }

.blur-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: transparent; 
  backdrop-filter: none;
  z-index: 900;

}.ui-panel { 
  position: absolute; 
  z-index: 1000; 
  background-color: #164e4e; 
  border-radius: 12px; 
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3); 
}

.config-menu { top: 65px; right: 24px; width: 250px; border: 1px solid #116161; }
.config-menu .user-info { padding: 10px 16px; border-bottom: 1px solid #222229; margin-bottom: 5px; }
.config-menu .user-name { color: #fcfcfc; font-weight: bold; font-size: 16px; margin: 0; }
.config-menu .user-email { color: #8fb8b8; font-size: 12px; margin: 0; }
.config-menu a, .config-menu button { display: block; width: 100%; text-align: left; background: transparent; border: none; color: #ffffff; padding: 12px 16px; font-size: 14px; text-decoration: none; cursor: pointer; }
.config-menu a:hover, .config-menu button:hover { background-color: #216b6b; }
.config-menu .divider { height: 1px; background-color: #216b6b; margin: 5px 0; }
.config-menu .logout-btn { color: #ff6b6b; font-weight: bold; }

.main-footer { text-align: center; padding: 20px; color: #8fb8b8; font-size: 13px; margin-top: auto; border-top: 2px solid #216b6b; background-color: #0a3d3d; }

.auth-fullscreen-layout {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 3000;
  display: flex;
  background-color: #1a1a1d;
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.auth-side-form {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  max-width: 50vw;
}

.btn-close-auth {
  position: absolute;
  top: 30px;
  left: 40px;
  background: transparent;
  border: none;
  color: #8fb8b8;
  font-size: 24px;
  cursor: pointer;
  transition: 0.2s;
}
.btn-close-auth:hover { color: #ffffff; transform: scale(1.1); }

.auth-content-wrapper {
  width: 100%;
  max-width: 400px;
  padding: 20px;
}

.auth-title {
  color: #ffffff;
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 25px;
}

.social-login-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 25px;
}

.social-btn {
  height: 45px;
  border-radius: 8px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.2s;
}
.social-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }

.btn-fb { background-color: #1877F2; color: white; }
.btn-google { background-color: #ffffff; color: #333; }
.btn-apple { background-color: #000000; color: white; }
.btn-discord { background-color: #5865F2; color: white; }

.auth-separator {
  display: flex;
  align-items: center;
  color: #66666e;
  font-size: 13px;
  margin-bottom: 25px;
}
.auth-separator::before, .auth-separator::after {
  content: '';
  flex: 1;
  height: 1px;
  background-color: #333338;
  margin: 0 15px;
}

.auth-form-split {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.input-dark {
  padding: 15px 18px;
  border-radius: 8px;
  border: 1px solid #333338;
  background-color: #222226;
  color: #ffffff;
  font-size: 15px;
  outline: none;
  transition: 0.2s;
}
.input-dark::placeholder { color: #88888e; }
.input-dark:focus { border-color: #ff5e00; background-color: #2a2a2f; }
.input-dark:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-auth-orange {
  background: linear-gradient(90deg, #ff5e00, #ff8c00);
  color: white;
  font-weight: bold;
  padding: 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  margin-top: 10px;
  transition: 0.2s;
  box-shadow: 0 4px 15px rgba(255, 94, 0, 0.3);
}
.btn-auth-orange:hover { filter: brightness(1.1); transform: translateY(-1px); }

.auth-bottom-links {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
}
.auth-bottom-links span {
  font-size: 13px;
  color: #a0a0a5;
  cursor: pointer;
  transition: 0.2s;
}
.auth-bottom-links span:hover { color: #ffffff; text-decoration: underline; }

.auth-side-image {
  flex: 1;
  
  background-image: url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop'); /* esta url para cambiar imagen>*/
  background-size: cover;
  background-position: center;
  position: relative;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, #1a1a1d 0%, rgba(26, 26, 29, 0) 15%);
}

@media (max-width: 900px) {
  .auth-side-form { max-width: 100vw; flex: none; width: 100%; padding: 40px 20px;}
  .auth-side-image { display: none; }
  .btn-close-auth { left: 20px; top: 20px; }
}
</style>