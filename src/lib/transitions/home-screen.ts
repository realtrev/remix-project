import { onNavigate } from "$app/navigation";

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
        const transitionType = toPath === "/" && fromPath && fromPath !== "/"
            ? "lock-screen-enter"
            : fromPath === "/" && toPath === "/home"
                ? "lock-screen-exit"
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

            const clearTransitionType = () => root.classList.remove(transitionType);
            transition.finished.then(clearTransitionType, clearTransitionType);
        });
    });
}
