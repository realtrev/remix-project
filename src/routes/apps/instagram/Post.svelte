<script lang="ts">
    import Send from '@lucide/svelte/icons/send';
    import Heart from '@lucide/svelte/icons/heart';
    import MessageCircle from '@lucide/svelte/icons/message-circle';

    let { username, message, caption = "", time = "1 hour ago", class: info = "bg-red-400" }: {
      username: string,
      message: string,
      caption?: string,
      time?: string,
      class?: string
    } = $props();
</script>

<div class="w-full flex flex-col shrink-0">
    <div class="flex items-center mx-3 py-3">
        <p class="font-bold">
            {username}
        </p>
    </div>
    <div style="height: 400px;" class={`${info} w-full h-64 flex flex-col items-center justify-center`}>
        <h1 class="text-3xl font-bold text-white text-center m-4 drop-shadow-lg">
            {message}
        </h1>
    </div>
    <div class="px-3 py-3 flex gap-3">
        <Heart />
        <MessageCircle />
        <Send />
    </div>
    {#if caption}
        <div class="px-3">
            <p class="text-sm text-black">
                <span class="font-bold">{username}</span> {caption}
            </p>
        </div>
    {/if}
    <p class="text-xs mx-3 text-gray-500">{time}</p>
</div>
