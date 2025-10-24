<template>
    <div>
        <h1>Estoy en {{nombre}}</h1>
        <img src="./../assets/images/home.png"/>
    </div>
</template>

<script>
    export default {
        name: "HomeComponent",
        data(){
            return {
                nombre: "Casa",
            }
        }
    }
</script>

<style>
    @import './../assets/css/style.css'
</style>