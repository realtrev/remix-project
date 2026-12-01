<script lang="ts">
    import { goto } from "$app/navigation";

    let { link, icon = "settings.png" }: {link: string, icon?: string} = $props();

    console.log("#lib/images/icons/" + icon);

    function go(link: string) {
      if (link.startsWith("http")) {
        window.location = link;
      } else {
        goto(link);
      }
    }

</script>

<div class="overflow-hidden border-opacity gradient-border w-16 h-16 rounded-2xl bg-white drop-shadow-lg transition-all ease-in-out hover:scale-105 hover:cursor-pointer" onclick={() => go(link)}>
    <div class="image w-full h-full">
        <img class="w-full h-full" src={`/${icon}`} alt="Icon" />
    </div>
</div>
