<script>

    const {login} = $props()


</script>



<form >
    <label for="email-input">Email <br>
    <input id="email-input" type="text">
    </label>
    <br>

    <label for="pass-input">Password <br>
    <input id="pass-input" type="password">
    </label>
    <br>
    
    <button onclick={login}>Login</button>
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