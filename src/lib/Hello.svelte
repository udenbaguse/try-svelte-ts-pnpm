<script lang='ts'>

    import Logo from './Logo.svelte'
    const name :string = "Syam"

    const content :string = "<h2>Hello World</h2>"

</script>

<style>
    h1 > span {
        color: skyblue;
    }
</style>

<h1>Hello <span>{name}</span></h1>
<Logo />
{@html content}