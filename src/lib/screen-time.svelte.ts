import { createContext } from "svelte";

export type ScreenTimeState = {
    isScreenTimeLimited: boolean;
};

export const [getScreenTimeState, setScreenTimeState] = createContext<ScreenTimeState>();

export function toggleScreenTimeLimits(state: ScreenTimeState) {
    state.isScreenTimeLimited = !state.isScreenTimeLimited;
}
