<template>
    <div class="h-screen w-full">
        <PixelBlast color="white" />
        <div
            class="absolute flex flex-col z-1 items-center justify-center gap-18 top-[50%] left-[50%] text-center -translate-1/2">
            <h1 class="font-bold text-6xl md:text-8xl">
                Ask<br />
                Siraphop<br />
                Anything
            </h1>
            <div class="flex flex-col items-center justify-center gap-4">
                <ULink to="/send">
                    <button class="text-md md:text-lg button-white">
                        Send a message
                    </button>
                </ULink>
                <p class="text-white">* As anonymous</p>
            </div>
        </div>
    </div>
</template>