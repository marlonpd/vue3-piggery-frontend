<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()
const message = ref('')
const error = ref('')

const form = reactive({
  name: '',
  email: '',
  password: '',
})

async function onSubmit() {
  message.value = ''
  error.value = ''
  try {
    await authStore.register(form)
    message.value = 'Registration successful. You can now login.'
    setTimeout(() => router.push('/login'), 800)
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Registration failed'
  }
}
</script>

<template>
  <section class="auth-page themed-card">
    <h1>Register</h1>
    <form @submit.prevent="onSubmit">
      <input v-model="form.name" type="text" placeholder="Name" required />
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />
      <button type="submit">Create account</button>
      <p v-if="message" class="success">{{ message }}</p>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
    <RouterLink to="/login">Back to login</RouterLink>
  </section>
</template>

<style scoped>
.auth-page {
  max-width: 430px;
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
.success {
  color: #16a34a;
}

@media (max-width: 640px) {
  .auth-page {
    margin: 1rem auto;
    padding: 1rem;
  }
}
</style>
