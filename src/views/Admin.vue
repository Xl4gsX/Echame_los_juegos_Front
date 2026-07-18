<template>
  <main class="page-main-wide">
    <div class="admin-layout">
      
      <aside class="admin-sidebar">
        <div class="admin-profile-summary">
          <div class="admin-avatar">A</div>
          <div>
            <h4>Admin Central</h4>
            <span>EchamelosJuegos</span>
          </div>
        </div>
        <div class="divider"></div>

        <button class="account-tab-btn" :class="{ active: activeTab === 'metrics' }" @click="activeTab = 'metrics'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
          Panel Global y Finanzas
        </button>        

        <button class="account-tab-btn" :class="{ active: activeTab === 'users' }" @click="activeTab = 'users'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          Control de Usuarios
        </button>        

        <button class="account-tab-btn" :class="{ active: activeTab === 'catalog' }" @click="activeTab = 'catalog'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
          Catálogo de Productos
        </button>        

        <button class="account-tab-btn" :class="{ active: activeTab === 'promos' }" @click="activeTab = 'promos'">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
          Banners y Anuncios
        </button>

        <div class="divider"></div>
        <button class="account-tab-btn text-orange" @click="router.push('/')">Volver a la Tienda</button>
      </aside>

      <section class="admin-content-area">
        
        <div v-if="activeTab === 'metrics'" class="tab-content">
          <div class="section-header"><h2>Panel de Control Financiero (Licitaciones y Auditoría)</h2></div>
          
          <div class="metrics-grid">
            <div class="metric-card glass-effect border-blue">
              <h3>Ingresos Brutos Totales</h3>
              <p class="metric-value">${{ globalFinance.gross.toFixed(2) }}</p>
              <span>Total procesado en pasarelas de pago</span>
            </div>
            <div class="metric-card glass-effect border-green">
              <h3>Ganancias por Comisión (10%)</h3>
              <p class="metric-value text-green">${{ globalFinance.commissions.toFixed(2) }}</p>
              <span>Ingresos netos de la plataforma</span>
            </div>
            <div class="metric-card glass-effect border-orange">
              <h3>Órdenes Totales</h3>
              <p class="metric-value text-orange">{{ globalFinance.ordersCount }}</p>
              <span>Pedidos completados con éxito</span>
            </div>
          </div>

          <h3 class="sub-title">Últimas Transacciones Auditadas</h3>
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>ID Orden</th>
                  <th>Fecha</th>
                  <th>Comprador</th>
                  <th>Método de Pago</th>
                  <th>Subtotal</th>
                  <th>Comisión (10%)</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="order in mockOrders" :key="order.id">
                  <td><strong>#{{ order.id }}</strong></td>
                  <td>{{ order.date }}</td>
                  <td>{{ order.customer }}</td>
                  <td style="text-transform: capitalize;">{{ order.payment }}</td>
                  <td>${{ order.subtotal }}</td>
                  <td class="text-green">${{ (order.subtotal * 0.1).toFixed(2) }}</td>
                  <td><strong>${{ order.total }}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="activeTab === 'users'" class="tab-content">
          <div class="section-header"><h2>Gestión de Cuentas y Permisos</h2></div>
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol Administrativo</th>
                  <th>Verificación</th>
                  <th>Estado de Cuenta</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in mockUsers" :key="user.id">
                  <td>{{ user.id }}</td>
                  <td><strong>{{ user.name }}</strong></td>
                  <td>{{ user.email }}</td>
                  <td>
                    <span class="role-badge" :class="user.role">{{ user.role }}</span>
                  </td>
                  <td>
                    <button class="action-toggle-btn" :class="{ verified: user.verified }" @click="user.verified = !user.verified">
                      {{ user.verified ? '✔ Verificado' : '✖ Sin Verificar' }}
                    </button>
                  </td>
                  <td>
                    <span :class="user.active ? 'text-green' : 'text-red'">
                      ● {{ user.active ? 'Activo' : 'Baneado / Inactivo' }}
                    </span>
                  </td>
                  <td>
                    <button class="btn-outline-red" style="padding: 4px 10px; font-size: 12px;" @click="user.active = !user.active">
                      {{ user.active ? 'Banear' : 'Reactivar' }}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="activeTab === 'catalog'" class="tab-content">
          <div class="section-header"><h2>Supervisión Global del Catálogo</h2></div>
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Artículo</th>
                  <th>Formato</th>
                  <th>Precio</th>
                  <th>Destacado en Home</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="game in allGames" :key="game.id">
                  <td style="text-transform: capitalize;">
                    <span :class="game.productType === 'abandonware' ? 'text-orange' : game.productType === 'coleccionable' ? 'text-blue' : 'text-purple'">
                      {{ game.productType || 'Juego' }}
                    </span>
                  </td>
                  <td><strong>{{ game.title }}</strong></td>
                  <td style="text-transform: capitalize;">{{ game.format || 'digital' }}</td>
                  <td>{{ game.price > 0 ? '$' + Number(game.price).toFixed(2) : 'Gratis' }}</td>
                  <td>
                    <input type="checkbox" v-model="game.isFlash" @change="toggleFeatured(game)" style="transform: scale(1.3); accent-color: #ff5e00; cursor: pointer;">
                  </td>
                  <td>
                    <button class="btn-outline-red" style="padding: 4px 10px; font-size: 12px;" @click="deleteProduct(game.id)">Eliminar de la Tienda</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="activeTab === 'promos'" class="tab-content">
          <div class="section-header"><h2>Creador de Anuncios y Alertas Globales</h2></div>
          
          <div class="promo-manager-grid">
            <form @submit.prevent="createAnnouncement" class="promo-form glass-effect">
              <h3>Crear Alerta / Promoción</h3>
              <div class="form-group">
                <label class="form-label">Título del Anuncio</label>
                <input type="text" class="form-input" v-model="newAnnouncement.title" placeholder="Ej. ¡Rebajas de Verano!" required>
              </div>
              <div class="form-group">
                <label class="form-label">Contenido / Descripción</label>
                <input type="text" class="form-input" v-model="newAnnouncement.content" placeholder="Ej. 20% de descuento en todos los juegos retro..." required>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">Emoji Icono</label>
                  <input type="text" class="form-input" v-model="newAnnouncement.emoji" placeholder="Ej. 🔥">
                </div>
                <div class="form-group">
                  <label class="form-label">Color de Alerta</label>
                  <select class="form-input" v-model="newAnnouncement.color">
                    <option value="indigo">Índigo Profundo</option>
                    <option value="orange">Naranja Alerta</option>
                    <option value="red">Rojo Emergencia</option>
                  </select>
                </div>
              </div>
              <button type="submit" class="btn-orange" style="margin-top: 15px; width: 100%; padding: 12px;">Publicar Anuncio Global</button>
            </form>

            <div class="promo-list">
              <h3>Anuncios Activos en la Plataforma</h3>
              <div v-if="announcements.length === 0" class="empty-state">No hay anuncios activos.</div>
              <div v-else v-for="(ann, idx) in announcements" :key="idx" class="admin-announcement-card" :class="ann.color">
                <div style="display: flex; gap: 15px; align-items: center;">
                  <span class="ann-emoji">{{ ann.emoji }}</span>
                  <div>
                    <h4>{{ ann.title }}</h4>
                    <p>{{ ann.content }}</p>
                  </div>
                </div>
                <button class="remove-promo-btn" @click="removeAnnouncement(idx)">×</button>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { initialGames } from '../data/games.js';

