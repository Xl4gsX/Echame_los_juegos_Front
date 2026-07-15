<template>
  <main class="page-main">
    <div v-if="orderData" class="receipt-container" id="printable-receipt">
      
      <div class="receipt-header">
        <h1>¡Compra Confirmada!</h1>
        <p>Orden #{{ orderData.id }} | Fecha: {{ orderData.date }}</p>
      </div>

      <div class="inventory-table-container">
        <table class="inventory-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Título</th>
              <th>Formato</th>
              <th>Edición</th>
              <th>Precio</th>
              <th class="action-cell">Clave / Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in orderData.items" :key="index">
              <td>{{ index + 1 }}</td>
              <td><strong>{{ item.title }}</strong> (x{{ item.quantity }})</td>
              <td style="text-transform: capitalize;">{{ item.format === 'digital' ? 'Clave Digital' : 'Copia Física' }}</td>
              <td>{{ item.edition }}</td>
              <td>${{ (item.price * item.quantity).toFixed(2) }}</td>
              <td class="action-cell">
                <code v-if="item.format === 'digital'" class="text-orange">XXXX-XXXX-XXXX</code>
                <span v-else class="text-blue">Envío Pendiente</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="receipt-payment">
        <p class="payment-method">Método de Pago: <strong style="text-transform: capitalize;">{{ orderData.payment }}</strong></p>
        <p class="receipt-total">Total Pagado: ${{ orderData.total }}</p>
      </div>

      <div class="action-buttons">
        <button @click="router.push('/')" class="btn-back-clean">← Volver a la Tienda</button>
        <button @click="downloadPDF" class="btn-orange">Descargar Recibo (PDF)</button>
      </div>
    </div>

    <div v-else style="padding: 100px; text-align: center; color: white;">
      <h2>No hay ninguna orden reciente para mostrar.</h2>
      <button @click="router.push('/')" class="btn-orange" style="margin-top: 20px;">Volver a la Tienda</button>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const orderData = ref(null);

onMounted(() => {
  const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
  if (lastOrder) {
    orderData.value = lastOrder;
  }
});

const downloadPDF = () => {
  window.print();
};
</script>

<style scoped>
.page-main { max-width: 1000px; margin: 40px auto; padding: 0 20px; }
.receipt-container { background-color: #0a3d3d; padding: 40px; border-radius: 15px; }

.receipt-header { border-bottom: 2px solid #164e4e; margin-bottom: 20px; padding-bottom: 20px; }
.receipt-header h1 { color: #a4e5e5; margin-bottom: 10px; font-size: 28px; }
.receipt-header p { font-size: 15px; color: #cbdada; }

.inventory-table-container { background: transparent; padding: 0; margin-bottom: 30px; }
.inventory-table { width: 100%; border-collapse: collapse; text-align: left; color: #ffffff; }
.inventory-table th { color: #a4e5e5; padding: 12px 15px; border-bottom: 2px solid #164e4e; font-weight: 600; }
.inventory-table td { padding: 15px; border-bottom: 1px solid #164e4e; font-size: 14px; }
code { font-family: monospace; font-size: 14px; font-weight: bold; background: #000; padding: 4px 8px; border-radius: 4px; }

.text-orange { color: #ff5e00; }
.text-blue { color: #3498db; }

.receipt-payment { display: flex; justify-content: space-between; align-items: center; border-top: 2px solid #164e4e; padding-top: 20px; }
.payment-method { color: #cbdada; font-size: 16px; }
.receipt-total { font-size: 26px; font-weight: bold; color: #a4e5e5; }

.action-buttons { margin-top: 40px; display: flex; justify-content: space-between; align-items: center; }
.btn-back-clean { background: transparent; border: none; color: #a4e5e5; cursor: pointer; font-size: 15px; }
.btn-back-clean:hover { text-decoration: underline; }
.btn-orange { background-color: #ff5e00; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; cursor: pointer; }
.btn-orange:hover { background-color: #e65500; }

@media print {
  body * { visibility: hidden; }
  #printable-receipt, #printable-receipt * { visibility: visible !important; color: black !important; }
  #printable-receipt {
    position: absolute; left: 0; top: 0; width: 100% !important;
    background-color: white !important; padding: 20px !important;
  }
  .action-buttons, .action-cell { display: none !important; }
  .receipt-header { border-bottom: 2px solid black; }
  .inventory-table th { border-bottom: 2px solid black !important; }
  .inventory-table td { border-bottom: 1px solid #ccc !important; }
  .receipt-payment { border-top: 2px solid black; }
}
</style>