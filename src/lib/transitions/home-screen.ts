import { onNavigate } from "$app/navigation";

export function registerHomeScreenTransition(setCaptureWholePage: (capture: boolean) => void) {
    onNavigate((navigation) => {
        const fromPath = navigation.from?.url.pathname;
        const toPath = navigation.to?.url.pathname;
        const returningHome = toPath === "/home" && (
            fromPath === "/" ||
            fromPath === "/apps" ||
            fromPath?.startsWith("/apps/") === true
        );

        if (!returningHome || !document.startViewTransition) return;

        return new Promise<void>((resolve) => {
            const transition = document.startViewTransition(async () => {
                setCaptureWholePage(true);
                resolve();
                await navigation.complete;
            });

            transition.finished.then(
                () => setCaptureWholePage(false),
                () => setCaptureWholePage(false)
            );
        });
    });
}
