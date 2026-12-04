<script lang="ts">
    import type { PageProps } from "./$types";
    import { Note } from "#lib/notes.ts";
    import { goto } from "$app/navigation";
    import ChevronLeft from '@lucide/svelte/icons/chevron-left';

    let { params }: PageProps = $props();
    let note = $derived(Note.getNote(params.noteId));
</script>
<section class="bg-white select-none">
    <div class="w-full overflow-y-scroll max-h-full min-h-full">
        <div class="py-16 px-3">
            <div class="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 gradient-border transition-all hover:scale-110" onclick={() => goto("/apps/notes")}>
                <ChevronLeft class="-translate-x-0.25 text-gray-800" />
            </div>
            {#if note}
                <h1 class="text-3xl font-bold mt-3">{note.title}</h1>
                {#each note.content.split("\n") as pText}
                    <p class="text-gray-700 leading-5 mt-2 whitespace-pre-wrap mb-3">{pText}</p>
                {/each}
            {:else}
                <h1 class="text-3xl font-bold mt-3">Note not found</h1>
            {/if}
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
