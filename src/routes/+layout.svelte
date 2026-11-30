<script lang="ts">
	import type { LayoutProps } from './$types';
	import './layout.css';

	let { children }: LayoutProps = $props();
</script>

<div class="app">
    <div class="bg">
        <enhanced:img class="welcome-image" src="#lib/images/desk.jpg" alt="Desk" />
    </div>
    <div class="phone-border">
        <div class="phone-inside">
           	<main>
        		{@render children()}
        	</main>
        </div>
    </div>
</div>

<style>
    .phone-border {
        width: 450px;
        height: 900px;
        border-radius: 70px;
        background-color: black;
        z-index: 20;
        display: flex;
        margin: 10px;
        box-shadow: 20px 20px 50px 10px #00000099;
    }

    .phone-inside {
        width: 100%;
        border-radius: 60px;
        background-color: white;
        z-index: 20;
        margin: 10px;
        overflow-x: hidden;
        overflow-y: scroll;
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
