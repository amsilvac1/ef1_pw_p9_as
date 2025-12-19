<template>
  <div class="primary">
    <candidatos />
  </div>
</template>

<script>
import candidatos from '@/components/candidatos.vue'
export default {
  components: {
    candidatos,
  },
}
</script>

<style>
.primary {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
</style>
