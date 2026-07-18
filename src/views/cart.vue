<template>
  <main class="page-main">
    <div class="checkout-header">
      <button @click="router.push('/')" class="btn-back-clean">← Volver a la Tienda</button>
      <h2>Revisar y Pagar</h2>
    </div>

    <div class="cart-container">
      <div class="cart-items">
        <h3 class="section-subtitle">Tus Artículos</h3>
        
        <div v-if="cart.length === 0" class="empty-cart">
          <p>Tu carrito está vacío.</p>
          <button @click="router.push('/')" class="btn-orange" style="margin-top: 15px;">Explorar Juegos</button>
        </div>

        <div v-else class="cart-item" v-for="(item, index) in cart" :key="index">
          <div class="cart-item-img" :style="{ backgroundImage: `url(${item.image})` }"></div>
          <div class="cart-item-details">
            <h3>{{ item.title }}</h3>
            <p class="cart-item-format">
              <span :class="item.format === 'digital' ? 'text-blue' : 'text-purple'">
                {{ item.format === 'digital' ? 'Clave Digital' : 'Copia Física' }}
              </span> - {{ item.edition }}
            </p>
            <button class="remove-item-btn" @click="removeFromCart(index)">Eliminar</button>
          </div>
          <div class="cart-item-price-qty">
            <p class="price">${{ Number(item.price || 0).toFixed(2) }}</p>
            <div class="qty-selector">
              <button @click="changeQty(index, -1)">-</button>
              <span>{{ item.quantity }}</span>
              <button @click="changeQty(index, 1)">+</button>
            </div>
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <div v-if="hasPhysicalItems" style="margin-bottom: 30px;">
          <h3 class="section-subtitle border-bottom">Dirección de Envío</h3>
          
          <div v-if="savedAddresses.length > 0">
            <label v-for="addr in savedAddresses" :key="addr.id" class="selection-card">
              <input type="radio" v-model="selectedAddress" :value="addr.id">
              <div class="card-text-block">
                <span class="method-name">{{ addr.alias }}</span>
                <p class="method-desc">{{ addr.details }}</p>
              </div>
            </label>
          </div>
          <div v-else class="empty-address">
            <p>No tienes direcciones guardadas.</p>
            <button @click="router.push('/account')" class="btn-outline-blue" style="margin-top: 10px; width: 100%;">Agregar en Mi Cuenta</button>
          </div>
        </div>

        <h3 class="section-subtitle border-bottom">Método de Pago</h3>
        
        <form id="payment-form">
          <label class="selection-card">
            <input type="radio" v-model="selectedPayment" value="tarjeta">
            <span class="method-name">Tarjeta de Crédito / Débito</span>
          </label>
          
          <div v-if="selectedPayment === 'tarjeta'" class="card-details">
            <input type="text" placeholder="Número de Tarjeta" class="input-clean">
            <div class="input-row">
              <input type="text" placeholder="MM/AA" class="input-clean">
              <input type="text" placeholder="CVC" class="input-clean">
            </div>
          </div>

          <label class="selection-card">
            <input type="radio" v-model="selectedPayment" value="paypal">
            <span class="method-name">PayPal</span>
          </label>

          <label class="selection-card">
            <input type="radio" v-model="selectedPayment" value="mercadopago">
            <span class="method-name">Mercado Pago</span>
          </label>
        </form>

        <h3 class="section-subtitle border-bottom" style="margin-top: 30px;">Resumen Final</h3>
        
        <div class="summary-row">
          <span>Subtotal ({{ cartCount }} artículos)</span>
          <span>${{ Number(cartSubtotal).toFixed(2) }}</span>
        </div>
        <div class="summary-row" v-if="hasPhysicalItems">
          <span>Costo de Envío</span>
          <span>${{ shippingCost.toFixed(2) }}</span>
        </div>
        <div class="summary-row">
          <span>Impuestos & Tarifas</span>
          <span>${{ taxes.toFixed(2) }}</span>
        </div>
        
        <div class="summary-total">
          <span>Total</span>
          <span>${{ Number(finalTotal).toFixed(2) }}</span>
        </div>

        <button @click="processCheckout" class="checkout-btn" :disabled="cart.length === 0">
          Confirmar y Pagar
        </button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { cart, cartCount, cartSubtotal, removeFromCart, changeQty, clearCart } from '../store/cart.js';
