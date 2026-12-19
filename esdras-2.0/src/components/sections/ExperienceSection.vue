
<script setup lang="ts">
import {
  onBeforeUnmount,
  onMounted,
  ref,
} from 'vue'

import { useReveal } from '@/composables/useReveal'

interface Experience {
  company: string
  role: string
  period: string
  description: string
  responsibilities: string[]
  type: string
}

const experiences: Experience[] = [
  {
   company: 'Instituto de Telecomunicações (ITEL)',
    role: 'Desenvolvedor de Software',
    period: 'Abril 2024 – Fevereiro 2026',
    type: 'Centro de Desenvolvimento de Competências',
    description:
      'Desenvolvimento e implementação de soluções tecnológicas para o sector público, com foco na criação de aplicações web, plataformas digitais e APIs REST, participando nas diferentes etapas do ciclo de desenvolvimento de software, desde a concepção até à implementação e manutenção.',
    responsibilities: [
      'Desenvolvi APIs REST e aplicações web de âmbito nacional para os sectores da educação e das telecomunicações.',
      'Configurei e mantive servidores Linux, incluindo a gestão de certificados e serviços de infraestrutura.',
      'Elaborei e executei testes de integração e validação, assegurando a fiabilidade e estabilidade das aplicações.',
      'Desenvolvi websites, portais, plataformas e aplicações web, desde a concepção até à implementação.',
      
      'Projectos em Destaque:',
      'Huawei Lead25 — Portal oficial de candidatura aos cursos da Huawei, em parceria com o MINTTICs.',
      'PEIEN — Plataforma Nacional de Inscrição para os Exames Nacionais.',
      'Cfitel.ao — Website oficial do Centro de Formação do ITEL.',
      'ITEL Vagas — Plataforma de divulgação de oportunidades de estágio do ITEL.'
    ],
  },
  {
    company: 'OstraHub, Lda.',
  role: 'Programador Web',
  period: 'Agosto 2023 – Janeiro 2024',
  type: 'Redes e Soluções Tecnológicas',
  description:
    'Desenvolvimento de aplicações e interfaces web, com foco na criação de experiências digitais responsivas e funcionais, utilizando tecnologias modernas de desenvolvimento Front-end e ferramentas do ecossistema JavaScript.',
  responsibilities: [
    'Participei no desenvolvimento de soluções web, contribuindo para a concepção e estruturação de interfaces digitais.',
    'Desenvolvi páginas web interactivas e responsivas, utilizando React, Tailwind CSS e JavaScript.',
    'Apliquei boas práticas de desenvolvimento Front-end, assegurando a organização do código, funcionalidade e consistência visual das interfaces.',
    'Trabalhei na optimização da experiência do utilizador, garantindo interfaces intuitivas e adaptáveis a diferentes dispositivos.'
  ],
  },
  {
     company: 'CFP Mundo da Tecnologia',
  role: 'Programador Web',
  period: 'Fevereiro 2023 – Abril 2023',
  type: 'Formação Profissional e Soluções Tecnológicas',
  description:
    'Desenvolvimento de soluções web no contexto de formação profissional, com foco na construção de interfaces digitais, aplicação de fundamentos de programação e implementação de funcionalidades orientadas às necessidades dos utilizadores.',
  responsibilities: [
    'Desenvolvi páginas e interfaces web, aplicando fundamentos de HTML, CSS e JavaScript.',
    'Implementei funcionalidades de interactividade e organização de conteúdos em páginas web.',
    'Apliquei princípios de estruturação, organização e manutenção de código.',
    'Colaborei na identificação de requisitos e na implementação de soluções digitais.'
  ],
  },
 
]

const { target, isVisible } = useReveal()

const scrollProgress = ref(0)

let animationFrame = 0

function updateScrollProgress() {
  cancelAnimationFrame(animationFrame)

  animationFrame = requestAnimationFrame(() => {
    const section = target.value

    if (!section) return

    const rect = section.getBoundingClientRect()

    const totalDistance = rect.height + window.innerHeight
    const travelledDistance = window.innerHeight - rect.top

    scrollProgress.value = Math.min(
      100,
      Math.max(0, (travelledDistance / totalDistance) * 100),
    )
  })
}

function handleCardPointerMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  if (prefersReducedMotion) return

  const card = event.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()

  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height

  const tiltX = (0.5 - y) * 4
  const tiltY = (x - 0.5) * 4

  card.style.setProperty('--pointer-x', `${x * 100}%`)
  card.style.setProperty('--pointer-y', `${y * 100}%`)

  card.style.setProperty('--tilt-x', `${tiltX}deg`)
  card.style.setProperty('--tilt-y', `${tiltY}deg`)
}

