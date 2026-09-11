<script setup lang="ts">
import { en } from '@nuxt/ui/locale'

const locale = ref('en')
</script>

<template>
    <div>
        <nav class="absolute top-0 left-0 w-full flex items-center justify-between z-2 p-4">
            <ULink to="/">
                <img loading="eager" src="~/assets/media/favicon.webp" class="w-12 h-12 md:w-16 md:h-16" alt="icon"
                    width="62" height="62">
            </ULink>
            <ULocaleSelect size="sm" class="text-black block md:hidden" v-model="locale" :locales="[en]" />
            <ULocaleSelect size="xl" class="text-black hidden md:block" v-model="locale" :locales="[en]" />
        </nav>
        <slot />
        <center class="py-4 text-sm md:text-base boder-[#82181a] border-t-2">Made with love by <ULink to="https://siraphop.me" class="font-bold">
                Siraphop Sukchu</ULink>
        </center>
    </div>
</template>
