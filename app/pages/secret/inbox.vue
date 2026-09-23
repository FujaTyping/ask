<script setup lang="ts">
import axios from 'axios';
import { baseAPI } from '../../config.json';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime'
dayjs.extend(relativeTime);

interface listofQNA {
    message: string;
    created_date: Date
}

const username = ref('')
const password = ref('')
const loading = ref(false)
const havePerms = ref(false)
const listOfQuestion = ref([])
const open = ref(false)
const linkImage = ref('')

const tryUnlockMe = async () => {
    if (!username.value || !password.value) return
    loading.value = true

    try {
        const res = await axios.get(`${baseAPI}/users/authorize`, {
            headers: {
                username: username.value,
                password: password.value
            }
        })

        const question = await axios.get(`${baseAPI}/question/getAll`)
        listOfQuestion.value = question.data
        havePerms.value = true
    } catch (e) {
        console.error(e)
    } finally {
        loading.value = false
    }
}

const shareStory = (message: string) => {
    linkImage.value = `${baseAPI}/question/shareStory?message=${message}`
    open.value = true
}
</script>

<template>
    <div class="mb-8">
        <div v-if="havePerms" v-gsap.whenVisible.once.from='{ autoAlpha: 0, y: 45, duration: 1 }'
            class="mt-24 flex flex-col gap-6 px-4">
            <center>
                <h1 class="font-bold text-5xl md:text-6xl">Inbox</h1>
                <p class="mt-2 text-sm md:text-base">Click to view template image for sharing</p>
            </center>
            <div class="max-w-5xl mx-auto w-full">
                <div v-if="listOfQuestion.length > 0" class="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="bg-white p-4 px-6 rounded-md flex flex-col place-content-between gap-2 w-full h-full cursor-pointer"
                        v-for="item in listOfQuestion as listofQNA[]" @click="shareStory(item.message)">
                        <h2 class="font-semibold">{{ item.message }}</h2>
                        <p>{{ dayjs().to(item.created_date) }}</p>
                    </div>
                </div>
                <p v-else class="text-center text-white">No message to display!</p>
            </div>
        </div>
        <div v-else v-gsap.whenVisible.once.from='{ autoAlpha: 0, y: 45, duration: 1 }'
            class="top-0 left-0 w-full z-1 mt-24 flex items-center justify-center flex-col px-4">
            <div class="bg-white p-2 relative rounded-md">
                <div class="bg-[#b92127] p-6 px-8 flex flex-col gap-6 rounded-md text-white">
                    <h1 class="font-bold text-4xl text-center">Shhhh!</h1>
                    <p class="-mt-4">This page is password protected!</p>
                    <div class="flex flex-col gap-3">
                        <input v-model="username" class="input-white" type="text" placeholder="username">
                        <input v-model="password" class="input-white" type="password" placeholder="password">
                    </div>
                    <button @click="tryUnlockMe" class="button-white flex items-center justify-center">
                        <UIcon v-if="loading" name="i-lucide-loader-circle" class="size-5 animate-spin" />
                        <span v-else>Try to unlock</span>
                    </button>
                </div>
            </div>
        </div>
        <UModal scrollable v-model:open="open">
            <template #content>
                <ULink href="https://www.instagram.com" target="_blank">
                    <img :src="linkImage" alt="shareTemplate" class="rounded-md" />
                </ULink>
            </template>
        </UModal>
    </div>
</template>