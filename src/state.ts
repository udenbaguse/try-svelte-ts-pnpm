import { mount } from "svelte";
import State from "./lib/State.svelte";

const app = mount(State, {
  target: document.getElementById("app")!,
});

export default app;
