// /stores/demo.ts
// ✅ Définition d’un store simple avec Pinia
// (pas besoin d’importer defineStore avec Nuxt)
// import {defineStore} from "pinia";
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)


export const useDemoStore = defineStore("demo", () => {
  // État
  const count = ref(0);
  const message = ref("Bienvenue dans Pinia 👋");

  // Getter (calculé)
  const double = computed(() => count.value * 2);

  // Actions
  function increment() {
    count.value++;
  }

  function reset() {
    count.value = 0;
  }

  // On expose les données et méthodes
  return { count, message, double, increment, reset };
},
{
    // ⚡ Activation de la persistance
    persist: true,
  });