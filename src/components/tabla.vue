<template>
  <div>
    <table border="1px">
      <thead>
        <tr>
          <th>TÍtulo</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Atributo 5</th>
          <th>Atributo 6</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="{ titulo, nombre, apellido, atributo5, atributo6 } in arreglo">
          <td>{{ titulo }}</td>
          <td>{{ nombre }}</td>
          <td>{{ apellido }}</td>
          <td>{{ atributo5 }}</td>
          <td>{{ atributo6 }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  props: {
    arreglo: Array,
  },
}
</script>

<style>
table {
  padding: 10px;
  margin: 10px;
}

th,
tr {
  color: blue;
}
</style>