const router = useRouter();
const activeTab = ref('metrics');
const allGames = ref([]);

const announcements = ref([]);
const newAnnouncement = ref({ title: '', content: '', emoji: '🔥', color: 'indigo' });

const mockUsers = ref([
  { id: 1, name: 'Juan Pérez', email: 'juan@email.com', role: 'comprador', verified: true, active: true },
  { id: 2, name: 'María García', email: 'maria@email.com', role: 'vendedor', verified: true, active: true },
  { id: 3, name: 'Carlos López', email: 'carlos@email.com', role: 'desarrollador', verified: false, active: true },
  { id: 4, name: 'Admin Sistema', email: 'admin@ecommerce.com', role: 'admin', verified: true, active: true }
]);

const mockOrders = ref([
  { id: 'PED-2026-0001', date: '12/7/2026', customer: 'Juan Pérez', payment: 'tarjeta', subtotal: 45.00, total: 50.00 },
  { id: 'PED-2026-0002', date: '14/7/2026', customer: 'Carlos López', payment: 'paypal', subtotal: 29.99, total: 34.99 }
]);

onMounted(() => {
  loadProducts();
  announcements.value = JSON.parse(localStorage.getItem('echamelosjuegos_announcements')) || [];
});

const loadProducts = () => {
  const localGames = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  allGames.value = [...initialGames, ...localGames];
};

