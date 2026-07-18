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
        
        <button 
           v-if="currentUser?.rol === 'vendedor' || currentUser?.rol === 'admin'"
          class="account-tab-btn text-orange" 
           @click="router.push('/seller')"
        >
          Panel de Vendedor
        </button>
        <button 
           v-else
          class="account-tab-btn text-orange" 
           :class="{ active: activeTab === 'solicitud' }" 
           @click="activeTab = 'solicitud'"
        >
          ¿Deseas vender?
        </button>
      </aside>

      <section class="account-content-area">
        
        <div v-if="activeTab === 'perfil'" class="tab-content">
          <div class="section-header"><h2>Información Personal</h2></div>
          <form @submit.prevent="saveProfile" class="form-grid">
            <div class="form-group">
              <label class="form-label">Nombre Completo</label>
              <input type="text" class="form-input" v-model="user.name" required style="text-transform: capitalize;">
            </div>
            <div class="form-group">
              <label class="form-label">Correo Electrónico</label>
              <input type="email" class="form-input" v-model="user.email" required disabled style="opacity: 0.7;">
            </div>
            <div class="form-group">
              <label class="form-label">Teléfono de Contacto</label>
              <input type="tel" class="form-input" v-model="user.phone">
            </div>
            <div class="form-group">
              <h3 class="form-subtitle">Seguridad</h3>
              <label class="form-label">Nueva Contraseña (Opcional)</label>
              <input type="password" class="form-input" v-model="user.password" placeholder="••••••••">
            </div>
            <button type="submit" class="btn-orange form-submit" :class="{ 'btn-success': saveStatus === 'perfil' }">
              {{ saveStatus === 'perfil' ? '¡Guardado con éxito!' : 'Guardar Cambios' }}
            </button>
          </form>
        </div>

        <div v-if="activeTab === 'solicitud'" class="tab-content">
          <div class="section-header"><h2>Solicitud de Vendedor</h2></div>
          <div v-if="currentUser?.solicitudVendedor === 'pendiente'" class="empty-state" style="border: 1px solid #f59e0b;">
            <h3 style="color: #ea580c; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; gap: 10px;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                Solicitud en Revisión
            </h3>
            <p>Tu solicitud para convertirte en vendedor está siendo evaluada por un administrador. Te notificaremos por correo electrónico cuando sea aprobada.</p>
          </div>
          <div v-else>
            <p style="color: #b5bac1; margin-bottom: 25px; line-height: 1.6;">
              Únete a nuestra comunidad de vendedores y empieza a publicar tus propios videojuegos, claves digitales o artículos retro. Llena este formulario para que un administrador evalúe tu perfil.
            </p>
            <form @submit.prevent="submitSellerRequest" class="form-grid">
              <div class="form-group span-2">
                <label class="form-label">Nombre de la Tienda o Empresa</label>
                <input type="text" class="form-input" v-model="sellerForm.storeName" placeholder="Ej. RetroGames MX" required>
              </div>
              <div class="form-group span-2">
                <label class="form-label">¿Qué tipo de artículos planeas vender?</label>
                <textarea class="form-input" v-model="sellerForm.description" placeholder="Ej. Venderé juegos físicos de PS2 y subiré juegos abandonware..." style="resize: vertical; min-height: 80px;" required></textarea>
              </div>
              <div class="form-group span-2">
                <label class="form-label">Enlace a red social o página web (Opcional)</label>
                <input type="url" class="form-input" v-model="sellerForm.website" placeholder="https://...">
              </div>
              <button type="submit" class="btn-orange form-submit span-2">
                Enviar Solicitud de Vendedor
              </button>
            </form>
          </div>
        </div>

        <div v-if="activeTab === 'pagos'" class="tab-content">
          <div class="section-header"><h2>Métodos de Pago</h2></div>
          
          <div v-if="savedPayments.length === 0" class="empty-state">
            <p>No tienes métodos de pago guardados.</p>
          </div>
          <div v-for="payment in savedPayments" :key="payment.id" class="saved-data-card">
            <div style="display: flex; align-items: center; gap: 15px;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #ea580c;"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
              <div>
                <h3>Tarjeta terminada en {{ payment.last4 }}</h3>
                <p>Expira: {{ payment.exp }} | {{ payment.brand }}</p>
              </div>
            </div>
            <div class="card-actions">
              <button class="btn-outline-secondary" @click="editPayment(payment)">Editar</button>
              <button class="btn-outline-red" @click="deletePayment(payment.id)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </div>

          <h3 class="form-subtitle" style="margin-top: 30px;">
            {{ paymentForm.id ? 'Editando Método de Pago' : 'Añadir Nuevo Método' }}
          </h3>
          <form @submit.prevent="submitPaymentForm" class="form-grid">
            <div class="form-group span-2">
              <label class="form-label">Nombre en la tarjeta</label>
              <input type="text" class="form-input" v-model="paymentForm.name" placeholder="Ej. Brian Ortiz" required>
            </div>
            <div class="form-group span-2">
              <label class="form-label">Número de Tarjeta</label>
              <input type="text" class="form-input" v-model="paymentForm.number" placeholder="0000 0000 0000 0000" maxlength="19" required>
            </div>
            <div class="form-group">
              <label class="form-label">Expiración (MM/AA)</label>
              <input type="text" class="form-input" v-model="paymentForm.exp" placeholder="12/26" maxlength="5" required>
            </div>
            <div class="form-group">
              <label class="form-label">CVC</label>
              <input type="password" class="form-input" v-model="paymentForm.cvc" placeholder="123" maxlength="3" required>
            </div>
            
            <div class="span-2" style="display: flex; gap: 10px;">
              <button v-if="paymentForm.id" type="button" class="btn-outline-red" style="padding: 12px; border-radius: 8px;" @click="cancelEditPayment">Cancelar</button>
              <button type="submit" class="btn-orange form-submit" :class="{ 'btn-success': saveStatus === 'pagos' }" style="flex-grow: 1;">
                {{ saveStatus === 'pagos' ? '¡Tarjeta Guardada!' : 'Guardar Tarjeta' }}
              </button>
            </div>
          </form>
        </div>

        <div v-if="activeTab === 'direcciones'" class="tab-content">
          <div class="section-header"><h2>Direcciones de Envío</h2></div>
          
          <div v-if="savedAddresses.length === 0" class="empty-state">
            <p>No tienes direcciones guardadas.</p>
          </div>
          <div v-for="address in savedAddresses" :key="address.id" class="saved-data-card">
            <div>
              <h3>{{ address.title }}</h3>
              <p>{{ address.street }}, {{ address.city }}, C.P. {{ address.zip }}</p>
            </div>
            <div class="card-actions">
              <button class="btn-outline-secondary" @click="editAddress(address)">Editar</button>
              <button class="btn-outline-red" @click="deleteAddress(address.id)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </div>
          </div>

          <h3 class="form-subtitle" style="margin-top: 30px;">
             {{ addressForm.id ? 'Editando Dirección' : 'Añadir Nueva Dirección' }}
          </h3>
          <form @submit.prevent="submitAddressForm" class="form-grid">
            <div class="form-group span-2">
              <label class="form-label">Título de la dirección (Ej. Casa, Trabajo)</label>
              <input type="text" class="form-input" v-model="addressForm.title" required>
            </div>
            <div class="form-group span-2">
              <label class="form-label">Calle y Número</label>
              <input type="text" class="form-input" v-model="addressForm.street" required>
            </div>
            <div class="form-group">
              <label class="form-label">Ciudad</label>
              <input type="text" class="form-input" v-model="addressForm.city" required>
            </div>
            <div class="form-group">
              <label class="form-label">Código Postal</label>
              <input type="text" class="form-input" v-model="addressForm.zip" required>
            </div>
            <div class="form-group span-2">
              <label class="form-label">Instrucciones Adicionales (Opcional)</label>
              <textarea class="form-input" v-model="addressForm.details" style="resize: vertical; min-height: 80px;"></textarea>
            </div>
            
            <div class="span-2" style="display: flex; gap: 10px;">
              <button v-if="addressForm.id" type="button" class="btn-outline-red" style="padding: 12px; border-radius: 8px;" @click="cancelEditAddress">Cancelar</button>
              <button type="submit" class="btn-orange form-submit" :class="{ 'btn-success': saveStatus === 'direcciones' }" style="flex-grow: 1;">
                {{ saveStatus === 'direcciones' ? '¡Dirección Guardada!' : 'Guardar Dirección' }}
              </button>
            </div>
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
                  <button class="btn-outline-secondary" @click="selectedOrder = order">Ver Recibo Completo</button>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="receipt-view" id="printable-area">
            
            <div class="no-print" style="margin-bottom: 20px; display: flex; gap: 10px;">
               <button @click="selectedOrder = null" class="btn-outline-secondary">← Volver al Historial</button>
               <button @click="printReceipt" class="btn-success" style="padding: 8px 16px; border: none; border-radius: 8px; cursor: pointer; color: white; font-weight: bold; display: flex; align-items: center; gap: 8px;">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 14h12v8H6z"></path></svg>
                   Descargar Comprobante (PDF)
               </button>
             </div>
            
            <div class="receipt-pro-container">
              
              <div class="receipt-header">
                <div class="store-info">
                  <h2 style="color: #1e1f22; margin: 0; font-size: 28px; font-weight: 900;">ECHAMELOSJUEGOS</h2>
                  <p style="margin: 5px 0; color: #555; font-size: 14px;">La mejor tienda de videojuegos y abandonware</p>
                  <p style="margin: 0; color: #777; font-size: 13px;">contacto@echamelosjuegos.com | echamelosjuegos.com</p>
                </div>
                <div class="order-info">
                  <h1 style="color: #ea580c; margin: 0 0 10px 0; font-size: 22px; text-transform: uppercase;">Comprobante de Compra</h1>
                  <p><strong>Orden Nº:</strong> {{ selectedOrder.id }}</p>
                  <p><strong>Fecha:</strong> {{ selectedOrder.date }}</p>
                  <p><strong>Método de Pago:</strong> <span style="text-transform: capitalize;">{{ selectedOrder.payment }}</span></p>
                </div>
              </div>

              <div class="customer-info">
                <h3 style="border-bottom: 2px solid #ea580c; padding-bottom: 5px; margin-bottom: 10px; color: #1e1f22; font-size: 16px;">Detalles del Cliente</h3>
                <p><strong>Nombre:</strong> <span style="text-transform: capitalize;">{{ user.name }}</span></p>
                <p><strong>Correo:</strong> {{ user.email }}</p>
              </div>

              <div class="table-wrapper">
                <table class="pro-table">
                  <thead>
                    <tr>
                      <th>Cant.</th>
                      <th>Artículo</th>
                      <th>Detalles</th>
                      <th>Precio Unit.</th>
                      <th>Importe</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, idx) in selectedOrder.items" :key="idx">
                      <td>{{ item.quantity }}</td>
                      <td><strong>{{ item.title }}</strong></td>
                      <td>
                        <span style="text-transform: capitalize; color: #555;">{{ item.format }}</span><br>
                        <small style="color: #777;">{{ item.edition }}</small>
                      </td>
                      <td>${{ Number(item.price).toFixed(2) }}</td>
                      <td>${{ (item.price * item.quantity).toFixed(2) }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="receipt-summary">
                <div class="thanks-note">
                  <p style="font-size: 16px; color: #ea580c;"><strong>¡Gracias por tu compra!</strong></p>
                  <p style="font-size: 13px; color: #666; margin-top: 8px; line-height: 1.5;">
                    Si adquiriste un juego digital, la clave de activación ya fue enviada a tu correo electrónico. Si adquiriste un artículo físico, te notificaremos en cuanto el vendedor realice el envío.
                  </p>
                  <p style="font-size: 13px; color: #666; margin-top: 8px;">
                    ¿Tienes dudas o problemas con tu orden? Contáctanos en <strong>soporte@echamelosjuegos.com</strong>
                  </p>
                </div>
                
                <div class="totals-box">
                  <div class="tot-row">
                    <span>Subtotal:</span> 
                    <span>${{ getOrderSubtotal(selectedOrder) }}</span>
                  </div>
                  <div class="tot-row" v-if="selectedOrder.shippingCost > 0">
                    <span>Costo de Envío:</span> 
                    <span>${{ selectedOrder.shippingCost }}</span>
                  </div>
                  <div class="tot-row grand-total">
                    <span>Total Pagado:</span> 
                    <span>${{ Number(selectedOrder.total).toFixed(2) }}</span>
                  </div>
                </div>
              </div>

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
import { currentUser } from '../store/auth.js';

const router = useRouter();
const activeTab = ref('perfil');
const saveStatus = ref(null);

const user = ref({
  name: currentUser.value?.name || '',
  email: currentUser.value?.email || '',
  phone: currentUser.value?.phone || '',
  password: ''
});

const saveForm = (formName) => {
  saveStatus.value = formName;
  setTimeout(() => { saveStatus.value = null; }, 2000);
};

const saveProfile = () => {
  if (currentUser.value) {
    currentUser.value.name = user.value.name;
    currentUser.value.phone = user.value.phone;
    
    if (user.value.password) {
      currentUser.value.password = user.value.password;
    }
    
    localStorage.setItem('echamelosjuegos_auth_user', JSON.stringify(currentUser.value));
    
    saveForm('perfil');
    user.value.password = '';
  }
};

const sellerForm = ref({
  storeName: '',
  description: '',
  website: ''
});

const submitSellerRequest = () => {
  if (currentUser.value) {
    currentUser.value.solicitudVendedor = 'pendiente';
    localStorage.setItem('echamelosjuegos_auth_user', JSON.stringify(currentUser.value));
    alert("¡Solicitud enviada! Un administrador la revisará pronto.");
  }
};

const savedPayments = ref(JSON.parse(localStorage.getItem('echamelosjuegos_payments')) || [
  { id: 1, last4: '4242', exp: '12/28', brand: 'VISA', name: 'Brian Ortiz', number: '**** **** **** 4242', cvc: '123' }
]);

const paymentForm = ref({ id: null, name: '', number: '', exp: '', cvc: '' });

const updatePaymentsStorage = () => {
  localStorage.setItem('echamelosjuegos_payments', JSON.stringify(savedPayments.value));
};

const deletePayment = (id) => {
  if(confirm("¿Seguro que deseas eliminar este método de pago?")) {
    savedPayments.value = savedPayments.value.filter(p => p.id !== id);
    updatePaymentsStorage();
  }
};

const editPayment = (payment) => {
  paymentForm.value = { ...payment };
};

const cancelEditPayment = () => {
  paymentForm.value = { id: null, name: '', number: '', exp: '', cvc: '' };
};

const submitPaymentForm = () => {
  if (paymentForm.value.id) {
    const index = savedPayments.value.findIndex(p => p.id === paymentForm.value.id);
    savedPayments.value[index] = { 
      ...paymentForm.value, 
      last4: paymentForm.value.number.slice(-4),
      brand: paymentForm.value.number.startsWith('4') ? 'VISA' : 'MasterCard' 
    };
  } else {
    savedPayments.value.push({
      id: Date.now(),
      ...paymentForm.value,
      last4: paymentForm.value.number.slice(-4),
      brand: paymentForm.value.number.startsWith('4') ? 'VISA' : 'MasterCard'
    });
  }
  updatePaymentsStorage();
  saveForm('pagos');
  cancelEditPayment();
};

const savedAddresses = ref(JSON.parse(localStorage.getItem('echamelosjuegos_addresses')) || [
  { id: 1, title: 'Casa', street: 'Av. Siempre Viva 742', city: 'Springfield', zip: '12345', details: '' }
]);

const addressForm = ref({ id: null, title: '', street: '', city: '', zip: '', details: '' });

const updateAddressesStorage = () => {
  localStorage.setItem('echamelosjuegos_addresses', JSON.stringify(savedAddresses.value));
};

const deleteAddress = (id) => {
  if(confirm("¿Seguro que deseas eliminar esta dirección?")) {
    savedAddresses.value = savedAddresses.value.filter(a => a.id !== id);
    updateAddressesStorage();
  }
};

const editAddress = (address) => {
  addressForm.value = { ...address };
};

const cancelEditAddress = () => {
  addressForm.value = { id: null, title: '', street: '', city: '', zip: '', details: '' };
};

const submitAddressForm = () => {
  if (addressForm.value.id) {
    const index = savedAddresses.value.findIndex(a => a.id === addressForm.value.id);
    savedAddresses.value[index] = { ...addressForm.value };
  } else {
    savedAddresses.value.push({ id: Date.now(), ...addressForm.value });
  }
  updateAddressesStorage();
  saveForm('direcciones');
  cancelEditAddress();
};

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

const getOrderSubtotal = (order) => {
  if (order.subtotal) return Number(order.subtotal).toFixed(2);
  const calc = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return calc.toFixed(2);
};

const printReceipt = () => {
  window.print();
};
</script>

<style scoped>
.page-main { max-width: 1200px; margin: 40px auto; padding: 0 20px; min-height: 60vh; }
.account-layout { display: grid; grid-template-columns: 250px 1fr; gap: 30px; }

.account-sidebar { 
  background-color: #313338; 
  border-radius: 12px; 
  padding: 20px 0; 
  height: fit-content; 
  border: 1px solid #41434a;
}
.account-tab-btn { 
  display: block; width: 100%; text-align: left; background: transparent; border: none; 
  color: #b5bac1; padding: 15px 25px; font-size: 15px; font-weight: 500; 
  cursor: pointer; transition: 0.2s; border-left: 4px solid transparent; 
}
.account-tab-btn:hover { background-color: #1e1f22; color: #ffffff; }
.account-tab-btn.active { 
  background-color: #1e1f22; color: #ffffff; 
  border-left: 4px solid #ea580c; font-weight: bold; 
}

.divider { height: 1px; background-color: #41434a; margin: 15px 0; }
.text-orange { color: #ea580c !important; font-weight: bold; }

.account-content-area { 
  background-color: #313338; 
  border-radius: 12px; 
  padding: 40px; 
  border: 1px solid #41434a;
}
.tab-content { animation: fadeIn 0.3s ease-in-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

.section-header { border-bottom: 2px solid #41434a; padding-bottom: 10px; margin-bottom: 20px; }
.section-header h2 { color: white; margin: 0; font-size: 22px; }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; max-width: 700px; }
.form-group { display: flex; flex-direction: column; }
.span-2 { grid-column: span 2; }
.form-label { color: #b5bac1; margin-bottom: 8px; font-size: 14px; font-weight: 500;}
.form-subtitle { color: #ffffff; font-size: 16px; margin-bottom: 15px; }

.form-input { 
  padding: 12px; border-radius: 8px; border: 1px solid #41434a; 
  background-color: #1e1f22; color: white; outline: none; transition: 0.2s;
}
.form-input:focus { border-color: #ea580c; box-shadow: 0 0 0 2px rgba(194, 65, 12, 0.2); }
.form-input:disabled { cursor: not-allowed; opacity: 0.6; }

.form-submit { 
  max-width: 250px; padding: 12px; border-radius: 8px; 
  font-size: 15px; border: none; cursor: pointer; transition: 0.3s; 
}

.saved-data-card { 
  background-color: #1e1f22; padding: 20px; border-radius: 10px; 
  margin-bottom: 20px; border-left: 4px solid #41434a; 
  display: flex; justify-content: space-between; align-items: center; 
}
.saved-data-card h3 { color: white; margin-bottom: 5px; font-size: 16px; }
.saved-data-card p { color: #b5bac1; font-size: 14px; margin: 0; }
.card-actions { display: flex; gap: 10px; }

.btn-orange { 
  background: linear-gradient(90deg, #c2410c, #9a3412); 
  color: #f8fafc; font-weight: bold; border: none;
}
.btn-orange:hover { background: linear-gradient(90deg, #ea580c, #c2410c); }
.btn-success { background: linear-gradient(90deg, #16a34a, #15803d) !important; color: white !important; }

.btn-outline-secondary { 
  background: transparent; border: 1px solid #b5bac1; color: #b5bac1; 
  padding: 6px 12px; border-radius: 8px; cursor: pointer; transition: 0.2s; font-weight: bold;
}
.btn-outline-secondary:hover { background-color: #b5bac1; color: #1e1f22; }

.btn-outline-red { 
  background: transparent; border: 1px solid #ef4444; color: #ef4444; 
  padding: 6px 12px; border-radius: 8px; cursor: pointer; transition: 0.2s; font-weight: bold;
}
.btn-outline-red:hover { background-color: #ef4444; color: white; }

.empty-state { 
  background-color: #1e1f22; padding: 30px; border-radius: 10px; 
  text-align: center; color: #b5bac1; border: 1px dashed #41434a;
}

.order-card { background-color: #1e1f22; padding: 20px; border-radius: 12px; margin-bottom: 20px; border: 1px solid #41434a;}
.order-header { display: flex; justify-content: space-between; margin-bottom: 15px; border-bottom: 1px solid #313338; padding-bottom: 10px; }
.order-header h3 { color: white; margin: 0; font-size: 18px; }
.order-header span { color: #b5bac1; font-size: 14px; }

.order-item { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #313338; }
.order-item-img { width: 70px; height: 70px; border-radius: 8px; background-size: cover; background-position: center; border: 1px solid #41434a;}
.order-item h4 { color: white; margin: 0 0 5px 0; font-size: 15px; }
.order-item-meta { color: #ea580c; font-size: 13px; margin: 0; text-transform: capitalize; }

@media (max-width: 900px) {
  .account-layout { grid-template-columns: 1fr; }
  .form-grid { grid-template-columns: 1fr; }
  .span-2 { grid-column: span 1; }
  .saved-data-card { flex-direction: column; align-items: flex-start; gap: 15px; }
}

.receipt-pro-container {
  background-color: #ffffff; 
  color: #333333;
  padding: 40px;
  border-radius: 8px;
  margin-top: 10px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.3);
}

.receipt-header { 
  display: flex; justify-content: space-between; margin-bottom: 30px; 
  border-bottom: 2px solid #1e1f22; padding-bottom: 20px; 
}
.order-info p, .customer-info p { margin: 4px 0; font-size: 14px; color: #444; }
.customer-info { margin-bottom: 30px; }
.table-wrapper { overflow-x: auto; margin-bottom: 30px; }

.pro-table { width: 100%; border-collapse: collapse; text-align: left; }
.pro-table th { 
  background-color: #f4f4f4; color: #1e1f22; 
  padding: 12px; border-bottom: 2px solid #1e1f22; font-size: 14px; 
}
.pro-table td { padding: 12px; border-bottom: 1px solid #ddd; font-size: 14px; color: #333; }

.receipt-summary { display: flex; justify-content: space-between; gap: 40px; margin-bottom: 10px; }
.thanks-note { flex: 1.5; background-color: #f9f9f9; padding: 20px; border-radius: 8px; border: 1px solid #eee; }
.thanks-note p { margin: 0; }
.totals-box { flex: 1; min-width: 250px; }
.tot-row { display: flex; justify-content: space-between; padding: 8px 0; color: #555; font-size: 15px; }
.tot-row.grand-total { 
  border-top: 2px solid #1e1f22; margin-top: 5px; padding-top: 15px; 
  font-size: 20px; font-weight: 900; color: #1e1f22; 
}

@media print {
  body * { visibility: hidden; }
  .no-print { display: none !important; }
  #printable-area, #printable-area * { visibility: visible !important; color: black !important; }
  #printable-area { position: absolute; left: 0; top: 0; width: 100%; padding: 0; margin: 0; background-color: white !important; }
  .receipt-pro-container { box-shadow: none; padding: 20px; }
  .pro-table th { background-color: #eee !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; border-bottom: 2px solid black; }
  .pro-table td { border-bottom: 1px solid #ccc; }
  .tot-row.grand-total { border-top: 2px solid black; }
  .thanks-note { border: 1px solid #ccc !important; }
}
</style>