<script>
    import Entry from "./Entry.svelte";
</script>

<section class="select-none bg-gray-100">
    <div class="w-full overflow-y-scroll max-h-full min-h-full">
        <div class="py-16 px-3">
            <h1 class="text-3xl font-bold">Settings</h1>
            <div class="flex flex-col rounded-xl overflow-hidden px-3 mt-3 bg-gray-50 gradient-border py-1 drop-shadow-sm">
                <Entry label="WiFi" link="" />
                <Entry label="Bluetooth" link="" />
                <Entry label="Cellular" link="" />
                <Entry label="Hotspot" link="" />
                <Entry label="Battery" link="" />
            </div>
            <div class="flex flex-col rounded-xl overflow-hidden px-3 mt-6 bg-gray-50 gradient-border py-1 drop-shadow-sm">
                <Entry label="General" link="general" />
                <Entry label="Accessibility" link="" />
                <Entry label="Appearance" link="" />
                <Entry label="Camera" link="" />
            </div>
            <div class="flex flex-col rounded-xl overflow-hidden px-3 mt-6 bg-gray-50 gradient-border py-1 drop-shadow-sm">
                <Entry label="Notifications" link="" />
                <Entry label="Focus" link="" />
                <Entry label="Screen Time" link="screentime" />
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
