
<script setup lang="ts">
import { useReveal } from '@/composables/useReveal'
import { Icon } from '@iconify/vue'

interface SkillCategory {
  title: string
  skills: string[]
}

const categories: SkillCategory[] = [
  {
    title: 'Linguagens',
    skills: [
      'Python',
      'TypeScript',
      'JavaScript',
      'C#',
      'PHP',
      'SQL',
    ],
  },
  {
    title: 'Dados & IA',
    skills: [
      'Pandas',
      'NumPy',
      'SQL Server',
      'PostgreSQL',
    ],
  },
  {
    title: 'Frameworks & Plataformas',
    skills: [
      'FastAPI',
      '.NET',
      'React',
      'Next.js',
      'Laravel',
      'Node.js',
    ],
  },
  {
    title: 'Ferramentas & Cloud',
    skills: [
      'Supabase',
      'Docker',
      'Git',
      'Postman',
    ],
  },
]

const softwareIcons: Record<string, string> = {
  Python: 'simple-icons:python',
  TypeScript: 'simple-icons:typescript',
  JavaScript: 'simple-icons:javascript',
  'C#': 'simple-icons:csharp',
  PHP: 'simple-icons:php',
  SQL: 'lucide:database',

  Pandas: 'simple-icons:pandas',
  NumPy: 'simple-icons:numpy',
  'SQL Server': 'simple-icons:microsoftsqlserver',
  PostgreSQL: 'simple-icons:postgresql',

  FastAPI: 'simple-icons:fastapi',
  '.NET': 'simple-icons:dotnet',
  React: 'simple-icons:react',
  'Next.js': 'simple-icons:nextdotjs',
  Laravel: 'simple-icons:laravel',
  'Node.js': 'simple-icons:nodedotjs',

  Supabase: 'simple-icons:supabase',
  Docker: 'simple-icons:docker',
  Git: 'simple-icons:git',
  Postman: 'simple-icons:postman',
}

const { target, isVisible } = useReveal()
</script>

<template>
  <section
    id="skills"
    ref="target"
    class="skills-section relative isolate overflow-hidden border-t border-border px-6 py-24 sm:py-28 lg:px-10"
  >
    <!-- Ambient background -->
    <div class="skills-ambient" aria-hidden="true" />

    <div class="relative z-10 mx-auto max-w-7xl">

      <!-- Section heading -->
      <div
        class="reveal mb-14 sm:mb-16"
        :class="{ 'is-visible': isVisible }"
      >
        <div class="mb-6 flex items-center gap-4">
          <span class="h-px w-10 bg-accent" />

          <p class="text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Conhecimentos e competências
          </p>
        </div>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Competências<span class="text-accent">.</span>
        </h2>

        <p class="mt-5 max-w-2xl text-sm leading-8 text-muted sm:text-base">
          Tecnologias, linguagens e ferramentas que integram
          o meu percurso académico e profissional.
        </p>
      </div>

      <!-- Categories -->
      <div class="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-16 lg:gap-y-14">

        <article
          v-for="(category, index) in categories"
          :key="category.title"
          class="reveal skill-category min-w-0"
          :class="[
            isVisible ? 'is-visible' : '',
            `reveal-delay-${index + 1}`,
          ]"
        >

          <!-- Category heading -->
          <div class="mb-6 flex items-center gap-3">
            <span class="h-1.5 w-1.5 rounded-full bg-accent" />

            <h3 class="text-[11px] font-bold uppercase tracking-[0.16em] text-muted sm:text-xs">
              {{ category.title }}
            </h3>
          </div>

          <!-- Skills grid -->
          <div class="grid grid-cols-3 gap-3">

            <div
              v-for="skill in category.skills"
              :key="skill"
              class="software-item group relative flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface/70 px-2 py-4 text-center"
              :title="skill"
            >

              <!-- Icon -->
              <Icon
                :icon="softwareIcons[skill] ?? 'lucide:code'"
                class="software-icon h-7 w-7 text-[27px]"
                aria-hidden="true"
              />

              <!-- Technology name -->
              <span class="software-name text-[11px] font-medium leading-tight text-muted">
                {{ skill }}
              </span>

            </div>

          </div>
        </article>

      </div>

    </div>
  </section>
</template>

<style scoped>
/* Section background */

.skills-section {
  background: transparent;
}

.skills-ambient {
  position: absolute;
  z-index: -1;
  top: 8%;
  right: -180px;
  width: 450px;
  height: 450px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgb(37 99 235 / 6%),
    transparent 70%
  );
  pointer-events: none;
}

/* Category */

.skill-category {
  width: 100%;
}

/* Technology cards */

.software-item {
  overflow: hidden;
  isolation: isolate;

  transition:
    transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 300ms ease,
    background-color 300ms ease,
    box-shadow 300ms ease;
}

/* Subtle hover accent */

.software-item::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(
    circle at center,
    color-mix(in srgb, var(--accent) 8%, transparent),
    transparent 75%
  );
  opacity: 0;
  transition: opacity 300ms ease;
}

.software-item:hover {
  transform: translateY(-4px);
  border-color: color-mix(
    in srgb,
    var(--accent) 55%,
    var(--border)
  );
  background-color: var(--background);
  box-shadow: 0 10px 25px -20px var(--accent);
}

.software-item:hover::before {
  opacity: 1;
}

/* Icons */

.software-icon {
  flex-shrink: 0;
  color: var(--foreground);

  transition:
    color 300ms ease,
    transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.software-item:hover .software-icon {
  color: var(--accent);
  transform: scale(1.1);
}

/* Technology labels */

.software-name {
  transition: color 250ms ease;
}

.software-item:hover .software-name {
  color: var(--foreground);
}

/* Responsive adjustments */

@media (max-width: 400px) {
  .software-item {
    min-height: 82px;
    padding: 12px 6px;
  }

  .software-name {
    font-size: 10px;
  }

  .software-icon {
    font-size: 24px;
  }
}

/* Reduced motion */

@media (prefers-reduced-motion: reduce) {
  .software-item,
  .software-item::before,
  .software-icon,
  .software-name {
    transition: none !important;
  }

  .software-item:hover,
  .software-item:hover .software-icon {
    transform: none;
  }
}
</style>
