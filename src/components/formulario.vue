<template>
  <div class="formulario">
    <div class="fotografia">
      <label for="">Fotografía</label>
      <img v-if="fotografia" :src="fotografia" alt="candidato fotografia" />
    </div>
    <div class="imputs">
      <label for="">Título</label>
      <input type="text" v-model="titulo" />
    </div>
    <div class="imputs">
      <label for="">Nombre</label>
      <input type="text" v-model="nombre" />
    </div>
    <div class="imputs">
      <label for="">Apellido</label>
      <input type="text" v-model="apellido" />
    </div>
    <div class="imputs">
      <label for="">Atributo 5</label>
      <input type="text" v-model="atributo5" />
    </div>
    <div class="imputs">
      <label for="">Atributo 6</label>
      <input type="text" v-model="atributo6" />
    </div>
    <div class="botones">
      <button @click="buscarCandidato()">Buscar</button>
      <button @click="agregarCandidato()">agregar</button>
    </div>
  </div>
</template>

<script>
import { API } from '@/clients/clientsAPI'
export default {
  data() {
    return {
      fotografia: null,
      titulo: null,
      nombre: null,
      apellido: null,
      atributo5: null,
      atributo6: null,
    }
  },
  methods: {
    async buscarCandidato() {
      const data = await API()
      const results = data.results[0]
      this.fotografia = results.picture.large
      this.titulo = results.name.title
      this.nombre = results.name.first
      this.apellido = results.name.last
      this.atributo5 = results.location.city
      this.atributo6 = results.location.country
    },
    agregarCandidato() {
      this.arreglo.push({
        image: this.imagen,
        titulo: this.titulo,
        nombre: this.nombre,
        apellido: this.apellido,
        atributo5: this.atributo5,
        atributo6: this.atributo6,
      })
    },
  },
  props: {
    arreglo: Array,
  },
}
</script>

<style>
.formulario {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid blue;
  border-radius: 10px;
  padding: 10px;
  margin: 20px;
}

input {
  border-radius: 5px;
  border: 1px solid blue;
}

.fotografia {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 50px;
}

.imputs {
  display: flex;
  flex-direction: column;
}

.botones {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-content: center;
  gap: 20px;
}
label {
  color: blue;
}

button {
  background-color: blue;
  border-radius: 5px;
  border: none;
  padding: 5px 20px;
  color: white;
}
</style>
