<script lang="ts">
	import type { LayoutProps } from './$types';
    import "../app.css";
	import './layout.css';
    import '#lib/transitions/home-screen.css';
    import InfoBar from '#lib/components/InfoBar.svelte';
    import HomeBar from '#lib/components/HomeBar.svelte';
    import { afterNavigate } from '$app/navigation';
    import { registerHomeScreenTransition } from '../lib/transitions/home-screen';
    import { setScreenTimeState } from '../lib/screen-time.svelte';

	let { children }: LayoutProps = $props();
	let currentPage = $state("/");
    let screenTimeState = $state({ isScreenTimeLimited: false });
    setScreenTimeState(screenTimeState);
    registerHomeScreenTransition();
    afterNavigate(((p) => {
      currentPage = p?.to?.route?.id ?? "/";
    }));
</script>

<svelte:head>
	<title>Remix Project</title>
</svelte:head>

<div class="app">
    <div class="bg">
        <enhanced:img class="welcome-image select-none" src="#lib/images/desk.jpg" alt="Desk" />
    </div>
    <div class="phone-border">
        <div class="phone-inside">
           	<main class="phone-contents">
                <InfoBar {currentPage} />
        		{@render children()}
                <HomeBar {currentPage} />
        	</main>
        </div>
    </div>
</div>

<style>
    .phone-contents {
        position: relative;
    }

    main {
        width: 100%;
        height: 100%;
    }

    .phone-border {
        width: 432px;
        height: 900px;
        border-radius: 70px;
        background-color: black;
        z-index: 20;
        display: flex;
        box-shadow: 20px 20px 50px 10px #00000099;
    }

    .phone-inside {
        width: 100%;
        border-radius: 58px;
        /*background-color: white;*/
        z-index: 20;
        margin: 12px;
        overflow: hidden;
    }

	.app {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
	}

	.welcome-image {
	    width: 100%;
		height: 100%;
		object-fit: fill;
		opacity: 80%;
		user-select: none;
	}

	.bg {
	    width: 100vw;
		height: 100vh;
		position: absolute;
		overflow: hidden;
		background-color: #111111;
	}

</style>
