<script lang="ts">
    import { goto } from "$app/navigation";

    let { currentPage } = $props();

    let time = $state("");

    function updateTimeLoop() {
        let now = new Date();
        time = `${now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;
        setTimeout(updateTimeLoop, 1000);
    }
    updateTimeLoop();
</script>

<div class="info-bar w-full flex items-center justify-center h-14 absolute" onclick={() => {
  if (currentPage === "/home") goto("/");
}}>
    <div class="bg-black h-10 rounded-full" style="width: 150px">
    </div>
</div>