function resetCardPointer(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement

  card.style.setProperty('--tilt-x', '0deg')
  card.style.setProperty('--tilt-y', '0deg')
  card.style.setProperty('--pointer-x', '50%')
  card.style.setProperty('--pointer-y', '50%')
}

onMounted(() => {
  updateScrollProgress()

  window.addEventListener('scroll', updateScrollProgress, {
    passive: true,
  })

  window.addEventListener('resize', updateScrollProgress)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)

  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('resize', updateScrollProgress)
})
</script>

<template>
  <section
    id="experience"
    ref="target"
    class="border-t border-border px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">

      <!-- Section heading -->
      <div
        class="reveal mb-16"
        :class="{ 'is-visible': isVisible }"
      >
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Percurso profissional
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Experiência profissional<span class="text-accent">.</span>
        </h2>

        <p class="mt-5 max-w-2xl text-base leading-8 text-muted">
          Experiências, funções e actividades que contribuem para o meu
          desenvolvimento profissional.
        </p>
      </div>

      <!-- Timeline -->
      <div class="relative space-y-6 pl-5 md:pl-8">

        <!-- Timeline background -->
        <div
          class="absolute bottom-0 left-0 top-0 w-px bg-border"
          aria-hidden="true"
        />

        <!-- Timeline progress -->
        <div
          class="absolute left-0 top-0 w-px bg-accent transition-[height] duration-100 ease-linear"
          :style="{ height: `${scrollProgress}%` }"
          aria-hidden="true"
        />

        <!-- Experience cards -->
        <article
          v-for="(experience, index) in experiences"
          :key="experience.company"
          class="reveal"
          :class="[
            isVisible ? 'is-visible' : '',
            index === 0 ? 'reveal-delay-1' : 'reveal-delay-3',
          ]"
        >
          <div
            class="experience-card group relative grid gap-8 rounded-2xl border border-border bg-background p-7 md:grid-cols-[180px_1fr] md:p-9"
            @pointermove="handleCardPointerMove"
            @pointerleave="resetCardPointer"
          >

            <!-- Timeline marker -->
            <span
              class="absolute -left-[27px] top-10 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background md:-left-[36px]"
              aria-hidden="true"
            />

            <!-- Period -->
            <div>
              <span class="text-sm font-semibold text-muted">
                {{ String(index + 1).padStart(2, '0') }}
              </span>

              <p class="mt-3 text-sm text-muted">
                {{ experience.period }}
              </p>
            </div>

            <!-- Details -->
            <div class="relative z-10">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 class="text-xl font-bold">
                    {{ experience.role }}
                  </h3>

                  <p class="mt-2 text-base font-semibold text-accent">
                    {{ experience.company }}
                  </p>
                </div>

                <span class="rounded-full bg-surface px-4 py-2 text-xs font-medium text-muted">
                  {{ experience.type }}
                </span>
              </div>

              <p class="mt-6 max-w-3xl text-sm leading-7 text-muted">
                {{ experience.description }}
              </p>

              <ul class="mt-6 space-y-3">
                <li
                  v-for="responsibility in experience.responsibilities"
                  :key="responsibility"
                  class="flex items-start gap-3 text-sm leading-6 text-muted"
                >
                  <span
                    class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />

                  {{ responsibility }}
                </li>
              </ul>
            </div>

          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience-card {
  --pointer-x: 50%;
  --pointer-y: 50%;
  --tilt-x: 0deg;
  --tilt-y: 0deg;

  isolation: isolate;
  overflow: hidden;

  transform:
    perspective(1000px)
    rotateX(var(--tilt-x))
    rotateY(var(--tilt-y));

  transition:
    transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.experience-card::before {
  content: '';

  position: absolute;
  inset: 0;
  z-index: 0;

  pointer-events: none;

  background: radial-gradient(
    350px circle at var(--pointer-x) var(--pointer-y),
    rgb(37 99 235 / 10%),
    transparent 75%
  );

  opacity: 0;

  transition: opacity 300ms ease;
}

.experience-card:hover {
  border-color: var(--accent);

  box-shadow:
    0 15px 35px -20px rgb(37 99 235 / 25%);
}

.experience-card:hover::before {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .experience-card {
    transform: none !important;
    transition: none !important;
  }

  .experience-card::before {
    display: none;
  }
}
</style>
