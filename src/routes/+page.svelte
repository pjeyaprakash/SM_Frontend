<script>
	import { api } from "$lib/api/protobuf-http-client";
    import LoginForm from "$lib/components/login/LoginForm.svelte";
	import { customer } from "../proto";



    const login = async (email="", password="") => {
        console.log("llllll", email)
        console.log("llllll", password)
        // const a = await api.get('/customer/10/0', customer.CustomerList)
        // console.log(a)
        
    }

</script>


<div>
    <LoginForm login={login} />
</div>


<style>

div {
    background: linear-gradient( 45deg, rgb(248, 175, 255), rgb(255, 252, 231));
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}    
</style>