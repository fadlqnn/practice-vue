<template>
  <div class="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-12 font-sans">
    <div class="max-w-xl mx-auto">
      <!-- Tombol Kembali -->
      <button @click="$router.back()" class="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition mb-8 group">
        <svg class="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Kembali ke Daftar
      </button>

      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <!-- Header -->
        <div class="bg-gradient-to-r from-emerald-500 to-teal-600 px-8 py-8">
          <h1 class="text-2xl font-extrabold text-white">Buat Pengguna Baru</h1>
          <p class="text-emerald-100 text-sm mt-1">Isi data pengguna yang ingin ditambahkan</p>
        </div>

        <!-- Notifikasi Sukses -->
        <div v-if="successData" class="mx-8 mt-6 p-5 bg-emerald-50 border border-emerald-200 rounded-2xl">
          <p class="text-emerald-700 font-semibold text-sm mb-2">✅ Pengguna berhasil dibuat!</p>
          <p class="text-xs text-gray-500">Nama: <span class="font-medium text-gray-700">{{ successData.name }}</span></p>
          <p class="text-xs text-gray-500">Job: <span class="font-medium text-gray-700">{{ successData.job }}</span></p>
          <p class="text-xs text-gray-500">ID Baru: <span class="font-medium text-gray-700">{{ successData.id }}</span></p>
          <p class="text-xs text-gray-500">Dibuat: <span class="font-medium text-gray-700">{{ successData.createdAt }}</span></p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="px-8 py-8 space-y-5">
          <!-- Nama -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Masukkan nama lengkap"
              class="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition text-gray-800 bg-gray-50"
              required
            >
          </div>

          <!-- Pekerjaan -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Pekerjaan</label>
            <input
              v-model="form.job"
              type="text"
              placeholder="Masukkan pekerjaan (misal: Developer)"
              class="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition text-gray-800 bg-gray-50"
              required
            >
          </div>

          <!-- Error Message -->
          <div v-if="errorMessage" class="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm">
            {{ errorMessage }}
          </div>

          <!-- Tombol Aksi -->
          <div class="flex gap-3 pt-2">
            <button
              type="submit"
              :disabled="submitting"
              class="flex-1 py-3 bg-emerald-600 text-white rounded-2xl font-semibold hover:bg-emerald-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="submitting">Membuat...</span>
              <span v-else>Buat Pengguna</span>
            </button>
            <button type="button" @click="resetForm" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-2xl font-semibold hover:bg-gray-200 transition-colors duration-300">
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const form = ref({ name: '', job: '' });
const submitting = ref(false);
const successData = ref(null);
const errorMessage = ref('');

// Kirim data user baru ke API
const handleSubmit = async () => {
  submitting.value = true;
  successData.value = null;
  errorMessage.value = '';

  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

    const response = await axios.post(`${apiUrl}/users`, form.value, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-API-Key': apiKey || ''
      }
    });

    console.log('User dibuat:', response.data);
    successData.value = response.data;
    resetForm();
  } catch (err) {
    console.error('Gagal membuat user:', err);
    errorMessage.value = 'Gagal membuat pengguna. Silakan coba lagi.';
  } finally {
    submitting.value = false;
  }
};

const resetForm = () => {
  form.value = { name: '', job: '' };
};
</script>
