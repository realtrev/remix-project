<script lang="ts">
    import { goto } from "$app/navigation";
    import InfoBar from "#lib/components/InfoBar.svelte";

    let time: string = $state("");
    let date: string = $state("");

    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    function updateTimeLoop() {
        let now = new Date();
        time = `${now.getHours() > 12 ? now.getHours() % 12 : now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;
        date = `${weekdays[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()}`
        setTimeout(updateTimeLoop, 1000);
    }

    updateTimeLoop();
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" />
</svelte:head>

<section class="select-none cursor-pointer" onclick={() => goto("/home")}>
    <div class="bg-image">
        <enhanced:img class="wallpaper select-none" src="#lib/images/wallpaper2.png" alt="Wallpaper" />
    </div>
    <div class="mt-20 flex flex-col items-center text-white">
        <p class="font-semibold text-lg">
            {date}
        </p>
       	<p class="clock opacity-100" style="line-height: 0.9;">
       	    {time}
       	</p>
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

	.clock {
	    font-size: 112px;
		font-weight: 350;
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
