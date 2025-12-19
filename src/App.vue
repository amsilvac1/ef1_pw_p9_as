<template>
  <div class="principal">
    <candidatosview />
  </div>
</template>

<script>
import candidatosview from '@/views/candidatosView.vue'
export default {
  components: {
    candidatosview,
  },
}
</script>

<style>
.principal {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
</style>
