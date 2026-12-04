<script lang="ts">
    import App from "#lib/components/App.svelte";
    import LabeledApp from "#lib/components/LabeledApp.svelte";
</script>

<section class="select-none">
    <div class="bg-image">
        <enhanced:img class="wallpaper select-none opacity-80" src="#lib/images/wallpaper.jpg" alt="Wallpaper" />
    </div>
    <div class="w-full justify-between flex flex-col h-full">
        <div class="grid gap-x-8 gap-y-6 grid-cols-4 w-full mt-24 px-6">
            <LabeledApp label="Instagram" link="/apps/instagram" icon="instagram.png" timeLimited />
            <LabeledApp label="YouTube" link="/apps/youtube" icon="youtube.png" timeLimited />
            <LabeledApp label="Notes" link="/apps/notes" icon="notes.png" />
            <LabeledApp label="Docs" link="/apps/docs" icon="docs.png" />

            <LabeledApp label="Slides" link="/apps/slides" icon="slides.png" />
            <LabeledApp label="Music" link="/apps/music" icon="music.png" />
            <LabeledApp label="Giggles" icon="giggles.jpg" link="/apps/aaa" timeLimited />
            <LabeledApp label="Chrome" link="/apps/chrome" icon="chrome.png" />
            <LabeledApp label="John" link="/apps/john" icon="jpork.jpg" timeLimited />
            <LabeledApp label="Fruit Ninja" link="/apps/ninja" icon="fruit ninja.png" timeLimited />
            <LabeledApp label="Settings" link="/apps/settings" />
            <LabeledApp label="Maps" link="/apps/googmaps" icon="googmaps.jpg" />
            <LabeledApp label="Tasks" link="/apps/googtasks" icon="googtasks.png" />
            <LabeledApp label="TikTok" link="/apps/tiktok" icon="tiktok.png" timeLimited />
        </div>
        <div class="w-full p-2 flex items-center justify-center">
            <div class="gradient-border flex gap-x-8 justify-center items-center grid-cols-4 w-full bg-white/40 py-6 px-4" style="border-radius: 45px;">
                <App link="/apps/spotify" icon="spotify.jpg" />
                <App link="/apps/camera" icon="camera.png" />
                <App link="/apps/nyt" icon="gmail.png" />
                <App link="/apps/firefox" icon="firefox.png" />
                <!-- <App link="/apps/settings" /> -->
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
