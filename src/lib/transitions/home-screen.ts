import { onNavigate } from "$app/navigation";

export function setAppTransitionOrigin(event: MouseEvent, phoneScreen: HTMLElement | null) {
    const root = document.documentElement;
    const bounds = phoneScreen?.getBoundingClientRect();
    const hasPointerPosition = event.detail > 0 && bounds && bounds.width > 0 && bounds.height > 0;
    const x = hasPointerPosition
        ? Math.min(100, Math.max(0, ((event.clientX - bounds.left) / bounds.width) * 100))
        : 50;
    const y = hasPointerPosition
        ? Math.min(100, Math.max(0, ((event.clientY - bounds.top) / bounds.height) * 100))
        : 50;

    root.style.setProperty("--app-transition-origin", `${x}% ${y}%`);
}

export function registerHomeScreenTransition() {
    onNavigate((navigation) => {
        const fromPath = navigation.from?.url.pathname;
        const toPath = navigation.to?.url.pathname;
        const fromApp = fromPath === "/apps" || fromPath?.startsWith("/apps/") === true;
        const toApp = toPath === "/apps" || toPath?.startsWith("/apps/") === true;
        const fromNotes = fromPath === "/apps/notes";
        const toNotes = toPath === "/apps/notes";
        const fromNote = /^\/apps\/notes\/[^/]+\/?$/.test(fromPath ?? "");
        const toNote = /^\/apps\/notes\/[^/]+\/?$/.test(toPath ?? "");
        const fromSettings = fromPath === "/apps/settings";
        const toSettings = toPath === "/apps/settings";
        const fromSettingsPage = /^\/apps\/settings\/(general|screentime)\/?$/.test(fromPath ?? "");
        const toSettingsPage = /^\/apps\/settings\/(general|screentime)\/?$/.test(toPath ?? "");
        const transitionType = toPath === "/" && fromPath && fromPath !== "/"
            ? "lock-screen-enter"
            : fromPath === "/" && toPath === "/home"
                ? "lock-screen-exit"
                : fromSettings && toSettingsPage
                    ? "settings-page-enter"
                    : fromSettingsPage && toSettings
                        ? "settings-page-exit"
                : fromNotes && toNote
                    ? "note-screen-enter"
                    : fromNote && toNotes
                        ? "note-screen-exit"
                : toPath === "/home" && fromApp
                    ? "home-screen-exit"
                    : fromPath === "/home" && toApp
                        ? "app-screen-enter"
                        : null;

        if (!transitionType || !document.startViewTransition) return;

        const root = document.documentElement;
        root.classList.add(transitionType);
        return new Promise<void>((resolve) => {
            const transition = document.startViewTransition(async () => {
                resolve();
                await navigation.complete;
            });

            const clearTransitionType = () => {
                root.classList.remove(transitionType);
                if (transitionType === "app-screen-enter") {
                    root.style.removeProperty("--app-transition-origin");
                }
            };
            transition.finished.then(clearTransitionType, clearTransitionType);
        });
    });
}
