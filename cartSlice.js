import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Array inicial vazio
  },
  reducers: {
    // 1. Pega o texto (action.payload) e adiciona ao array
    addItem: (state, action) => {
      // Usamos um objeto com um ID único (Date.now) para facilitar a remoção depois
      state.items.push({ id: Date.now().toString(), name: action.payload });
    },
    // 2. Recebe o identificador e remove da lista usando .filter()
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    // 3. Redefine o array items de volta para []
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;