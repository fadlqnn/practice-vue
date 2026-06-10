<template>
  <div class="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-12 font-sans">
    <!-- Loading -->
    <div v-if="loading" class="flex flex-col justify-center items-center py-32 space-y-4">
      <div class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
      <p class="text-indigo-600 font-medium animate-pulse">Memuat data...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="max-w-lg mx-auto text-center py-32">
      <p class="text-red-500 text-xl font-semibold">{{ error }}</p>
      <button @click="$router.back()" class="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">Kembali</button>
    </div>

    <!-- Detail -->
    <div v-else class="max-w-2xl mx-auto">
      <!-- Tombol Kembali -->
      <button @click="$router.back()" class="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition mb-8 group">
        <svg class="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Kembali ke Daftar
      </button>

      <!-- Card Detail -->
      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <!-- Header Card -->
        <div class="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-12 text-center">
          <img :src="user.avatar" :alt="user.first_name" class="w-28 h-28 rounded-full border-4 border-white shadow-lg mx-auto mb-4">
          <h1 class="text-2xl font-extrabold text-white">{{ user.first_name }} {{ user.last_name }}</h1>
          <p class="text-indigo-200 text-sm mt-1">#ID: {{ user.id }}</p>
        </div>

        <!-- Body Card -->
        <div class="px-8 py-8 space-y-5">
          <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div class="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"/></svg>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-medium">Email</p>
              <p class="text-gray-800 font-semibold">{{ user.email }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-medium">Nama Lengkap</p>
              <p class="text-gray-800 font-semibold">{{ user.first_name }} {{ user.last_name }}</p>
            </div>
          </div>
        </div>

        <!-- Footer Card -->
        <div class="px-8 pb-8 flex gap-3">
          <router-link :to="`/edit/${user.id}`" class="flex-1 text-center py-3 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 transition-colors duration-300">
            Edit Pengguna
          </router-link>
          <a :href="'mailto:' + user.email" class="flex-1 text-center py-3 bg-gray-100 text-gray-700 rounded-2xl font-semibold hover:bg-gray-200 transition-colors duration-300">
            Kirim Email
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const user = ref({});
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

    const response = await axios.get(`${apiUrl}/users/${route.params.id}`, {
      headers: {
        'Accept': 'application/json',
        'X-API-Key': apiKey || ''
      }
    });

    user.value = response.data.data;
  } catch (err) {
    error.value = 'Pengguna tidak ditemukan.';
    console.error(err);
  } finally {
    loading.value = false;
  }
});
</script>
