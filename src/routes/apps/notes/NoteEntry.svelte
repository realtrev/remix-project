<script lang="ts">
    import { goto } from "$app/navigation";

    let { title, contents, id }: {
            title: string,
            id: string,
            contents: string,
    } = $props();
</script>

<div onclick={() => goto("/apps/notes/" + id)} class="not-first:border-t border-gray-200 py-2">
    <h1 class="text-base font-bold">{title}</h1>
    <p class="text-sm line-clamp-1 w-full text-gray-500">{contents || "No additional text"}</p>
</div>
