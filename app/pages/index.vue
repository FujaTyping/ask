<template>
    <div class="h-screen w-full">
        <PixelBlast color="white" />
        <div
            class="absolute flex flex-col z-1 items-center justify-center gap-18 top-[50%] left-[50%] text-center -translate-1/2">
            <div class="flex flex-col items-center justify-center">
                <h1 class="font-bold text-6xl md:text-8xl">
                    Ask<br />
                    Siraphop
                </h1>
                <StrokeText text="Anything" class="-mt-8 md:-mt-4" :fill-delay="0" stroke-color="#fff" :font-size="110" />
            </div>
            <div class="flex flex-col items-center justify-center gap-4">
                <ULink to="/send">
                    <button class="text-md md:text-lg button-white">
                        Send a message
                    </button>
                </ULink>
                <p class="text-white">* As anonymous</p>
            </div>
        </div>
        <img v-gsap.to='{ rotate: 35,duration: 1.5 }' src="~/assets/media/p5r/question-mark.png" class="absolute top-30 md:top-50 left-10 md:left-50 z-1 w-14 md:-20 h-14 md:h-20" width="64" height="64" alt="question" loading="eager">
        <img loading="eager" src="~/assets/media/p5r/siting.webp" alt="siting"
            class="absolute bottom-0 right-0 w-[250px] md:w-[450px]" width="512" height="512">
    </div>
</template>