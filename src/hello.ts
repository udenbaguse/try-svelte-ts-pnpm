import { mount } from "svelte";
import './app.css'
import Hola from './lib/Hello.svelte'

const app = mount(Hola ,{
    target: document.getElementById('app')!
})

export default app