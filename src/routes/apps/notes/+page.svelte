<script>
    import NoteEntry from "./NoteEntry.svelte";

    import { Note } from "#lib/notes.ts";

</script>
<section class="select-none bg-gray-100">
    <div class="w-full overflow-y-scroll max-h-full min-h-full">
        <div class="py-16 px-3">
            <h1 class="text-3xl font-bold">Notes</h1>
            <div class="flex flex-col rounded-xl overflow-hidden px-6 mt-3 bg-gray-50 gradient-border py-1 drop-shadow-sm">
                {#each Note.getAllNotes() as note}
                    <NoteEntry title={note.title} contents={note.content} id={note.id} />
                {/each}
            </div>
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
