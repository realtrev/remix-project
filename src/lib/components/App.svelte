<script lang="ts">
    import { getScreenTimeState } from "#lib/screen-time.svelte.ts";
    import { goto } from "$app/navigation";
    import { setAppTransitionOrigin } from "../transitions/home-screen";

    let { link, icon = "settings.png", timeLimited = false}: {link: string, icon?: string, timeLimited?: boolean} = $props();

    const screenTimeState = getScreenTimeState();

    function go(link: string, event: MouseEvent) {
      if(timeLimited && screenTimeState.isScreenTimeLimited) {
          goto("/apps/timelimit");
          return;
      }

      if (link.startsWith("http")) {
        window.location = link;
      } else {
        const target = event.currentTarget;
        const phoneScreen = target instanceof HTMLElement ? target.closest<HTMLElement>(".phone-inside") : null;
        setAppTransitionOrigin(event, phoneScreen);
        goto(link);
      }
    }

</script>

<button class="overflow-hidden border-opacity gradient-border w-16 h-16 rounded-2xl bg-white drop-shadow-lg transition-all ease-in-out hover:scale-105 hover:cursor-pointer" onclick={(event) => go(link, event)}>
    <div class="image w-full h-full">
        {#if screenTimeState.isScreenTimeLimited && timeLimited}
            <img class="w-full h-full brightness-50" src={`/${icon}`} alt="Icon" />
        {:else}
            <img class="w-full h-full" src={`/${icon}`} alt="Icon" />
        {/if}
    </div>
</button>
