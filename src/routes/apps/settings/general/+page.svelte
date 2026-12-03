<script>
    import { goto } from '$app/navigation';
    import ChevronLeft from '@lucide/svelte/icons/chevron-left';
</script>

<section class="select-none bg-gray-100">
    <div class="w-full overflow-y-scroll max-h-full min-h-full">
        <div class="py-16 px-3">
            <div class="flex items-center justify-center w-12 h-12 rounded-full bg-white gradient-border transition-all hover:scale-110" onclick={() => goto("/apps/settings")}>
                <ChevronLeft class="-translate-x-0.25 text-gray-800" />
            </div>
            <h1 class="text-3xl font-bold mt-3">General</h1>
            <div class="flex flex-col rounded-full overflow-hidden px-6 mt-3 bg-gray-50 text-blue-600 gradient-border py-3 hover:cursor-pointer" onclick={() => goto("/off")}>
                <div>
                    Shut down
                </div>
            </div>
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
