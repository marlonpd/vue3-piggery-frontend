<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore } from '@/store/auth'

const authStore = useAuthStore()
const mobileMenuOpen = ref(false)
const isSidebarOpen = computed(() => mobileMenuOpen.value)

function logout() {
  authStore.logout()
  window.location.href = '/login'
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar" :class="{ open: isSidebarOpen }">
      <div class="brand">
        <h2>Piggery</h2>
        <p>Management Panel</p>
      </div>
      <button type="button" class="menu-toggle" @click="toggleMobileMenu">
        {{ isSidebarOpen ? 'Close Menu' : 'Open Menu' }}
      </button>
      <div class="nav-items" :class="{ open: isSidebarOpen }">
        <RouterLink class="nav-link" to="/dashboard" @click="closeMobileMenu">Dashboard</RouterLink>
        <RouterLink class="nav-link" to="/raises" @click="closeMobileMenu">Production Batches</RouterLink>
        <RouterLink class="nav-link" to="/livestocks" @click="closeMobileMenu">Livestocks</RouterLink>
        <RouterLink class="nav-link" to="/events" @click="closeMobileMenu">Events</RouterLink>
        <RouterLink class="nav-link" to="/notes" @click="closeMobileMenu">Notes</RouterLink>
        <RouterLink class="nav-link" to="/accounting" @click="closeMobileMenu">Accounting</RouterLink>
        <RouterLink class="nav-link" to="/sow-history" @click="closeMobileMenu">Sow History</RouterLink>
        <RouterLink class="nav-link" to="/feeding-guides" @click="closeMobileMenu">Feeding Guides</RouterLink>
        <RouterLink class="nav-link" to="/feed-inventory" @click="closeMobileMenu">Feed Inventory</RouterLink>
        <RouterLink class="nav-link" to="/reminders" @click="closeMobileMenu">Reminders</RouterLink>
        <button type="button" @click="logout">Logout</button>
      </div>
    </aside>
    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
}
.sidebar {
  background: linear-gradient(185deg, #e0f2fe 0%, #fef9c3 100%);
  border-right: 1px solid #bae6fd;
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.menu-toggle {
  display: none;
}
.nav-items {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.content {
  padding: 1.2rem;
}
.brand h2 {
  margin: 0;
  color: #0c4a6e;
}
.brand p {
  margin: 0.2rem 0 0.8rem;
  color: #334155;
  font-size: 0.86rem;
}
.nav-link {
  border: 1px solid #bae6fd;
  border-radius: 10px;
  padding: 0.55rem 0.7rem;
  background: rgba(255, 255, 255, 0.68);
  color: #0f172a;
  font-weight: 500;
  transition: all 0.14s ease;
  text-align: center;
}
.nav-link:hover {
  background: #ffffff;
  border-color: #7dd3fc;
}
.nav-link.router-link-active {
  background: linear-gradient(90deg, #38bdf8 0%, #facc15 100%);
  border-color: transparent;
}
button {
  margin-top: 1rem;
}

@media (max-width: 900px) {
  .app-shell {
    grid-template-columns: 1fr;
  }
  .sidebar {
    border-right: none;
    border-bottom: 1px solid #bae6fd;
    gap: 0.6rem;
    padding: 0.85rem;
  }
  .menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin-top: 0;
  }
  .nav-items {
    display: none;
    width: 100%;
  }
  .nav-items.open {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.45rem;
  }
  .content {
    padding: 0.9rem;
  }
}

@media (max-width: 560px) {
  .nav-items.open {
    grid-template-columns: 1fr;
  }
  .nav-link,
  .nav-items button {
    width: 100%;
  }
}
</style>
