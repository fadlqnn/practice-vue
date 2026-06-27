<template>
  <aside class="bg-gray-900/40 backdrop-blur-lg text-gray-100 w-64 min-h-screen p-4 flex flex-col border-r border-white/10 shadow-xl">
    <nav class="flex-grow">
      <ul class="space-y-2">
        <li>
          <router-link to="/" class="block p-3 rounded-2xl hover:bg-white/10 transition-all border border-transparent hover:border-white/10" active-class="bg-indigo-600/50 border-indigo-400/50 shadow-lg shadow-indigo-500/20" exact>
            <span class="flex items-center gap-3 font-medium">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              Beranda
            </span>
          </router-link>
        </li>
        <li>
          <router-link to="/users" class="block p-3 rounded-2xl hover:bg-white/10 transition-all border border-transparent hover:border-white/10" active-class="bg-indigo-600/50 border-indigo-400/50 shadow-lg shadow-indigo-500/20">
            <span class="flex items-center gap-3 font-medium">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              Pengguna
            </span>
          </router-link>
        </li>
      </ul>
    </nav>
    <div class="mt-auto pt-4 border-t border-white/10 text-xs text-gray-400 font-medium">
      &copy; 2026 Informatika
    </div>
  </aside>
</template>

<script setup>
// Sidebar component
</script>
