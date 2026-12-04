<script lang="ts">
    import { goto } from "$app/navigation";
    import ChevronRight from '@lucide/svelte/icons/chevron-right';

    let {link, label} = $props();
</script>

<div onclick={() => goto("/apps/settings/" + link)} class="not-first:border-t border-gray-200 py-2 flex items-center justify-between hover:cursor-pointer">
    <h1 class="text-base font-normal">{label}</h1>
    <ChevronRight class="w-5 h-5 text-gray-400" />
</div>
