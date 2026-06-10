<template>
  <div class="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-12 font-sans">
    <div class="max-w-xl mx-auto">
      <!-- Tombol Kembali -->
      <button @click="$router.back()" class="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition mb-8 group">
        <svg class="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Kembali
      </button>

      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <!-- Header -->
        <div class="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-8">
          <h1 class="text-2xl font-extrabold text-white">Edit Pengguna</h1>
          <p class="text-indigo-200 text-sm mt-1">Perbarui data pengguna di bawah ini</p>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="flex justify-center items-center py-16">
          <div class="animate-spin rounded-full h-10 w-10 border-4 border-indigo-200 border-t-indigo-600"></div>
        </div>

        <!-- Form -->
        <form v-else @submit.prevent="handleSubmit" class="px-8 py-8 space-y-5">
          <!-- Notifikasi Sukses -->
          <div v-if="successMessage" class="p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl text-sm font-medium">
            {{ successMessage }}
          </div>

          <!-- Nama Depan -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama Depan</label>
            <input
              v-model="form.first_name"
              type="text"
              placeholder="Masukkan nama depan"
              class="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-800 bg-gray-50"
              required
            >
          </div>

          <!-- Nama Belakang -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Nama Belakang</label>
            <input
              v-model="form.last_name"
              type="text"
              placeholder="Masukkan nama belakang"
              class="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-800 bg-gray-50"
              required
            >
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="Masukkan email"
              class="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-800 bg-gray-50"
              required
            >
          </div>

          <!-- Tombol Aksi -->
          <div class="flex gap-3 pt-2">
            <button
              type="submit"
              :disabled="submitting"
              class="flex-1 py-3 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="submitting">Menyimpan...</span>
              <span v-else>Simpan Perubahan</span>
            </button>
            <button type="button" @click="$router.back()" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-2xl font-semibold hover:bg-gray-200 transition-colors duration-300">
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const router = useRouter();

const form = ref({ first_name: '', last_name: '', email: '' });
const loading = ref(true);
const submitting = ref(false);
const successMessage = ref('');

// Ambil data user saat ini untuk prefill form
onMounted(async () => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

    const response = await axios.get(`${apiUrl}/users/${route.params.id}`, {
      headers: { 'Accept': 'application/json', 'X-API-Key': apiKey || '' }
    });

    const user = response.data.data;
    form.value.first_name = user.first_name;
    form.value.last_name = user.last_name;
    form.value.email = user.email;
  } catch (err) {
    console.error('Gagal memuat data:', err);
  } finally {
    loading.value = false;
  }
});

// Kirim data yang sudah diedit ke API
const handleSubmit = async () => {
  submitting.value = true;
  successMessage.value = '';

  try {
    const apiUrl = import.meta.env.VITE_API_URL;
    const apiKey = import.meta.env.VITE_API_KEY;

    const response = await axios.put(`${apiUrl}/users/${route.params.id}`, form.value, {
      headers: { 'Accept': 'application/json', 'X-API-Key': apiKey || '' }
    });

    console.log('Update berhasil:', response.data);
    successMessage.value = 'Data berhasil diperbarui!';

    // Kembali ke halaman detail setelah 1.5 detik
    setTimeout(() => router.push(`/user/${route.params.id}`), 1500);
  } catch (err) {
    console.error('Gagal memperbarui data:', err);
  } finally {
    submitting.value = false;
  }
};
</script>
