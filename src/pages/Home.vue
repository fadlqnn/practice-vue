<template>
  <div class="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-12 font-sans w-full">
    <div class="w-full">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">
          Direktori Pengguna
        </h1>
        <router-link to="/create" class="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-2xl text-sm font-semibold hover:bg-indigo-700 transition-colors duration-300">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Buat Pengguna
        </router-link>
      </div>
      
      <!-- Animasi Loading -->
      <div v-if="loading" class="flex flex-col justify-center items-center py-20 space-y-4">
        <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
        <p class="text-indigo-600 font-medium animate-pulse">Memuat data...</p>
      </div>
      
      <!-- Grid Pengguna -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8">
        <div 
          v-for="user in users" 
          :key="user.id" 
          class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100 flex flex-col items-center p-8 text-center group"
        >
          <!-- Avatar dengan efek ring -->
          <div class="relative mb-5">
            <div class="absolute inset-0 bg-indigo-100 rounded-full scale-110 group-hover:scale-125 transition-transform duration-300"></div>
            <img 
              :src="user.avatar" 
              :alt="user.first_name" 
              class="relative w-28 h-28 rounded-full object-cover border-4 border-white shadow-sm"
            >
          </div>
          
          <h2 class="text-xl font-bold text-gray-800">
            {{ user.first_name }} {{ user.last_name }}
          </h2>
          <p class="text-sm text-gray-500 mt-1 font-medium">
            {{ user.email }}
          </p>
          
          <div class="mt-6 flex gap-2 w-full">
            <router-link :to="`/user/${user.id}`" class="flex-1 text-center py-2.5 bg-indigo-50 text-indigo-700 rounded-xl text-sm font-semibold hover:bg-indigo-600 hover:text-white transition-colors duration-300">
              Detail
            </router-link>
            <router-link :to="`/edit/${user.id}`" class="flex-1 text-center py-2.5 bg-gray-50 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-colors duration-300">
              Edit
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const users = ref([]);
const loading = ref(true);

// Mengambil data dari API menggunakan Axios
onMounted(async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

    const response = await axios.get(`${apiUrl}/users/`, {
      headers: {
        'Accept': 'application/json',
        'X-API-Key': apiKey || ''
      }
    });

    users.value = response.data.data;
    console.log(response);
  } catch (error) {
    console.error("Gagal mengambil data:", error);
  } finally {
    loading.value = false;
  }
});
</script>