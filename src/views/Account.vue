<template>
  <main class="page-main">
    <div class="account-layout">
      
      <aside class="account-sidebar">
        <button 
          class="account-tab-btn" 
          :class="{ active: activeTab === 'perfil' }" 
          @click="activeTab = 'perfil'"
        >Perfil</button>
        <button 
          class="account-tab-btn" 
          :class="{ active: activeTab === 'pagos' }" 
          @click="activeTab = 'pagos'"
        >Métodos de Pago</button>
        <button 
          class="account-tab-btn" 
          :class="{ active: activeTab === 'direcciones' }" 
          @click="activeTab = 'direcciones'"
        >Direcciones de Envío</button>
        <button 
          class="account-tab-btn" 
          :class="{ active: activeTab === 'compras' }" 
          @click="activeTab = 'compras'"
        >Historial de Compras</button>
        <div class="divider"></div>
        <button class="account-tab-btn text-orange" @click="router.push('/seller')">
          Panel de Vendedor
        </button>
      </aside>

      <section class="account-content-area">
        
        <div v-if="activeTab === 'perfil'" class="tab-content">
          <div class="section-header"><h2>Información Personal</h2></div>
          <form @submit.prevent="saveForm('perfil')" class="form-grid">
            <div class="form-group">
              <label class="form-label">Nombre Completo</label>
              <input type="text" class="form-input" v-model="user.name" required>
            </div>
            <div class="form-group">
              <label class="form-label">Correo Electrónico</label>
              <input type="email" class="form-input" v-model="user.email" required>
            </div>
            <div class="form-group">
              <label class="form-label">Teléfono de Contacto</label>
              <input type="tel" class="form-input" v-model="user.phone">
            </div>
            <div class="form-group">
              <h3 class="form-subtitle">Seguridad</h3>
              <label class="form-label">Nueva Contraseña (Opcional)</label>
              <input type="password" class="form-input" placeholder="••••••••">
            </div>
            <button type="submit" class="btn-orange form-submit" :class="{ 'btn-success': saveStatus === 'perfil' }">
              {{ saveStatus === 'perfil' ? '¡Guardado con éxito!' : 'Guardar Cambios' }}
            </button>
          </form>
        </div>

        <div v-if="activeTab === 'pagos'" class="tab-content">
          <div class="section-header"><h2>Métodos de Pago</h2></div>
          
          <div class="saved-data-card">
            <div>
              <h3>Tarjeta terminada en 4242</h3>
              <p>Expira: 12/28 | VISA</p>
            </div>
            <div class="card-actions">
              <button class="btn-outline-blue">Editar</button>
              <button class="btn-outline-red">Eliminar</button>
            </div>
          </div>

          <h3 class="form-subtitle" style="margin-top: 30px;">Añadir Nuevo Método</h3>
          <form @submit.prevent="saveForm('pagos')" class="form-grid">
            <div class="form-group span-2">
              <label class="form-label">Nombre en la tarjeta</label>
              <input type="text" class="form-input" placeholder="Ej. Brian Ortiz" required>
            </div>
            <div class="form-group span-2">
              <label class="form-label">Número de Tarjeta</label>
              <input type="text" class="form-input" placeholder="0000 0000 0000 0000" maxlength="19" required>
            </div>
            <div class="form-group">
              <label class="form-label">Expiración (MM/AA)</label>
              <input type="text" class="form-input" placeholder="12/26" maxlength="5" required>
            </div>
            <div class="form-group">
              <label class="form-label">CVC</label>
              <input type="password" class="form-input" placeholder="123" maxlength="3" required>
            </div>
            <button type="submit" class="btn-orange form-submit span-2" :class="{ 'btn-success': saveStatus === 'pagos' }">
              {{ saveStatus === 'pagos' ? '¡Tarjeta Guardada!' : 'Guardar Tarjeta' }}
            </button>
          </form>
        </div>

        <div v-if="activeTab === 'direcciones'" class="tab-content">
          <div class="section-header"><h2>Direcciones de Envío</h2></div>
          
          <div class="saved-data-card">
            <div>
              <h3>Casa</h3>
              <p>Av. Siempre Viva 742, Springfield, C.P. 12345</p>
            </div>
            <div class="card-actions">
              <button class="btn-outline-blue">Editar</button>
              <button class="btn-outline-red">Eliminar</button>
            </div>
          </div>

          <h3 class="form-subtitle" style="margin-top: 30px;">Añadir Nueva Dirección</h3>
          <form @submit.prevent="saveForm('direcciones')" class="form-grid">
            <div class="form-group span-2">
              <label class="form-label">Calle y Número</label>
              <input type="text" class="form-input" required>
            </div>
            <div class="form-group">
              <label class="form-label">Ciudad</label>
              <input type="text" class="form-input" required>
            </div>
            <div class="form-group">
              <label class="form-label">Código Postal</label>
              <input type="text" class="form-input" required>
            </div>
            <div class="form-group span-2">
              <label class="form-label">Instrucciones Adicionales (Opcional)</label>
              <textarea class="form-input" style="resize: vertical; min-height: 80px;"></textarea>
            </div>
            <button type="submit" class="btn-orange form-submit span-2" :class="{ 'btn-success': saveStatus === 'direcciones' }">
              {{ saveStatus === 'direcciones' ? '¡Dirección Guardada!' : 'Guardar Dirección' }}
            </button>
          </form>
        </div>

        <div v-if="activeTab === 'compras'" class="tab-content">
          
          <div v-if="!selectedOrder">
            <div class="section-header"><h2>Historial de Compras</h2></div>
            
            <div v-if="orderHistory.length === 0" class="empty-state">
              <p>No tienes compras registradas aún.</p>
            </div>

            <div v-else>
              <div v-for="order in orderHistory" :key="order.id" class="order-card">
                <div class="order-header">
                  <h3>Orden #{{ order.id }}</h3>
                  <span>Fecha: {{ order.date }}</span>
                </div>
                
                <div v-for="(item, idx) in order.items" :key="idx" class="order-item">
                  <div class="order-item-img" :style="{ backgroundImage: `url(${getGameImage(item.id)})` }"></div>
                  <div>
                    <h4>{{ item.title }} (x{{ item.quantity }})</h4>
                    <p class="order-item-meta">Formato: {{ item.format }} | Edición: {{ item.edition }}</p>
                  </div>
                </div>

                <div style="text-align: right; margin-top: 15px;">
                  <button class="btn-outline-blue" @click="selectedOrder = order">Ver Recibo Completo</button>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="receipt-view">
            <div style="margin-bottom: 20px; display: flex; gap: 10px;">
              <button @click="selectedOrder = null" class="btn-outline-blue">← Volver al Historial</button>
              <button @click="printReceipt" class="btn-success" style="padding: 8px 16px; border: none; border-radius: 8px; cursor: pointer; color: white; font-weight: bold;">
                Descargar (PDF)
              </button>
            </div>
            
            <h3 style="margin-bottom: 10px; color: white;">Detalles de la Orden #{{ selectedOrder.id }}</h3>
            <p style="margin-bottom: 20px; color: #cbdada;">Fecha: {{ selectedOrder.date }}</p>
            
            <div style="overflow-x: auto;">
              <table class="inventory-table">
                <thead>
                  <tr><th>#</th><th>Nombre</th><th>Formato</th><th>Edición</th><th>Precio</th></tr>
                </thead>
                <tbody>
                  <tr v-for="(item, idx) in selectedOrder.items" :key="idx">
                    <td>{{ idx + 1 }}</td>
                    <td>{{ item.title }}</td>
                    <td style="text-transform: capitalize;">{{ item.format }}</td>
                    <td>{{ item.edition }}</td>
                    <td>${{ (item.price * item.quantity).toFixed(2) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div style="margin-top: 20px; text-align: right;">
              <p style="color: #cbdada;">Método de Pago: <strong style="text-transform: capitalize;">{{ selectedOrder.payment }}</strong></p>
              <h2 style="margin-top: 10px; color: #a4e5e5;">Total Pagado: ${{ selectedOrder.total }}</h2>
            </div>
          </div>

        </div>

      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { initialGames } from '../data/games.js';

const router = useRouter();
const activeTab = ref('perfil');
const saveStatus = ref(null);

const user = ref({
  name: 'Brian Ortiz Romero',
  email: 'usuario@correo.com',
  phone: '+01 123 456 7890'
});

const orderHistory = ref([]);
const selectedOrder = ref(null);

onMounted(() => {
  const history = JSON.parse(localStorage.getItem('echamelosjuegos_history')) || [];
  orderHistory.value = history.reverse();
});

const getGameImage = (id) => {
  const localGames = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  const allGames = [...initialGames, ...localGames];
  const game = allGames.find(g => Number(g.id) === Number(id));
  return game ? (game.gallery && game.gallery.length > 0 ? game.gallery[0] : game.image) : '';
};

const saveForm = (formName) => {
  saveStatus.value = formName;
  setTimeout(() => {
    saveStatus.value = null;
  }, 2000);
};

const printReceipt = () => {
  window.print();
};
</script>

<style scoped>
.page-main { max-width: 1200px; margin: 40px auto; padding: 0 20px; min-height: 60vh; }
.account-layout { display: grid; grid-template-columns: 250px 1fr; gap: 30px; }

.account-sidebar { background-color: #0a3d3d; border-radius: 15px; padding: 20px 0; height: fit-content; box-shadow: 0 6px 15px rgba(0,0,0,0.2); }
.account-tab-btn { display: block; width: 100%; text-align: left; background: transparent; border: none; color: #cbdada; padding: 15px 25px; font-size: 15px; font-weight: 500; cursor: pointer; transition: 0.2s; border-left: 4px solid transparent; }
.account-tab-btn:hover { background-color: #135656; color: #ffffff; }
.account-tab-btn.active { background-color: #164e4e; color: #a4e5e5; border-left: 4px solid #a4e5e5; font-weight: bold; }
.divider { height: 1px; background-color: #216b6b; margin: 15px 0; }
.text-orange { color: #ff5e00 !important; font-weight: bold; }

.account-content-area { background-color: #164e4e; border-radius: 15px; padding: 40px; box-shadow: 0 6px 15px rgba(0,0,0,0.2); }
.tab-content { animation: fadeIn 0.3s ease-in-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
.section-header { border-bottom: 2px solid #216b6b; padding-bottom: 10px; margin-bottom: 20px; }
.section-header h2 { color: white; margin: 0; font-size: 22px; }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; max-width: 700px; }
.form-group { display: flex; flex-direction: column; }
.span-2 { grid-column: span 2; }
.form-label { color: #cbdada; margin-bottom: 8px; font-size: 14px; }
.form-subtitle { color: #cbdada; font-size: 16px; margin-bottom: 15px; }
.form-input { padding: 12px; border-radius: 8px; border: 1px solid #216b6b; background-color: #0a3d3d; color: white; outline: none; }
.form-input:focus { border-color: #a4e5e5; }
.form-submit { max-width: 250px; padding: 12px; border-radius: 8px; font-size: 15px; border: none; cursor: pointer; transition: 0.3s; }

.saved-data-card { background-color: #0a3d3d; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #a4e5e5; display: flex; justify-content: space-between; align-items: center; }
.saved-data-card h3 { color: white; margin-bottom: 5px; font-size: 16px; }
.saved-data-card p { color: #cbdada; font-size: 14px; margin: 0; }
.card-actions { display: flex; gap: 10px; }

.btn-orange { background-color: #ff5e00; color: white; font-weight: bold; }
.btn-orange:hover { background-color: #e65500; }
.btn-success { background-color: #2ecc71 !important; color: #004d00 !important; }
.btn-outline-blue { background: transparent; border: 1px solid #a4e5e5; color: #a4e5e5; padding: 6px 12px; border-radius: 8px; cursor: pointer; transition: 0.2s; }
.btn-outline-blue:hover { background-color: #a4e5e5; color: #164e4e; }
.btn-outline-red { background: transparent; border: 1px solid #ff6b6b; color: #ff6b6b; padding: 6px 12px; border-radius: 8px; cursor: pointer; transition: 0.2s; }
.btn-outline-red:hover { background-color: #ff6b6b; color: white; }

.empty-state { background-color: #0a3d3d; padding: 30px; border-radius: 10px; text-align: center; color: #cbdada; }
.order-card { background-color: #0a3d3d; padding: 20px; border-radius: 12px; margin-bottom: 20px; }
.order-header { display: flex; justify-content: space-between; margin-bottom: 15px; border-bottom: 1px solid #164e4e; padding-bottom: 10px; }
.order-header h3 { color: white; margin: 0; font-size: 18px; }
.order-header span { color: #cbdada; font-size: 14px; }
.order-item { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #164e4e; }
.order-item-img { width: 70px; height: 70px; border-radius: 8px; background-size: cover; background-position: center; }
.order-item h4 { color: white; margin: 0 0 5px 0; font-size: 15px; }
.order-item-meta { color: #a4e5e5; font-size: 13px; margin: 0; text-transform: capitalize; }

.inventory-table { width: 100%; border-collapse: collapse; text-align: left; color: #ffffff; }
.inventory-table th { color: #a4e5e5; padding: 12px 15px; border-bottom: 2px solid #216b6b; font-weight: 600; }
.inventory-table td { padding: 15px; border-bottom: 1px solid #216b6b; font-size: 14px; }

@media (max-width: 900px) {
  .account-layout { grid-template-columns: 1fr; }
  .form-grid { grid-template-columns: 1fr; }
  .span-2 { grid-column: span 1; }
  .saved-data-card { flex-direction: column; align-items: flex-start; gap: 15px; }
}

@media print {
  body * { visibility: hidden; }
  .receipt-view, .receipt-view * { visibility: visible !important; color: black !important; }
  .receipt-view { position: absolute; left: 0; top: 0; width: 100%; padding: 20px; background: white; }
  button { display: none !important; }
}
</style>