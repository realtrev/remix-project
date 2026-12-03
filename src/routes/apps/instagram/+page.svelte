<script>
    import Post from "./Post.svelte";

</script>
<section class="bg-white select-none">
    <div class="w-full overflow-y-scroll max-h-full min-h-full">
        <div class="py-16">
            <Post
                class="bg-linear-to-r from-orange-700 to-yellow-400"
                message="Here's what I learned through my research on social media's manipulative techniques"
                username="trevor"
                time="2 days ago"
                caption="i've had so much trouble focusing recently with my phone nearby, so i began to wonder what i could do about it"
            />
            <Post
                class="bg-linear-to-tr from-blue-700 to-blue-400"
                message="1. Set time limits and turn off notifications"
                username="trevor"
                time="1 day ago"
                caption="here's one of the most useful tips my research found. this one has been rlly helpful for maintaining focus"
            />
            <Post
                class="bg-linear-to-tl from-green-600 to-teal-400"
                message="2. Setting multiple task reminders helps you stay focused and motivated"
                username="trevor"
                time="16 hours ago"
                caption="notifications are a great way to take a problem with your phone and turn it into something helpful. make notifications help you instead of wasting your time"
            />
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
