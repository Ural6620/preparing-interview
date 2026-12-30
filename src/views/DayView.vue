<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getDay } from '@/content/days/index.js'
import { SPEAKING } from '@/content/speaking.js'
import { stats } from '@/lib/progress.js'
import { md, speak } from '@/lib/text.js'
import EnLine from '@/components/EnLine.vue'
import ExerciseCard from '@/components/ExerciseCard.vue'
import QuizBlock from '@/components/QuizBlock.vue'
import QuickDrill from '@/components/QuickDrill.vue'
import ShadowBlock from '@/components/ShadowBlock.vue'
import SpeakCard from '@/components/SpeakCard.vue'

const TABS = [
  ['theory', 'Nazariya'],
  ['examples', 'Misollar'],
  ['exercises', 'Mashqlar'],
  ['quiz', 'Test'],
  ['speaking', 'Gapirish'],
]
const route = useRoute()
const router = useRouter()
const showUz = ref(false)

const d = computed(() => getDay(Number(route.params.n)))
const sp = computed(() => SPEAKING[d.value.day])
const s = computed(() => d.value && stats(d.value))
const next = computed(() => getDay(Number(route.params.n) + 1))
const tab = computed(() => (TABS.some(([k]) => k === route.query.tab) ? route.query.tab : 'theory'))
const nextTab = computed(() => TABS[TABS.findIndex(([k]) => k === tab.value) + 1])

function go(k) {
  router.replace({ query: { tab: k } })
  window.scrollTo({ top: 0 })
}
watch(() => route.params.n, () => (showUz.value = false))
</script>

<template>
  <p v-if="!d">Bunday dars hali yo'q. <RouterLink to="/">Bosh sahifa</RouterLink></p>
  <div v-else :key="d.day">
    <p class="muted">{{ d.day }}-kun · Java: {{ d.java }}</p>
    <h1>{{ d.english }}</h1>
    <p>{{ d.goal }}</p>

    <nav class="tabs" aria-label="Dars bo'limlari">
      <button v-for="[k, name] in TABS" :key="k" :class="{ active: tab === k }" :aria-current="tab === k ? 'page' : undefined" @click="go(k)">
        {{ name }}
      </button>
    </nav>

    <template v-if="tab === 'theory'">
      <section class="card">
        <h2>1. Grammatika</h2>
        <template v-for="g in d.grammar" :key="g.title">
          <h3>{{ g.title }}</h3>
          <div class="md" v-html="md(g.body)"></div>
        </template>
      </section>
      <section class="card">
        <h2>2. Java: {{ d.java }}</h2>
        <p class="muted">Avval inglizchasini o'qing. Bugungi grammatika qalin yozilgan.</p>
        <button class="btn" @click="showUz = !showUz">{{ showUz ? 'Tarjimani yashirish' : "Tarjimani ko'rsatish" }}</button>
        <EnLine v-for="(l, i) in d.reading" :key="i" :line="l" :show-uz="showUz" />
      </section>
      <section class="card">
        <h2>3. Lug'at</h2>
        <ul class="vocab">
          <li v-for="[en, uz] in d.vocab" :key="en">
            <button class="icon" :aria-label="`${en}: tinglash`" @click="speak(en)">🔊</button>
            <b lang="en">{{ en }}</b> <span class="muted">{{ uz }}</span>
          </li>
        </ul>
      </section>
    </template>

    <template v-else-if="tab === 'examples'">
      <button class="btn" @click="showUz = !showUz">{{ showUz ? 'Tarjimani yashirish' : "Tarjimani ko'rsatish" }}</button>
      <section v-for="e in d.examples" :key="e.title" class="card">
        <h2>{{ e.title }}</h2>
        <p class="muted small">{{ e.file }}</p>
        <pre><code>{{ e.code }}</code></pre>
        <template v-if="e.output"><p class="muted small">Natija</p><pre class="out"><code>{{ e.output }}</code></pre></template>
        <template v-if="e.crash"><p class="muted small">Dastur xatosi</p><pre class="err"><code>{{ e.crash }}</code></pre></template>
        <template v-if="e.error"><p class="muted small">Kompilyator xatosi</p><pre class="err"><code>{{ e.error }}</code></pre></template>
        <EnLine v-for="(l, i) in e.lines" :key="i" :line="l" :show-uz="showUz" />
      </section>
    </template>

    <template v-else-if="tab === 'exercises'">
      <ExerciseCard v-for="(e, i) in d.exercises" :key="e.id" :ex="e" :day="d.day" :index="i" />
    </template>

    <template v-else-if="tab === 'quiz'">
      <QuizBlock :quiz="d.quiz" :day="d.day" />
    </template>

    <template v-else>
      <ShadowBlock :lines="d.reading" />
      <QuickDrill v-if="sp" :items="sp.drill" />
      <SpeakCard :item="d.speaking" :follow="sp?.follow" :day="d.day" :spoke="s.spoke" />
      <p class="muted small">Nutqni matnga brauzer aylantiradi (Chrome buning uchun ovozni Google serveriga yuboradi). U ba'zan to'g'ri aytilgan so'zni ham xato eshitadi, shuning uchun bu natija dars bahosiga kirmaydi.</p>
      <section class="card">
        <h2>{{ s.completed ? 'Dars tugadi' : 'Darsni tugatish uchun' }}</h2>
        <p :class="{ ok: s.exOk }">{{ s.exOk ? '✓' : '○' }} Mashqlar: {{ s.ex }}/{{ d.exercises.length }} (kamida 80%)</p>
        <p :class="{ ok: s.quizOk }">{{ s.quizOk ? '✓' : '○' }} Test, eng yaxshi natija: {{ s.quiz }}/{{ d.quiz.length }} (kamida 80%)</p>
        <p :class="{ ok: s.spoke }">{{ s.spoke ? '✓' : '○' }} Suhbat savoliga javob</p>
        <RouterLink v-if="s.completed" class="btn primary" :to="next ? `/day/${next.day}` : '/'">{{ next ? 'Keyingi kun' : 'Bosh sahifa' }}</RouterLink>
      </section>
    </template>

    <button v-if="nextTab" class="btn primary" @click="go(nextTab[0])">{{ nextTab[1] }}ga o'tish</button>
  </div>
</template>
