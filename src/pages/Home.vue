<template>
  <div>
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
        Beranda
      </h1>
      <p class="text-gray-500 mb-10">Selamat datang di panel administrasi.</p>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
          <div class="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </div>
          <div>
            <p class="text-sm text-gray-500 font-medium">Total Pengguna</p>
            <p class="text-2xl font-extrabold text-gray-800">—</p>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
          <div class="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <div>
            <p class="text-sm text-gray-500 font-medium">Aktif</p>
            <p class="text-2xl font-extrabold text-gray-800">—</p>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5 hover:shadow-md transition-shadow duration-300">
          <div class="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
            <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <div>
            <p class="text-sm text-gray-500 font-medium">Baru Bulan Ini</p>
            <p class="text-2xl font-extrabold text-gray-800">—</p>
          </div>
        </div>
      </div>

      <!-- Token Reveal -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div class="flex items-center justify-between mb-5">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
              <svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
              </svg>
            </div>
            <h2 class="text-lg font-bold text-gray-800">Token &amp; Kredensial</h2>
          </div>
          <!-- Global show/hide toggle -->
          <button
            id="btn-toggle-all"
            @click="handleToggleAll"
            class="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200"
            :class="allVisible ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            <svg v-if="allVisible" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
            </svg>
            <svg v-else class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
            {{ allVisible ? 'Sembunyikan Semua' : 'Tampilkan Semua' }}
          </button>
        </div>

        <div class="space-y-3">
          <!-- API Key -->
          <div class="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <div class="flex-shrink-0 w-24 text-xs font-semibold text-gray-500 uppercase tracking-wide">API Key</div>
            <div class="flex-1 font-mono text-sm text-gray-800 truncate">
              <span v-if="showApiKey">{{ apiKey }}</span>
              <span v-else class="tracking-widest text-gray-400 select-none">{{ maskedApiKey }}</span>
            </div>
            <button
              id="btn-toggle-apikey"
              @click="handleToggleRow('apiKey')"
              class="flex-shrink-0 p-1.5 rounded-lg hover:bg-white text-gray-400 hover:text-indigo-600 transition-colors duration-200"
              :title="showApiKey ? 'Sembunyikan' : 'Tampilkan'"
            >
              <svg v-if="showApiKey" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </button>
            <button
              id="btn-copy-apikey"
              @click="copyToClipboard(apiKey, 'apiKey')"
              :disabled="!showApiKey"
              class="flex-shrink-0 p-1.5 rounded-lg transition-colors duration-200"
              :class="showApiKey ? 'hover:bg-white text-gray-400 hover:text-emerald-600 cursor-pointer' : 'text-gray-200 cursor-not-allowed'"
              :title="showApiKey ? 'Salin' : 'Tampilkan token terlebih dahulu'"
            >
              <svg v-if="copied.apiKey" class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
            </button>
          </div>

          <!-- API URL -->
          <div class="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <div class="flex-shrink-0 w-24 text-xs font-semibold text-gray-500 uppercase tracking-wide">API URL</div>
            <div class="flex-1 font-mono text-sm text-gray-800 truncate">
              <span v-if="showApiUrl">{{ apiUrl }}</span>
              <span v-else class="tracking-widest text-gray-400 select-none">{{ maskedUrl }}</span>
            </div>
            <button
              id="btn-toggle-apiurl"
              @click="handleToggleRow('apiUrl')"
              class="flex-shrink-0 p-1.5 rounded-lg hover:bg-white text-gray-400 hover:text-indigo-600 transition-colors duration-200"
              :title="showApiUrl ? 'Sembunyikan' : 'Tampilkan'"
            >
              <svg v-if="showApiUrl" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </button>
            <button
              id="btn-copy-apiurl"
              @click="copyToClipboard(apiUrl, 'apiUrl')"
              :disabled="!showApiUrl"
              class="flex-shrink-0 p-1.5 rounded-lg transition-colors duration-200"
              :class="showApiUrl ? 'hover:bg-white text-gray-400 hover:text-emerald-600 cursor-pointer' : 'text-gray-200 cursor-not-allowed'"
              :title="showApiUrl ? 'Salin' : 'Tampilkan token terlebih dahulu'"
            >
              <svg v-if="copied.apiUrl" class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

    <!-- ── Password Modal ── -->
    <Transition name="backdrop">
      <div
        v-if="modal.open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        @click.self="closeModal"
      >
        <Transition name="card">
          <div
            v-if="modal.open"
            :class="['bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 overflow-hidden', { 'animate-shake': modal.shaking }]"
          >
            <!-- Modal Header -->
            <div class="bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-5">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-bold text-base leading-tight">Verifikasi Diperlukan</h3>
                  <p class="text-indigo-200 text-xs mt-0.5">Masukkan kata sandi untuk melihat token</p>
                </div>
              </div>
            </div>

            <!-- Modal Body -->
            <div class="px-6 py-5">
              <label for="modal-password" class="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Kata Sandi
              </label>
              <div class="relative">
                <input
                  id="modal-password"
                  ref="passwordInput"
                  v-model="modal.password"
                  :type="modal.showPassword ? 'text' : 'password'"
                  @keyup.enter="submitPassword"
                  @input="modal.error = ''"
                  placeholder="Masukkan kata sandi..."
                  class="w-full pl-4 pr-10 py-2.5 rounded-xl border text-sm font-medium transition-colors duration-200 outline-none"
                  :class="modal.error
                    ? 'border-red-300 bg-red-50 text-red-800 placeholder-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100'
                    : 'border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100'"
                />
                <button
                  type="button"
                  @click="modal.showPassword = !modal.showPassword"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg v-if="modal.showPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                  </svg>
                  <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                </button>
              </div>

              <!-- Error message -->
              <Transition name="err">
                <p v-if="modal.error" class="mt-2 text-xs text-red-600 font-medium flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
                  </svg>
                  {{ modal.error }}
                </p>
              </Transition>
            </div>

            <!-- Modal Footer -->
            <div class="px-6 pb-5 flex gap-3">
              <button
                id="modal-btn-cancel"
                @click="closeModal"
                class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors duration-200"
              >
                Batal
              </button>
              <button
                id="modal-btn-confirm"
                @click="submitPassword"
                class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 active:scale-95 transition-all duration-200"
              >
                Konfirmasi
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue';

