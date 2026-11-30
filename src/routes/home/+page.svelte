<script lang="ts">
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
    <div class="absolute w-full h-full -z-20 backdrop-blur-xl" style="border-radius: 58px;">

    </div>
    <div class="w-full">
        <div class="grid gap-x-8 gap-y-6 grid-cols-4 w-full mt-24 px-6">
            <LabeledApp label="Instagram" link="/apps/instagram" />
            <LabeledApp label="YouTube" link="/apps/youtube" />
            <LabeledApp label="Camera" link="/apps/camera" />
            <LabeledApp label="Notes" link="/apps/notes" />

            <LabeledApp label="Slides" link="/apps/slides" />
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
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Settings" link="/apps/settings" />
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
	}
</style>
