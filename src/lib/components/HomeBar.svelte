<script>
    import { goto } from "$app/navigation";

    let { currentPage } = $props();
</script>
{#if currentPage !== "/home" && currentPage !== "/off"}
    <div class="w-full h-5 cursor-grab -translate-y-full flex items-center justify-center z-100" onclick={() => {
    console.log(currentPage);
    if (currentPage !== "/home") {
        goto("/home");
    }
    }}>
        <div class="absolute align-bottom bg-gray-500 opacity-75 rounded-full" style="width: 130px; height: 6px;"></div>
    </div>
{/if}
