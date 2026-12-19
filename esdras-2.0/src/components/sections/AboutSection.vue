
<script setup lang="ts">
import { useReveal } from '@/composables/useReveal'

const interests = [
  'Tecnologia',
  'Desenvolvimento de Software',
  'Análise de Requisitos',
  'Gestão de Informação',
  'Consultoria',
  'Inovação',
]

const { target, isVisible } = useReveal()
</script>

<template>
  <section
    id="about"
    ref="target"
    class="reveal border-t border-border bg-surface/40 px-6 py-28 lg:px-10"
    :class="{ 'is-visible': isVisible }"
  >
    <div class="mx-auto max-w-7xl">

      <!-- Section heading -->
      <div class="mb-14">
        <p class="text-sm font-bold uppercase tracking-widest text-accent">
          Sobre mim
        </p>

        <h2 class="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          Tecnologia, negócios e
          <span class="text-accent">estratégia.</span>
        </h2>
      </div>

      <div class="grid gap-14 lg:grid-cols-2 lg:gap-20">

        <!-- Description -->
        <div class="max-w-xl">
          <p class="text-lg leading-8 text-foreground sm:text-xl">
            Sou interessado na intersecção entre tecnologia, negócios
            e análise de dados.
          </p>

          <p class="mt-6 leading-8 text-muted">
            Procuro compreender desafios, identificar oportunidades
            e desenvolver soluções que criem valor.
          </p>

          <p class="mt-5 leading-8 text-muted">
            Tenho particular interesse em estratégia empresarial,
            inovação e melhoria de processos.
          </p>
        </div>

        <!-- Interests -->
        <div>
          <h3 class="mb-7 text-lg font-semibold tracking-tight">
            Áreas de interesse
          </h3>

          <div class="flex flex-wrap gap-3">
            <span
              v-for="(interest, index) in interests"
              :key="interest"
              class="reveal rounded-full border border-border bg-background px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
              :class="[
                isVisible ? 'is-visible' : '',
                `reveal-delay-${Math.min(index + 1, 4)}`,
              ]"
            >
              {{ interest }}
            </span>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
