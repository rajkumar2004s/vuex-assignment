import { createStore } from 'vuex'
import axios from 'axios'

export default createStore({
  state: {
    products: [],
    loading: false,
    error: null,
    cart: [],
  },
  getters: {
    allProducts: (state) => state.products,
    cartItems: (state) => state.cart,
  },

  mutations: {
    SET_PRODUCTS(state, products) {
      state.products = products
    },
    SET_LOADING(state, status) {
      state.loading = status
    },
    SET_ERROR(state, error) {
      state.error = error
    },
    ADDTOCART(state, { img, title, price }) {
      const exists = state.cart.some((item) => item.title === title)
      if (!exists) {
        state.cart.push({ img, title, price })
      }
    },
  },

  actions: {
    async fetchData({ commit }) {
      commit('SET_LOADING', true)
      try {
        const res = await axios.get('https://fakestoreapi.com/products')
        commit('SET_PRODUCTS', res.data)
      } catch (error) {
        commit('SET_ERROR', error.message || 'Error fetching products')
      } finally {
        commit('SET_LOADING', false)
      }
    },
  },
})
