<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
</script>

<template>
    <div class="h-screen">
        <ParticleText class="-mt-5 md:-mt-10" :text="JSON.stringify(error.status)" color="#fff"
            highlight-color="#fff" />
        <div
            class="flex flex-col justify-center items-center gap-4 text-white absolute top-[62%] md:top-[60%] left-1/2 -translate-1/2">
            <div class="flex flex-col gap-2">
                <p class="text-center font-bold">{{ error.message }}</p>
                <p class="px-4 w-screen md:w-full text-sm max-h-12 overflow-auto">{{ error.stack }}</p>
            </div>
            <ULink to="/"><button class="button-white">Back to home</button></ULink>
        </div>
    </div>
</template>