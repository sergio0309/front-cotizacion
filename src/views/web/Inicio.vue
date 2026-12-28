<script setup>
import LandingPostes from '@/components/web/LandingPostes.vue';

const login = () => { /* router.push('/login') */ }
const cotizar = (datos) => { /* envía los datos a tu API */ }
</script>

<template>
  <LandingPostes @iniciar-sesion="login" @solicitar-cotizacion="cotizar" />
</template>