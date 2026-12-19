
<script setup lang="ts">
import { useReveal } from '@/composables/useReveal'

const education = [
  {
    number: '01',
    period: 'Outubro de 2026 – Actual',
    status: 'Em curso',
    type: 'Ensino Superior',
    qualification: 'Informática de Gestão',
    institution: 'Universidade Gregório Semedo',
    description:
      'Formação orientada para a integração entre tecnologia e gestão empresarial, com foco na utilização de sistemas de informação e ferramentas tecnológicas para apoiar processos e decisões nas organizações.',
    competencyTitle: 'Competências à desenvolver',
    competencies: [
      'Sistemas de Informação',
      'Análise de Sistemas',
      'Gestão de Bases de Dados',
      'Análise de Processos de Negócio',
      'Tecnologias de Apoio à Gestão',
    ],
  },
  {
    number: '02',
    period: 'Setembro de 2022 – Junho de 2026',
    status: 'Concluído',
    type: 'Formação Técnica',
    qualification: 'Informática e Sistemas de Multimédia',
    institution: 'Instituto de Telecomunicações (ITEL)',
    description:
      'Formação técnica nas áreas de informática, desenvolvimento de software e sistemas de multimédia, proporcionando bases em programação, análise de informação e criação de soluções digitais.',
    competencyTitle: 'Competências desenvolvidas',
    competencies: [
      'Desenvolvimento de Software',
      'Habilidades Analíticas',
      'Modelagem de Dados',
      'Multimédia',
    ],
  },
]

const { target, isVisible } = useReveal()
</script>

<template>
  <section
    id="education"
    ref="target"
    class="border-t border-border px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">

      <header
        class="reveal mb-16"
        :class="{ 'is-visible': isVisible }"
      >
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Percurso académico
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Formação académica<span class="text-accent">.</span>
        </h2>

        <p class="mt-5 max-w-2xl text-base leading-8 text-muted">
          Formação técnica e académica que sustenta a minha ligação entre
          tecnologia, gestão e análise de informação.
        </p>
      </header>

      <div class="space-y-6">
        <article
          v-for="(item, index) in education"
          :key="item.number"
          class="education-card reveal rounded-2xl border border-border bg-background p-7 md:p-9"
          :class="[
            isVisible ? 'is-visible' : '',
            index === 0 ? 'reveal-delay-1' : 'reveal-delay-2',
          ]"
        >
          <div class="grid gap-8 md:grid-cols-[190px_1fr]">

            <div>
              <span class="text-sm font-semibold text-muted">
                {{ item.number }}
              </span>

              <p class="mt-3 text-sm leading-6 text-muted">
                {{ item.period }}
              </p>

              <span
                class="mt-5 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
                :class="
                  item.status === 'Em curso'
                    ? 'bg-accent/10 text-accent'
                    : 'bg-surface text-muted'
                "
              >
                {{ item.status }}
              </span>
            </div>

            <div>
              <p class="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {{ item.type }}
              </p>

              <h3 class="mt-3 text-xl font-bold">
                {{ item.qualification }}
              </h3>

              <p class="mt-2 text-base font-semibold text-accent">
                {{ item.institution }}
              </p>

              <p class="mt-6 max-w-3xl text-sm leading-7 text-muted">
                {{ item.description }}
              </p>

              <div class="mt-7">
                <p class="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {{ item.competencyTitle }}
                </p>

                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="competency in item.competencies"
                    :key="competency"
                    class="competency-tag rounded-full border border-border bg-surface px-3 py-2 text-xs font-medium text-muted"
                  >
                    {{ competency }}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </article>
      </div>

    </div>
  </section>
</template>

<style scoped>
.education-card {
  transition:
    transform 300ms ease,
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.education-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 15px 35px -25px rgb(37 99 235 / 25%);
}

.competency-tag {
  transition:
    color 200ms ease,
    border-color 200ms ease,
    background-color 200ms ease;
}

.competency-tag:hover {
  color: var(--accent);
  border-color: var(--accent);
  background-color: rgb(37 99 235 / 6%);
}

@media (prefers-reduced-motion: reduce) {
  .education-card,
  .competency-tag {
    transition: none;
  }

  .education-card:hover {
    transform: none;
  }
}
</style>