const globalFinance = computed(() => {
  const gross = mockOrders.value.reduce((sum, order) => sum + order.subtotal, 0);
  const commissions = gross * 0.10;
  return {
    gross,
    commissions,
    ordersCount: mockOrders.value.length
  };
});

const toggleFeatured = (game) => {
  const localGames = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  const idx = localGames.findIndex(g => Number(g.id) === Number(game.id));
  if (idx > -1) {
    localGames[idx].isFlash = game.isFlash;
    localStorage.setItem('echamelosjuegos_games', JSON.stringify(localGames));
  } else {
    game.isFlash = game.isFlash;
    localGames.push(game);
    localStorage.setItem('echamelosjuegos_games', JSON.stringify(localGames));
  }
};

const deleteProduct = (id) => {
  if (confirm('¿Estás seguro de eliminar este artículo del catálogo global de forma permanente?')) {
    let localGames = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
    localGames = localGames.filter(g => Number(g.id) !== Number(id));
    localStorage.setItem('echamelosjuegos_games', JSON.stringify(localGames));
    loadProducts();
  }
};

const createAnnouncement = () => {
  announcements.value.push({ ...newAnnouncement.value });
  localStorage.setItem('echamelosjuegos_announcements', JSON.stringify(announcements.value));
  newAnnouncement.value = { title: '', content: '', emoji: '🔥', color: 'indigo' };
};

const removeAnnouncement = (index) => {
  announcements.value.splice(index, 1);
  localStorage.setItem('echamelosjuegos_announcements', JSON.stringify(announcements.value));
};
</script>

<style scoped>
.page-main-wide { max-width: 1500px; width: 95%; margin: 40px auto; }
.account-layout { display: grid; grid-template-columns: 280px 1fr; gap: 30px; }

.admin-layout { display: grid; grid-template-columns: 280px 1fr; gap: 30px; }

.admin-sidebar { 
  background-color: #313338; 
  border-radius: 12px; 
  padding: 25px 0; 
  height: fit-content; 
  border: 1px solid #41434a; 
}