const apiKey = 'pub_28a91028c8411aa37711886405bc6d3d';
const apiUrl = 'https://reqres.in/api';
const TOKEN_PASSWORD = import.meta.env.VITE_TOKEN_PASSWORD || 'admin123';

// ── Visibility state ──────────────────────────────────────
const showApiKey = ref(false);
const showApiUrl = ref(false);
const allVisible  = ref(false);

watch(allVisible, (val) => {
  showApiKey.value = val;
  showApiUrl.value = val;
});
watch([showApiKey, showApiUrl], ([key, url]) => {
  if (key && url)   allVisible.value = true;
  else if (!key && !url) allVisible.value = false;
});

// ── Modal state ───────────────────────────────────────────
const passwordInput = ref(null);
const modal = ref({
  open:         false,
  password:     '',
  showPassword: false,
  error:        '',
  shaking:      false,
  target:       null, // 'apiKey' | 'apiUrl' | 'all'
});

function openModal(target) {
  modal.value = { open: true, password: '', showPassword: false, error: '', shaking: false, target };
  nextTick(() => passwordInput.value?.focus());
}

function closeModal() {
  modal.value.open = false;
  modal.value.password = '';
  modal.value.error = '';
}

function triggerShake() {
  modal.value.shaking = true;
  setTimeout(() => { modal.value.shaking = false; }, 500);
}

function submitPassword() {
  if (modal.value.password === TOKEN_PASSWORD) {
    // Correct — reveal based on target
    if (modal.value.target === 'all') {
      showApiKey.value = true;
      showApiUrl.value = true;
    } else if (modal.value.target === 'apiKey') {
      showApiKey.value = true;
    } else if (modal.value.target === 'apiUrl') {
      showApiUrl.value = true;
    }
    closeModal();
  } else {
    modal.value.error = 'Kata sandi salah. Coba lagi.';
    modal.value.password = '';
    triggerShake();
    nextTick(() => passwordInput.value?.focus());
  }
}

// ── Toggle handlers ───────────────────────────────────────
function handleToggleRow(target) {
  const isVisible = target === 'apiKey' ? showApiKey.value : showApiUrl.value;
  if (isVisible) {
    // Hide — no password needed
    if (target === 'apiKey') showApiKey.value = false;
    else showApiUrl.value = false;
  } else {
    openModal(target);
  }
}

function handleToggleAll() {
  if (allVisible.value) {
    // Hide all — no password needed
    showApiKey.value = false;
    showApiUrl.value = false;
  } else {
    openModal('all');
  }
}

// ── Masked helpers ────────────────────────────────────────
const maskedApiKey = computed(() => '•'.repeat(Math.min(apiKey.length, 32)));
const maskedUrl    = computed(() => '•'.repeat(Math.min(apiUrl.length, 32)));

// ── Copy to clipboard ─────────────────────────────────────
const copied = ref({ apiKey: false, apiUrl: false });

async function copyToClipboard(value, key) {
  try {
    await navigator.clipboard.writeText(value);
    copied.value[key] = true;
    setTimeout(() => { copied.value[key] = false; }, 1500);
  } catch { /* silent */ }
}
</script>

<style scoped>
/* Shake animation */
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  15%       { transform: translateX(-6px); }
  30%       { transform: translateX(6px); }
  45%       { transform: translateX(-4px); }
  60%       { transform: translateX(4px); }
  75%       { transform: translateX(-2px); }
  90%       { transform: translateX(2px); }
}
.animate-shake { animation: shake 0.45s ease-in-out; }

/* Backdrop fade */
.backdrop-enter-active, .backdrop-leave-active { transition: opacity 0.2s ease; }
.backdrop-enter-from, .backdrop-leave-to       { opacity: 0; }

/* Card scale-in */
.card-enter-active { transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease; }
.card-leave-active { transition: transform 0.15s ease, opacity 0.15s ease; }
.card-enter-from   { transform: scale(0.88); opacity: 0; }
.card-leave-to     { transform: scale(0.95); opacity: 0; }

/* Error slide-down */
.err-enter-active { transition: all 0.2s ease; }
.err-leave-active { transition: all 0.15s ease; }
.err-enter-from   { opacity: 0; transform: translateY(-4px); }
.err-leave-to     { opacity: 0; }
</style>