import axios from 'axios'

const llamarAPI = async () => {
  const respuesta = axios.get('https://randomuser.me/api/').then((r) => r.data)
  return respuesta
}

export async function API() {
  return await llamarAPI()
}
