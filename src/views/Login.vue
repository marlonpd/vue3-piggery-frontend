<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()
const error = ref('')
const form = reactive({
  email: '',
  password: '',
})

async function onSubmit() {
  error.value = ''
  try {
    await authStore.login(form)
    router.push('/dashboard')
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Login failed'
  }
}
</script>

<template>
  <section class="auth-page themed-card">
    <h1>Login</h1>
    <form @submit.prevent="onSubmit">
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />
      <button type="submit" :disabled="authStore.loading">Sign in</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
    <RouterLink to="/register">Create account</RouterLink>
  </section>
</template>

<style scoped>
.auth-page {
  max-width: 400px;
  margin: 4rem auto;
  padding: 1.2rem;
  border-radius: 16px;
  border: 1px solid #bae6fd;
  background: linear-gradient(180deg, #ffffff 0%, #f8fdff 100%);
  box-shadow: 0 12px 28px rgba(56, 189, 248, 0.18);
}
form {
  display: grid;
  gap: 0.8rem;
}
.error {
  color: #dc2626;
}

@media (max-width: 640px) {
  .auth-page {
    margin: 1rem auto;
    padding: 1rem;
  }
}
</style>