.admin-profile-summary { display: flex; align-items: center; gap: 15px; padding: 0 25px 20px 25px; }
.admin-avatar { width: 40px; height: 40px; background-color: #ea580c; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; }
.admin-profile-summary h4 { margin: 0; color: white; font-size: 16px; }
.admin-profile-summary span { color: #b5bac1; font-size: 12px; }

.account-tab-btn { 
  display: flex !important; 
  align-items: center; 
  gap: 12px;
  width: 100%; 
  text-align: left; 
  background: transparent; 
  border: none; 
  padding: 15px 25px; 
  font-size: 14px; 
  font-weight: 500; 
  cursor: pointer; 
  transition: 0.2s; 
  border-left: 4px solid transparent;
  color: #b5bac1;
}

.account-tab-btn:hover { 
  background-color: #1e1f22; 
  color: #ffffff;
}

.account-tab-btn.active { 
  background-color: #1e1f22; 
  color: #ffffff;
  border-left: 4px solid #ea580c;
  font-weight: bold; 
}
.divider { height: 1px; background-color: #41434a; margin: 15px 0; }
.text-orange { color: #ea580c !important; font-weight: bold; }

.admin-content-area { 
  background-color: #313338 !important; 
  border-radius: 12px; 
  padding: 40px; 
  border: 1px solid #41434a !important;
}

.admin-sidebar { 
  background-color: #313338; 
  border-radius: 12px; 
  padding: 25px 0; 
  height: fit-content; 
  border: 1px solid #41434a; 
}

.tab-content { animation: fadeIn 0.3s ease-in-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

.section-header { border-bottom: 2px solid #216b6b; padding-bottom: 10px; margin-bottom: 25px; }
.section-header h2 { color: white; margin: 0; font-size: 22px; }
.sub-title { font-size: 18px; color: #a4e5e5; margin: 30px 0 15px 0; }

.metrics-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px; }
.metric-card { padding: 25px; border-radius: 12px; border-top: 4px solid #ffffff; }
.metric-card h3 { font-size: 14px; color: #cbdada; margin: 0 0 10px 0; font-weight: normal; }
.metric-value { font-size: 32px; font-weight: bold; color: white; margin: 0 0 5px 0; }
.metric-card span { font-size: 12px; color: #8fb8b8; }
.border-blue { border-top-color: #3498db; }
.border-green { border-top-color: #2ecc71; }
.border-orange { border-top-color: #ff5e00; }
.glass-effect { 
  background-color: #2f3136 !important; 
  border: 1px solid #4f545c !important; 
}
.admin-content-area { 
  background-color: #36393f !important;
  border-radius: 12px; 
  padding: 40px; 
  border: 1px solid #4f545c !important;
}

.table-container { 
  overflow-x: auto; 
  background-color: #2f3136 !important;
  border-radius: 12px; 
  border: 1px solid #4f545c !important; 
}

.admin-table tr:hover { 
  background-color: #36393f !important; 
}

.admin-table th { 
  color: #ea580c; 
  padding: 15px; 
  border-bottom: 1px solid #4f545c !important;
}

.admin-table td { 
  padding: 15px; 
  border-bottom: 1px solid #4f545c !important; 
}

.role-badge { font-size: 11px; font-weight: bold; text-transform: uppercase; padding: 3px 8px; border-radius: 4px; }
.role-badge.admin { background-color: #ff4444; color: white; }
.role-badge.vendedor { background-color: #3498db; color: white; }
.role-badge.desarrollador { background-color: #9b59b6; color: white; }
.role-badge.comprador { background-color: #2ecc71; color: #004d00; }

.action-toggle-btn { background: transparent; border: 1px solid #ff4444; color: #ff4444; padding: 4px 10px; border-radius: 6px; font-size: 12px; cursor: pointer; font-weight: bold; }
.action-toggle-btn.verified { border-color: #2ecc71; color: #2ecc71; }

.btn-outline-red { background: transparent; border: 1px solid #ff6b6b; color: #ff6b6b; border-radius: 6px; cursor: pointer; font-weight: bold; transition: 0.2s; }
.btn-outline-red:hover { background-color: #ff6b6b; color: white; }

.promo-manager-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 30px; }
.promo-form { 
  padding: 25px; 
  border-radius: 12px; 
  background-color: #2f3136 !important;
  border: 1px solid #4f545c !important;
  height: fit-content; 
}
.promo-form h3, .promo-list h3 { 
  color: #ffffff; 
  font-size: 16px; 
  margin-bottom: 20px; 
}
.form-row { display: grid; grid-template-columns: 1fr 2fr; gap: 15px; }
.form-group { display: flex; flex-direction: column; margin-bottom: 15px; }
.form-label { color: #cbdada; margin-bottom: 6px; font-size: 13px; }
.form-input { 
  padding: 12px; 
  border-radius: 6px; 
  border: 1px solid #4f545c !important;
  background-color: #36393f !important;
  color: white !important; 
  outline: none; 
  font-size: 14px; 
}
.form-input:focus { 
  border-color: #ea580c !important;
}
.btn-orange { background-color: #ff5e00; color: white; font-weight: bold; border: none; border-radius: 6px; cursor: pointer; transition: 0.2s; }
.btn-orange:hover { background-color: #e65500; }

.promo-list { display: flex; flex-direction: column; gap: 15px; }
.empty-state { 
  text-align: center; 
  padding: 30px; 
  color: #b5bac1 !important; 
  background-color: #2f3136 !important;
  border: 1px dashed #4f545c !important; 
  border-radius: 8px; 
}

.admin-announcement-card { display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; border-radius: 8px; color: white; position: relative; }
.admin-announcement-card h4 { margin: 0 0 4px 0; font-size: 15px; }
.admin-announcement-card p { margin: 0; font-size: 13px; opacity: 0.9; }
.ann-emoji { font-size: 22px; }
.remove-promo-btn { background: transparent; border: none; color: white; font-size: 20px; cursor: pointer; opacity: 0.7; }
.remove-promo-btn:hover { opacity: 1; transform: scale(1.1); }

.indigo { background-color: #3f51b5; }
.orange { background-color: #ff9800; }
.red { background-color: #f44336; }

.text-green { color: #2ecc71 !important; }
</style>