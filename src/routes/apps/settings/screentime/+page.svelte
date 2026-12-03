<script>
    import { goto } from '$app/navigation';
    import ChevronLeft from '@lucide/svelte/icons/chevron-left';
    import { getScreenTimeState, toggleScreenTimeLimits } from '#lib/screen-time.svelte.ts';

    const screenTimeState = getScreenTimeState();
</script>

<section class="select-none bg-gray-100">
    <div class="w-full overflow-y-scroll max-h-full min-h-full">
        <div class="py-16 px-3">
            <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 gradient-border transition-all hover:scale-110 drop-shadow-sm" onclick={() => goto("/apps/settings")}>
                <ChevronLeft class="-translate-x-0.25 text-gray-800" />
            </div>
            <h1 class="text-3xl font-bold mt-3">Screen Time</h1>
            <button type="button" class="flex w-full flex-col rounded-full overflow-hidden px-6 mt-3 bg-gray-50 text-blue-600 gradient-border py-3 hover:cursor-pointer" onclick={() => toggleScreenTimeLimits(screenTimeState)}>
                <div class="w-full text-left">
                    {screenTimeState.isScreenTimeLimited ? "Disable screen time limits" : "Enable screen time limits"}
                </div>
            </button>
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
</style>
