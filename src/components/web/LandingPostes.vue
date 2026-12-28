<script setup>
const productos = [
  { nombre: 'Postes metálicos', detalle: 'Acero galvanizado para alumbrado público.' },
  { nombre: 'Postes de concreto', detalle: 'Para redes de distribución eléctrica.' },
  { nombre: 'Accesorios', detalle: 'Brazos, luminarias LED y pernos de anclaje.' },
]
</script>

<template>
  <div class="landing">
    <header class="barra">
      <span class="marca">PosteLuz</span>
      <RouterLink to="/auth/login" class="btn-login">Iniciar sesión</RouterLink>
    </header>

    <section class="hero">
      <h1>Cotización de postes de luz y accesorios</h1>
      <p>Soluciones de alumbrado para calles, plazas y proyectos eléctricos.</p>
    </section>

    <main class="productos">
      <article v-for="p in productos" :key="p.nombre">
        <h2>{{ p.nombre }}</h2>
        <p>{{ p.detalle }}</p>
      </article>
    </main>

    <footer>PosteLuz, postes de alumbrado y accesorios</footer>
  </div>
</template>

<style scoped>
.landing { min-height: 100vh; display: flex; flex-direction: column;
  background: #f3f6f8; color: #17212b; font-family: system-ui, sans-serif; }
.barra, .hero { background: #12263a; color: #fff; }
.barra { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; }
.marca { font-weight: 800; font-size: 1.4rem; }
button { background: #ffc53d; color: #12263a; border: 0; border-radius: 6px;
  padding: 10px 18px; font: inherit; font-weight: 700; cursor: pointer; }
.hero { padding: 72px 24px; text-align: center; border-bottom: 6px solid #ffc53d; }
.hero h1 { font-size: clamp(2rem, 5vw, 3.2rem); margin: 0 0 16px; }
.hero p { font-size: 1.15rem; margin: 0; }
.productos { flex: 1; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 32px; width: 100%; max-width: 1000px; margin: 0 auto; padding: 48px 24px; box-sizing: border-box; }
footer { text-align: center; padding: 20px; border-top: 1px solid #cfd8df; }
.btn-login { background: #ffc53d; color: #12263a; border-radius: 6px;
  padding: 10px 18px; font-weight: 700; text-decoration: none; }
.btn-login:hover { background: #ffd56b; }
</style>