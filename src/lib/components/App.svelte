<script lang="ts">
    import { goto } from "$app/navigation";

    let { link, icon = "none.jpg" }: {link: string, icon: string} = $props();

</script>

<div class="w-16 h-16 rounded-2xl bg-white hover:drop-shadow-lg transition-all ease-in-out hover:scale-105 hover:cursor-pointer" onclick={() => goto(link)}>

</div>
