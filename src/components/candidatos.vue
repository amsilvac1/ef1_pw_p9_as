<template>
  <div class="secundary">
    <formulario :arreglo="arrCandidato" />
    <tabla :arreglo="arrCandidato" />
  </div>
</template>

<script>
import formulario from './formulario.vue'
import tabla from './tabla.vue'
export default {
  components: {
    formulario,
    tabla,
  },
  data() {
    return {
      arrCandidato: [],
    }
  },
}
</script>

<style>
.secundary {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
</style>
