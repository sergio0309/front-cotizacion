<template>
    <h1>Inicir login</h1>
    {{ errors }}
    <br>
    <label for="">Ingrese correo:</label>
    <input type="email" v-model="credenciales.email">
    {{ errors?.email }}
    <br>
    <label for="">Ingrese contraseña</label>
    <input type="password" v-model="credenciales.password">
    {{ errors?.password }}
    <br>
    <button @click="funIngresar()">Ingresar</button>

    {{ credenciales }}

    {{ respuesta }}
</template>

<script setup>
import { ref } from 'vue';
import authService from '@/services/authService';
import router from '@/router';

const credenciales = ref({email: "", password: ""})
const respuesta = ref();
const errors = ref()

async function funIngresar(){
    try {
        const {data} = await authService.login(credenciales.value);
        respuesta.value = data;
        
        if (data?.access_token) {
            localStorage.setItem("access_token", data.access_token);
            router.push({name: "MiPerfil"})
        };
    } catch (error) {
        console.log(error.response?.data.errors);
        errors.value = error.response?.data.errors;
    }
}

</script>