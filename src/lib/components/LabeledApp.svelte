<script>
    import App from "./App.svelte";

    let { label, link, icon = "settings.png" } = $props();

</script>
<div class="w-full h-full flex flex-col items-center justify-center gap-2">
    <App {link} {icon} />
    <p class="drop-shadow-lg text-white text-sm font-medium text-nowrap">
        {label}
    </p>
</div>
