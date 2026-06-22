<script>

    const {login} = $props()

    // svelte-ignore non_reactive_update
    let email = "" ,
        password = ""

        
    let showEmailWarn = $state(false),
        showPassWarn = $state(false)



    const handleLogin = () => {
        showEmailWarn = true
        if (!email || !password ) {
            console.log("ssslimit")
        }
    }


</script>



<form onsubmit={handleLogin}>
    <label for="email-input">Email <br>
    <input id="email-input" bind:value={email} type="email">
    </label>
    {#if showEmailWarn}
        <div>d</div>
    {/if}
    <br>

    <label for="pass-input">Password <br>
    <input id="pass-input" bind:value={password} type="password">
    </label>
    <br>
    
    <button >Login</button>
</form>


<style>

form {
    justify-content: center;
    align-items: center;
    border: 1px solid black;
    width: 20%;
    height: 40vh;
    display: flex;
    flex-direction: column;
}

</style>