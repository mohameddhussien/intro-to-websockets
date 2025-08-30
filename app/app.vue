<template>
  <UApp>
    <UContainer class="min-h-screen flex flex-col my-4">
      <UCard variant="subtle">
        <template #header>
          <h3 class="text-lg font-semibold leading-6">
            <NuxtLink to="/">WebSockets</NuxtLink>
          </h3>
          <UDropdownMenu :items="providers">
            <UButton v-if="!loggedIn" icon="i-lucide-menu" color="neutral" variant="outline" />
            <template v-else>
              <UTooltip :text="data?.user?.name!">
                <UAvatar :alt="data?.user?.name!" :src="data?.user?.image!" size="xs" color="neutral"
                  variant="outline" />
              </UTooltip>
            </template>
          </UDropdownMenu>
        </template>
        <template #default>
          <NuxtPage />
        </template>
      </UCard>

      <footer class="text-center mt-2">
        <NuxtLink href="https://github.com/atinux/atidone" target="_blank"
          class="text-sm text-neutral-500 hover:text-neutral-700">
          GitHub
        </NuxtLink>
        ·
        <NuxtLink href="https://twitter.com/atinux" target="_blank"
          class="text-sm text-neutral-500 hover:text-neutral-700">
          Twitter
        </NuxtLink>
      </footer>
    </UContainer>
  </UApp>
</template>
<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';

const { data, signIn, signOut, status } = useAuth()
const loggedIn = computed(() => status.value == 'authenticated')
const colorMode = useColorMode()

const themeIcon = computed(() => colorMode.preference === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun')

const items = {
  auth: [
    [{ label: 'Basic Settings', icon: 'i-lucide-settings', children: [{ label: 'Theme', get icon() { return themeIcon.value }, onSelect: () => { isDarkMode.value = !isDarkMode.value } }] }],
    [{ label: 'Logout', icon: 'i-lucide-log-out', onSelect: async () => await signOut() }]
  ] satisfies DropdownMenuItem[][],
  unAuth: [
    { label: 'Github', icon: 'i-lucide:github', onSelect: async () => await signIn('github') },
    { label: 'Google', onSelect: async () => await signIn('google') },
  ] satisfies DropdownMenuItem[]
}

const initProviders = (isLoggedIn: boolean) => isLoggedIn ? items.auth : items.unAuth
const providers = ref(initProviders(loggedIn.value))

watch(loggedIn, (newVal) => {
  providers.value = initProviders(newVal)
  !newVal && navigateTo('/')
})

const isDarkMode = computed({
  get: () => colorMode.preference === 'dark',
  set: () => { colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark' }
})

useHead({
  htmlAttrs: { lang: 'en' },
  link: [{ rel: 'icon', href: '/icon.png' }]
})

useSeoMeta({
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  title: 'WebSocket Intro',
  description:
    'A Nuxt demo for websockets hosted with edge-side rendering, authentication and queyring a Cloudflare D1 database',
  ogImage: '/social-image.png',
  twitterImage: '/social-image.png',
  twitterCard: 'summary_large_image'
})

</script>

<style lang="postcss">
body {
  @apply font-sans text-neutral-950 bg-neutral-50 dark:bg-neutral-950 dark:text-neutral-50;
}
</style>
