<script setup lang="ts">
import { privacyCards, privacyShot, providers } from '~/data/shared'

const props = defineProps<{ level?: 1 | 2 }>()
const sub = computed(() => props.level === 1 ? 'h2' : 'h3')
const c = useContent()
</script>

<template>
  <section id="privacy" class="section" aria-labelledby="privacy-title">
    <div class="wrap">
      <SectionHead id="privacy-title" :level="level" :title="c.privacy.title">
        <span v-html="c.privacy.leadHtml" />
        <span class="requirement">{{ c.privacy.requirement }}</span>
      </SectionHead>

      <div id="providers" v-reveal class="egress">
        <div class="egress__scroll">
          <table>
            <caption class="sr-only">{{ c.privacy.tableCaption }}</caption>
            <thead>
              <tr>
                <th v-for="header in c.privacy.tableHeaders" :key="header" scope="col">{{ header }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in providers" :key="p.id">
                <th scope="row">
                  <BrandIcon v-if="p.id === 'on-device'" name="ivy" :tile="false" :size="18" class="egress__ivy" />
                  {{ c.privacy.providers[p.id].name }}
                  <span v-if="c.privacy.providers[p.id].note" class="egress__note">({{ c.privacy.providers[p.id].note }})</span>
                </th>
                <td>{{ c.privacy.providers[p.id].where }}</td>
                <td>
                  <span class="tag" :class="p.leaves ? 'tag--yes' : 'tag--no'">
                    {{ c.privacy.providers[p.id].leaves ?? (p.leaves ? c.privacy.leavesYes : c.privacy.leavesNo) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="egress__shot">
          <ScreenShot :shot="privacyShot" :alt="c.privacy.shotAlt" />
        </div>
        <p class="egress__foot">{{ c.privacy.footnote }}</p>
      </div>
      <ul class="cards">
        <li
          v-for="card in privacyCards"
          :key="card.id"
          v-reveal
          class="card"
        >
          <component :is="sub" class="card__title"><UIcon :name="card.icon" />{{ c.privacy.cards[card.id].title }}</component>
          <p v-html="c.privacy.cards[card.id].body" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/assets/scss/mixins' as *;

// What the Mac app needs, readable before anything else on the page.
.requirement {
  display: block;
  margin-top: 12px;
  color: var(--text-primary);
  font-weight: 600;
}

.cards {
  margin: clamp(64px, 7vw, 104px) 0 0;
  padding: 0;
  border-top: 1px solid var(--rule);
  list-style: none;
}

// One fact to a row: its name on the left, what it means on the right.
.card {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 8px 40px;
  padding: 28px 0;
  border-bottom: 1px solid var(--rule);

  @include below(md) {
    grid-template-columns: minmax(0, 1fr);
    padding: 22px 0;
  }

  &__title {
    display: flex;
    align-items: baseline;
    gap: 14px;
    font-size: clamp(20px, 1.9vw, 25px);
    line-height: 1.25;

    .iconify {
      flex: none;
      color: var(--accent-text);
      font-size: 22px;
      transform: translateY(3px);
    }
  }

  p {
    color: var(--text-secondary);
    font-size: 17px;
    line-height: 1.5;

    @include below(sm) {
      font-size: 16px;
    }
  }
}

.egress {
  margin-top: 0;

  &__scroll {
    overflow-x: auto;
  }

  table {
    width: 100%;
    min-width: 560px;
    border-collapse: collapse;
  }

  thead th {
    padding: 10px 24px 10px 0;
    border-bottom: 1px solid var(--rule);
    color: var(--text-muted);
    font-size: 14px;
    font-weight: 500;
    text-align: left;
  }

  tbody th,
  tbody td {
    padding: 20px 24px 20px 0;
    border-bottom: 1px solid var(--rule);
    color: var(--text-secondary);
    font-size: 16px;
    text-align: left;
  }

  tbody th {
    color: var(--text-primary);
    font-weight: 600;
  }

  // On a phone each provider is its own short list, so nothing is cut off at the edge.
  @include below(sm) {
    table,
    tbody,
    tr,
    tbody th,
    tbody td {
      display: block;
    }

    table {
      min-width: 0;
      border-top: 1px solid var(--rule);
    }

    thead {
      display: none;
    }

    tr {
      padding: 18px 0;
      border-bottom: 1px solid var(--rule);
    }

    tbody th,
    tbody td {
      padding: 0;
      border: 0;
    }

    tbody th {
      font-size: 18px;
    }

    tbody td {
      margin-top: 8px;
    }
  }

  &__ivy {
    margin: -3px 6px 0 0;
  }

  &__note {
    color: var(--text-muted);
    font-weight: 400;
  }

  &__shot {
    margin-top: clamp(48px, 6vw, 80px);
    padding: 6.5% 9%;
    border-radius: 24px;
    background: #125bc4 var(--shore) center / cover;
  }

  &__foot {
    max-width: 52em;
    margin: 20px auto 0;
    color: var(--text-muted);
    font-size: 15px;
    text-align: center;
    text-wrap: balance;
  }
}

.tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 550;

  &--no {
    background: var(--safe-soft);
    color: var(--safe-text);
  }

  &--yes {
    background: var(--warn-soft);
    color: var(--warn-text);
  }
}
</style>
