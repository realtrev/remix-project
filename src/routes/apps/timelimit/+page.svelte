<script>
    import { goto } from "$app/navigation";
    import Hourglass from '@lucide/svelte/icons/hourglass';
</script>
<section class="select-none">
    <div class="bg-image">
        <enhanced:img class="bg-linear-to-tr from-slate-800 to-gray-700 wallpaper select-none opacity-30 -z-20" src="#lib/images/wallpaper.jpg" alt="Wallpaper" />
    </div>
    <div class="w-full overflow-y-scroll max-h-full min-h-full flex flex-col items-center justify-between">
        <div class="w-full grow flex flex-col items-center justify-center">
            <Hourglass class="text-blue-500 w-24 h-24 z-20" />
            <p class="text-white font-bold text-lg mt-3 z-30">Screen Time</p>
            <p class="text-white opacity-65 text-lg text-center leading-6 mt-1" style="width: 250px;">You've reached your time limit for this app.</p>
        </div>
        <div class="w-full flex flex-col items-center justify-center my-20">
            <button class="cursor-pointer bg-blue-500 h-12 rounded-full text-white font-semibold px-20 shrink-0 hover:scale-105 transition-all drop-shadow-lg w-min" onclick={() => goto("/home")}>OK</button>
        </div>
    </div>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex-grow: 1;
		flex: 0.6;
		width: 100%;
		height: 100%;
	}

	.bg-image {
        width: 100%;
		height: 100%;
		z-index: 0;
		position: absolute;
		overflow: hidden;
		background-color: #111111;
	}

	.wallpaper {
	    width: 100%;
		height: 100%;
		object-fit: fill;
		user-select: none;
        filter: blur(48px);
        transform: scale(1.08);
	}
</style>
