<script setup lang="ts">
import axios from 'axios';
import { baseAPI } from '../config.json';

const loading = ref(false)
const message = ref('')
const success = ref(false)

const resetState = () => {
    success.value = false
    message.value = ''
}

const sendNewMessage = async () => {
    if (message.value.length < 1) return

    loading.value = true
    try {
        const res = await axios.post(`${baseAPI}/question`, {
            "message": message.value
        })
        if (res.data.success) { success.value = true; loading.value = false }
    } catch (e) {
        loading.value = false
        success.value = false
        console.error(e)
    }
}
</script>

<template>
    <div class="relative h-screen w-full">
        <PixelBlast color="white" />
        <div v-gsap.draggable class="absolute z-2 bottom-52 -left-16 md:left-24">
            <img loading="eager" v-gsap.whileHover.to='{ rotate: 10, y: -12 }' src="~/assets/media/p5r/sling.webp"
                alt="sling" width="165" height="165" class="w-32 md:w-42">
        </div>
        <div class="absolute z-0 bottom-0 right-0">
            <img loading="eager" src="~/assets/media/p5r/onphone.webp" class="w-62 md:w-92" alt="onphone" width="256"
                height="256">
        </div>
        <div v-if="success" v-gsap.whenVisible.once.from='{ autoAlpha: 0, y: 45, duration: 1 }'
            class="absolute top-0 left-0 w-full z-1 mt-24 flex items-center justify-center flex-col px-4">
            <div class="bg-white p-2 relative rounded-md">
                <div class="bg-[#b92127] p-6 px-8 flex flex-col gap-4 rounded-md items-center">
                    <UIcon name="i-lucide-mail-check" class="size-16 text-white" />
                    <div class="text-center text-white">
                        <h2 class="font-bold text-xl">Message send!</h2>
                        <p>The message send anonymously</p>
                    </div>
                    <button @click="resetState" class="button-white">Send another message!</button>
                </div>
            </div>
        </div>
        <div v-else v-gsap.whenVisible.once.from='{ autoAlpha: 0, y: 45, duration: 1 }'
            class="absolute top-0 left-0 w-full z-1 mt-24 flex items-center justify-center flex-col px-4">
            <div class="bg-white p-2 relative rounded-md">
                <div class="bg-[#b92127] rounded-md max-w-md">
                    <!-- <div class="relative">
                        <img src="~/assets/media/banner.webp" alt="banner" loading="eager" class="w-full object-cover h-[125px]">
                        <div class="bg-linear-to-t from-[#b92127] to-transparent w-full h-40 absolute bottom-0" />
                    </div> -->
                    <div class="flex flex-col gap-6 p-6 px-8"> <!-- pt-2 pb-6 -->
                        <div class="flex items-center gap-3">
                            <img src="~/assets/media/profile.webp" alt="Profile" loading="eager" class="rounded-full"
                                width="62" height="62">
                            <div class="text-white">
                                <h2 class="font-bold text-lg">@FujaTyping</h2>
                                <p class="text-sm md:text-base">Send me anonymous messages!</p>
                            </div>
                        </div>
                        <UTextarea placeholder="Type something..." :rows="12" v-model="message" />
                        <button @click="sendNewMessage" class="button-white flex items-center gap-2 justify-center">
                            <UIcon v-if="loading" name="i-lucide-loader-circle" class="size-5 animate-spin" />
                            <span v-else>Send!</span>
                        </button>
                        <center class="text-sm -mt-3">* Anonymous message</center>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>