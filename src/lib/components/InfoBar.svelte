<script lang="ts">
    import { goto } from "$app/navigation";

    const whiteBackgroundApps = ["/apps/instagram", "/apps/notes", "/apps/settings", "/off"];
    function inDarkModeApp(currentPage: string) {
      return whiteBackgroundApps.map((e) => currentPage.startsWith(e)).includes(true)
    }

    let { currentPage } = $props();

    let time = $state("");
    let textColor = $state("text-white");


    function updateTimeLoop() {
        let now = new Date();
        time = `${now.getHours() > 12 ? now.getHours() % 12 : now.getHours()}:${now.getMinutes().toString().padStart(2, "0")}`;
        setTimeout(updateTimeLoop, 1000);
    }
    updateTimeLoop();

    $effect(() => {
      console.log(currentPage);
      if (inDarkModeApp(currentPage)) {
        textColor = "text-black";
      } else {
        textColor = "text-white";
      }
    });
</script>

<div class="hover:cursor-grab select-none info-bar w-full flex items-center justify-between h-14 absolute z-20" onclick={() => { if (currentPage != "/off") goto("/")}}>
    <div style="width: 120px" class="pl-6 flex justify-center">
        <p class={`${textColor} font-semibold transition-all`}>
            {time}
        </p>
    </div>
    <div class="bg-black h-10 rounded-full" style="width: 150px">
    </div>
    <div style="width: 120px" class="flex justify-center pr-4">
        {#if currentPage === "/off"}
        {:else if inDarkModeApp(currentPage)}
            <enhanced:img class="info select-none w-auto h-3.5 aspect-auto" src="#lib/images/info.png" alt="Info" />
        {:else}
            <enhanced:img class="info select-none w-auto h-3.5 aspect-auto" src="#lib/images/info_white.png" alt="Info" />
        {/if}
    </div>
</div>