import { isLoggedIn } from '../store/auth.js';

const router = useRouter();
const selectedPayment = ref('tarjeta');
const taxes = 5.00;

const hasPhysicalItems = computed(() => {
  return cart.value.some(item => item.format === 'fisico');
});

const shippingCost = computed(() => {
  return hasPhysicalItems.value ? 10.00 : 0.00;
});

const savedAddresses = ref([
  { id: 1, alias: 'Casa', details: 'Av. Siempre Viva 742, Springfield, C.P. 12345' }
]);
const selectedAddress = ref(savedAddresses.value.length > 0 ? savedAddresses.value[0].id : null);

const finalTotal = computed(() => {
  return cart.value.length === 0 ? 0 : cartSubtotal.value + taxes + shippingCost.value;
});

const processCheckout = () => {
  if (cart.value.length === 0) return;

  if (!isLoggedIn.value) {
    alert("Debes iniciar sesión o registrarte para completar tu compra.");
    return; 
  }

  if (hasPhysicalItems.value && !selectedAddress.value) {
    alert("Por favor, selecciona o agrega una dirección de envío para tus artículos físicos.");
    return;
  }

  const orderId = 'EJ-' + Math.random().toString(36).substring(2, 10).toUpperCase();
  const purchasedItems = JSON.parse(JSON.stringify(cart.value));

  const newOrder = {
    id: orderId,
    items: purchasedItems,
    payment: selectedPayment.value,
    addressId: hasPhysicalItems.value ? selectedAddress.value : null,
    shippingCost: shippingCost.value,
    date: new Date().toLocaleDateString(),
    total: finalTotal.value.toFixed(2),
    subtotal: cartSubtotal.value.toFixed(2),
    taxes: taxes.toFixed(2)
  };

  const history = JSON.parse(localStorage.getItem('echamelosjuegos_history')) || [];
  history.push(newOrder);
  localStorage.setItem('echamelosjuegos_history', JSON.stringify(history));
  localStorage.setItem('lastOrder', JSON.stringify(newOrder));

  const gamesList = JSON.parse(localStorage.getItem('echamelosjuegos_games')) || [];
  let inventoryChanged = false;
  const notifications = JSON.parse(localStorage.getItem('echamelosjuegos_notifications')) || [];

  purchasedItems.forEach(cartItem => {
    const gameIndex = gamesList.findIndex(g => String(g.id) === String(cartItem.id));
    
    if (gameIndex !== -1) {
      gamesList[gameIndex].sales = (gamesList[gameIndex].sales || 0) + cartItem.quantity;
      if (gamesList[gameIndex].format === 'fisico') {
        gamesList[gameIndex].stock = Math.max(0, (gamesList[gameIndex].stock || 0) - cartItem.quantity);
      }
      inventoryChanged = true;

      notifications.push({
        id: Date.now() + Math.random(),
        gameId: cartItem.id,
        title: '¡Nueva Venta Realizada!',
        message: `Has vendido ${cartItem.quantity}x unidad(es) de "${cartItem.title}". Ingresos: $${(cartItem.price * cartItem.quantity).toFixed(2)}`,
        emoji: '💰'
      });
    }
  });

  if (inventoryChanged) {
    localStorage.setItem('echamelosjuegos_games', JSON.stringify(gamesList));
    localStorage.setItem('echamelosjuegos_notifications', JSON.stringify(notifications));
  }

  clearCart();
  router.push('/receipt');
};
</script>

