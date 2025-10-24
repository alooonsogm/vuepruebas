<template>
    <div>
        <h1>Estamos en el component de {{nombre}}</h1>
        <p>Cancion favorita: {{cancionfav}}</p>
        <p>Cantante favorito: {{cantantefav}}</p>
        <p>Genero favorito: {{generofav}}</p>
    </div>
</template>

<script>
    export default {
        name: "MusicaComponent",
        data(){
            return{
                nombre: "Musica",
                cancionfav: "Buenas noches",
                cantantefav: "Quevedo",
                generofav: "Regueton"
            }
        }
    }
</script>

<style>
    @import './../assets/css/style.css'
</style>