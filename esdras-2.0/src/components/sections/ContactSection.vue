
<script setup lang="ts">
import { ref } from 'vue'

interface ContactForm {
  name: string
  email: string
  message: string
}

interface ApiResponse {
  success: boolean
  message: string
}

const form = ref<ContactForm>({
  name: '',
  email: '',
  message: '',
})

const errors = ref<Partial<ContactForm>>({})
const statusMessage = ref('')
const isSubmitting = ref(false)
const isSuccess = ref(false)

function validateForm(): boolean {
  const newErrors: Partial<ContactForm> = {}

  const name = form.value.name.trim()
  const email = form.value.email.trim()
  const message = form.value.message.trim()

  if (!name) {
    newErrors.name = 'Introduz o teu nome.'
  } else if (name.length < 2 || name.length > 80) {
    newErrors.name = 'O nome deve ter entre 2 e 80 caracteres.'
  }

  if (!email) {
    newErrors.email = 'Introduz o teu endereço de email.'
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254
  ) {
    newErrors.email = 'Introduz um endereço de email válido.'
  }

  if (!message) {
    newErrors.message = 'Escreve uma mensagem.'
  } else if (message.length < 10 || message.length > 2000) {
    newErrors.message =
      'A mensagem deve ter entre 10 e 2000 caracteres.'
  }

  errors.value = newErrors

  return Object.keys(newErrors).length === 0
}

async function handleSubmit(): Promise<void> {
  statusMessage.value = ''
  isSuccess.value = false

  if (!validateForm()) return

  isSubmitting.value = true

  try {
    const apiUrl = import.meta.env.API_URL

    if (!apiUrl) {
      throw new Error('A URL da API não está configurada.')
    }

    const response = await fetch(`${apiUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: form.value.name.trim(),
        email: form.value.email.trim(),
        message: form.value.message.trim(),
      }),
    })

    const result = (await response.json()) as ApiResponse

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || 'Não foi possível enviar a mensagem.',
      )
    }

    isSuccess.value = true
    statusMessage.value =
      'Mensagem enviada com sucesso! Obrigado pelo contacto.'

    form.value = {
      name: '',
      email: '',
      message: '',
    }

    errors.value = {}
  } catch (error) {
    isSuccess.value = false

    statusMessage.value =
      error instanceof Error
        ? error.message
        : 'Não foi possível enviar a mensagem. Tenta novamente.'
  } finally {
    isSubmitting.value = false
  }
}

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/esdrasdasilva21',
  },
  {
    label: 'LinkedIn',
    href: 'https://ao.linkedin.com/in/joshua-da-silva-94bb62450',
  },
]
</script>

<template>
  <section
    id="contact"
    class="relative overflow-hidden border-t border-border px-6 py-28 lg:px-10"
  >
    <div class="pointer-events-none absolute inset-0 opacity-30">
      <div
        class="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]"
      />
    </div>

    <div class="relative mx-auto max-w-7xl">
      <!-- Header -->
      <div class="mx-auto max-w-3xl text-center">
        <p
          class="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-accent"
        >
          Vamos conversar
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-5xl">
          Tens uma ideia?
          <span class="text-accent">Vamos conversar.</span>
        </h2>

        <p class="mx-auto mt-6 max-w-xl text-sm leading-8 text-muted sm:text-base">
          Tens um projecto, uma oportunidade ou um desafio relacionado com
          tecnologia, negócios ou análise de dados? Conta-me um pouco.
        </p>
      </div>

      <!-- Contact form -->
      <div class="mx-auto mt-16 max-w-2xl">
        <form
          class="rounded-3xl border border-border bg-background/80 p-6 shadow-sm backdrop-blur-sm sm:p-10"
          novalidate
          @submit.prevent="handleSubmit"
        >
          <div class="grid gap-7">
            <!-- Name -->
            <div>
              <label
                for="contact-name"
                class="mb-2 block text-sm font-semibold"
              >
                Nome
              </label>

              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Como te chamas?"
                required
                :aria-invalid="!!errors.name"
                aria-describedby="name-error"
                class="w-full rounded-xl border border-border bg-surface px-4 py-4 text-sm outline-none transition-all duration-200 placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/10"
                @input="delete errors.name"
              />

              <p
                v-if="errors.name"
                id="name-error"
                class="mt-2 text-xs text-red-500"
              >
                {{ errors.name }}
              </p>
            </div>

            <!-- Email -->
            <div>
              <label
                for="contact-email"
                class="mb-2 block text-sm font-semibold"
              >
                Email
              </label>

              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="O teu endereço de email"
                required
                :aria-invalid="!!errors.email"
                aria-describedby="email-error"
                class="w-full rounded-xl border border-border bg-surface px-4 py-4 text-sm outline-none transition-all duration-200 placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/10"
                @input="delete errors.email"
              />

              <p
                v-if="errors.email"
                id="email-error"
                class="mt-2 text-xs text-red-500"
              >
                {{ errors.email }}
              </p>
            </div>

            <!-- Message -->
            <div>
              <label
                for="contact-message"
                class="mb-2 block text-sm font-semibold"
              >
                Mensagem
              </label>

              <textarea
                id="contact-message"
                v-model="form.message"
                name="message"
                rows="5"
                placeholder="Escreve aqui a tua mensagem..."
                required
                :aria-invalid="!!errors.message"
                aria-describedby="message-error"
                class="w-full resize-y rounded-xl border border-border bg-surface px-4 py-4 text-sm outline-none transition-all duration-200 placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/10"
                @input="delete errors.message"
              />

              <p
                v-if="errors.message"
                id="message-error"
                class="mt-2 text-xs text-red-500"
              >
                {{ errors.message }}
              </p>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              :disabled="isSubmitting"
              class="group flex w-full items-center justify-center gap-3 rounded-xl bg-accent px-6 py-4 text-sm font-bold text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {{ isSubmitting ? 'A enviar...' : 'Enviar mensagem' }}

              <span
                v-if="!isSubmitting"
                class="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <!-- Status -->
            <p
              v-if="statusMessage"
              role="status"
              aria-live="polite"
              :class="[
                'text-center text-xs leading-6',
                isSuccess ? 'text-green-600' : 'text-red-500',
              ]"
            >
              {{ statusMessage }}
            </p>
          </div>
        </form>

        <p class="mt-6 text-center text-xs leading-6 text-muted">
          As tuas informações serão utilizadas exclusivamente para responder
          à tua mensagem.
        </p>
      </div>

      <!-- Social links -->
      <div
        class="mt-20 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row"
      >
        <p class="text-xs text-muted">
          © {{ new Date().getFullYear() }} Esdras Fortunato da Silva
        </p>

        <div class="flex items-center gap-6">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="text-xs font-semibold text-muted transition-colors duration-200 hover:text-accent"
          >
            {{ social.label }}
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="#home"
            class="text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            Voltar ao início ↑
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