<style scoped>
.page-main { max-width: 1100px; margin: 40px auto; padding: 0 20px; }
.checkout-header { margin-bottom: 30px; border-bottom: 2px solid #164e4e; padding-bottom: 10px; }
.btn-back-clean { background: transparent; border: none; color: #a4e5e5; cursor: pointer; font-size: 14px; margin-bottom: 10px; padding: 0; }
.btn-back-clean:hover { text-decoration: underline; }
.checkout-header h2 { font-size: 24px; color: white; margin: 0; }

.cart-container { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; }
@media (max-width: 800px) { .cart-container { grid-template-columns: 1fr; } }

.section-subtitle { margin-bottom: 15px; font-size: 16px; color: #cbdada; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;}
.border-bottom { border-bottom: 1px solid #216b6b; padding-bottom: 10px; margin-bottom: 15px;}

.cart-items { display: flex; flex-direction: column; gap: 15px; }
.empty-cart { background-color: #0a3d3d; padding: 40px; text-align: center; border-radius: 12px; color: #cbdada; }
.cart-item { display: flex; background-color: #0a3d3d; padding: 15px; border-radius: 12px; align-items: center; gap: 15px; }
.cart-item-img { width: 80px; height: 80px; background-size: cover; background-position: center; border-radius: 8px; }
.cart-item-details { flex-grow: 1; }
.cart-item-details h3 { font-size: 16px; margin-bottom: 5px; color: white; }
.cart-item-format { font-size: 12px; color: #cbdada; margin-bottom: 8px; }
.text-blue { color: #3498db; font-weight: bold;}
.text-purple { color: #9b59b6; font-weight: bold;}
.remove-item-btn { background: transparent; border: none; color: #ff6b6b; font-size: 12px; cursor: pointer; text-decoration: underline; padding: 0; }
.cart-item-price-qty { text-align: right; }
.price { font-weight: bold; font-size: 16px; margin-bottom: 10px; color: white; }

.qty-selector { display: flex; align-items: center; background-color: #164e4e; border-radius: 20px; overflow: hidden; }
.qty-selector button { background: transparent; border: none; color: white; padding: 5px 12px; cursor: pointer; }
.qty-selector button:hover { background-color: #216b6b; }
.qty-selector span { font-size: 14px; padding: 0 10px; color: white; }

.cart-summary { background-color: #0a3d3d; padding: 30px; border-radius: 15px; height: fit-content; }

.selection-card { display: flex; align-items: center; background-color: #135656; padding: 12px 15px; border-radius: 8px; margin-bottom: 10px; cursor: pointer; border: 2px solid transparent; transition: 0.2s; }
.selection-card:has(input[type="radio"]:checked) { border-color: #a4e5e5; background-color: #164e4e;}
.selection-card input { margin-right: 15px; accent-color: #a4e5e5; transform: scale(1.2); }
.card-text-block { display: flex; flex-direction: column; }
.method-name { color: white; font-size: 14px; font-weight: bold;}
.method-desc { color: #cbdada; font-size: 12px; margin: 4px 0 0 0; }

.empty-address { padding: 15px; border: 1px dashed #ff6b6b; border-radius: 8px; text-align: center; color: #ff6b6b;}
.btn-outline-blue { background: transparent; border: 1px solid #a4e5e5; color: #a4e5e5; padding: 6px 12px; border-radius: 8px; cursor: pointer; transition: 0.2s; }
.btn-outline-blue:hover { background-color: #a4e5e5; color: #164e4e; }

.card-details { margin-bottom: 20px; background-color: #164e4e; padding: 15px; border-radius: 10px; }
.input-clean { width: 100%; padding: 10px; border-radius: 5px; border: 1px solid #216b6b; background: #0a3d3d; color: white; outline: none; margin-bottom: 10px; }
.input-row { display: flex; gap: 10px; }

.summary-row { display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 14px; color: #cbdada; }
.summary-total { display: flex; justify-content: space-between; margin-top: 20px; padding-top: 15px; border-top: 1px solid #216b6b; font-size: 20px; font-weight: bold; color: #a4e5e5; margin-bottom: 25px; }

.checkout-btn { width: 100%; padding: 12px; border-radius: 25px; border: none; background-color: #a4e5e5; color: #164e4e; font-weight: bold; font-size: 16px; cursor: pointer; transition: 0.2s; }
.checkout-btn:hover:not(:disabled) { background-color: #8fb8b8; }
.checkout-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-orange { background-color: #ff5e00; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: bold; }
</style>