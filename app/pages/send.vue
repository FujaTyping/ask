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
                alt="sling" width="165" height="165">
        </div>
        <div class="absolute z-0 bottom-0 right-0">
            <img loading="eager" src="~/assets/media/p5r/onphone.webp" class="w-62 md:w-92" alt="onphone" width="256"
                height="256">
        </div>
        <div v-if="success" v-gsap.whenVisible.once.from='{ autoAlpha: 0, y: 45, duration: 1 }'
            class="absolute top-0 left-0 w-full z-1 mt-24 flex items-center justify-center flex-col px-4">
            <Magnet :magnet-strength="9">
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
            </Magnet>
        </div>
        <div v-else v-gsap.whenVisible.once.from='{ autoAlpha: 0, y: 45, duration: 1 }'
            class="absolute top-0 left-0 w-full z-1 mt-24 flex items-center justify-center flex-col px-4">
            <Magnet :magnet-strength="9">
                <div class="bg-white p-2 relative rounded-md">
                    <div class="bg-[#b92127] p-6 px-8 flex flex-col gap-6 rounded-md">
                        <div class="flex items-center gap-3">
                            <img src="https://instagram.fhdy3-1.fna.fbcdn.net/v/t51.2885-19/442416129_761122539525587_666185256823914693_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=104&ccb=7-5&_nc_sid=f7ccc5&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=eKTCWkmAthEQ7kNvwFi7tuE&_nc_oc=Ado6wfbbN9m67AB2P-QSGA8mJ6uVLVxLXariOUtR7-vcQMt3IAm4gnQisryJRU8ntN996lCJt5SPgkJ--qROXIDm&_nc_zt=24&_nc_ht=instagram.fhdy3-1.fna&_nc_ss=7b6a8&oh=00_AQLwI1yyEw-PIQXCjwK3puZchfQijsqpqg3S7o8W-qBWOA&oe=6AA97B8F"
                                alt="Profile" loading="eager" class="rounded-full" width="62" height="62">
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
            </Magnet>
        </div>
    </div>
</template>