<script lang="ts">
    import App from "#lib/components/App.svelte";
    import LabeledApp from "#lib/components/LabeledApp.svelte";
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" />
</svelte:head>

<section class="select-none">
    <div class="bg-image">
        <enhanced:img class="wallpaper select-none opacity-80" src="#lib/images/wallpaper.jpg" alt="Wallpaper" />
    </div>
    <div class="w-full justify-between flex flex-col h-full">
        <div class="grid gap-x-8 gap-y-6 grid-cols-4 w-full mt-24 px-6">
            <LabeledApp label="Instagram" link="/apps/instagram" icon="instagram.png" />
            <LabeledApp label="YouTube" link="/apps/youtube" icon="youtube.png" />
            <LabeledApp label="Camera" link="/apps/camera" />
            <LabeledApp label="Notes" link="/apps/notes" />

            <LabeledApp label="Slides" link="/apps/slides" />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Giggles" link="https://googlegiggles.com" />
            <LabeledApp label="Settings" link="/apps/settings" />

            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />

            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />

            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
        </div>
        <div class="w-full p-2 flex items-center justify-center">
            <div class="gradient-border grid gap-x-8 grid-cols-4 w-full bg-white/40 py-6 px-4" style="border-radius: 45px;">
                <App link="/apps/settings" />
                <App link="/apps/settings" />
                <App link="/apps/settings" />
                <App link="/apps/settings" />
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

	.bg-image {
        width: 100%;
		height: 100%;
		z-index: -50;
		position: absolute;
		overflow: hidden;
		background-color: #111111;
	}

	.wallpaper {
	    width: 100%;
		height: 100%;
		object-fit: fill;
		user-select: none;
        filter: blur(24px);
        transform: scale(1.08);
	}
</style>
