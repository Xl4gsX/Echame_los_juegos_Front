import { ref, computed } from 'vue';

let rawCart = [];
try {
  rawCart = JSON.parse(localStorage.getItem('echamelosjuegos_cart')) || [];
  if (!Array.isArray(rawCart)) rawCart = [];
} catch (error) {
  rawCart = [];
}

const validCart = rawCart.filter(item => item && item.price !== undefined && item.title !== undefined);

export const cart = ref(validCart);

const saveToLocalStorage = () => {
  localStorage.setItem('echamelosjuegos_cart', JSON.stringify(cart.value));
};

export const addToCart = (game, format = 'digital', edition = 'Standard Edition') => {
  const existingItem = cart.value.find(
    item => item.id === game.id && item.format === format && item.edition === edition
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    const basePrice = game.prices ? (game.prices[edition] || game.prices["Standard Edition"]) : game.price;

    cart.value.push({
      id: game.id,
      title: game.title,
      image: game.gallery && game.gallery.length > 0 ? game.gallery[0] : game.image,
      format,
      edition,
      price: basePrice || 0,
      quantity: 1
    });
  }
  saveToLocalStorage();
};

export const removeFromCart = (index) => {
  cart.value.splice(index, 1);
  saveToLocalStorage();
};

export const changeQty = (index, delta) => {
  cart.value[index].quantity += delta;
  if (cart.value[index].quantity <= 0) {
    removeFromCart(index);
  } else {
    saveToLocalStorage();
  }
};

export const clearCart = () => {
  cart.value = [];
  saveToLocalStorage();
};

export const cartCount = computed(() => {
  return cart.value.reduce((total, item) => total + (item.quantity || 0), 0);
});

export const cartSubtotal = computed(() => {
  return cart.value.reduce((total, item) => total + ((item.price || 0) * (item.quantity || 0)), 0);
});