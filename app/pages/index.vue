<script setup lang="ts">
import { absoluteUrl } from '~/data/site'
import { features } from '~/data/shared'

const c = useContent()

usePageSeo({
  path: '/',
  meta: () => c.value.meta.home,
  schema: () => [
    softwareApplicationSchema({
      description: c.value.meta.home.description,
      featureList: c.value.home.schema,
      screenshot: features.slice(0, 4).map(f => ({
        '@type': 'ImageObject',
        'url': absoluteUrl(f.shot.src),
        'width': f.shot.width,
        'height': f.shot.height,
        'caption': c.value.features.items[f.id].alt,
      })),
    }),
  ],
})
</script>

<template>
  <main id="main" class="home">
    <HomeHero />
    <HomeReceipts />
    <HomeIvy />
    <HomePrivacy />
    <HomePricing />
    <CtaSection />
  </main>
</template>
