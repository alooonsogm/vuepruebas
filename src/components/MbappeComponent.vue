<template>
    <div>
        <h1>Soy {{nombre}} y tengo {{edad}} años</h1>
        <h2>Juego en el {{equipo}}</h2>
        <img src="./../assets/images/mbappe.png"/>
    </div>
</template>

<script>
    export default {
        name: "MbappeComponent",
        data(){
            return {
                nombre: "Mbappe",
                edad: 27,
                equipo: "Real de Madrid"
            }
        }
    }
</script>

<style>
    @import './../assets/css/style.css'
</style>