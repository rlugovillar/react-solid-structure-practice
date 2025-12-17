import axios from "axios";

const apiClient = axios.create({
    baseURL:"http://localhost:3001/api",
    headers:{
        "Content-Type":"application/json"
    }
});

export default apiClient;

/*
🚀 Axios – axios.create()
axios.create() permite crear una instancia personalizada de Axios, con su propia configuración base.
Es uno de los mecanismos más potentes del cliente HTTP porque facilita trabajar con múltiples APIs, tokens, timeouts, 
interceptores, etc., sin repetir código.

Es un método que devuelve un nuevo cliente Axios con una configuración predefinida:
const api = axios.create({
  baseURL: 'https://api.midominio.com',
  timeout: 5000,
  headers: { 'X-App-Version': '1.0.0' }
});

A partir de ahí, puedes usar este cliente igual que Axios normal:
api.get('/users');
api.post('/login', data);
🎯 2. ¿Cuáles son sus usos principales?
2.1. Evitar repetir configuraciones
Cuando tienes un baseURL, un conjunto de headers o timeouts constantes:
const api = axios.create({ baseURL: '/api/v1' });
Así, no escribes /api/v1/... en cada llamada.
2.2. Manejar múltiples APIs en una misma app
Si tu aplicación consume varios servicios:
const authApi = axios.create({ baseURL: 'https://auth.miapp.com' });
const paymentsApi = axios.create({ baseURL: 'https://payments.miapp.com' });
Cada instancia es independiente.
2.3. Inyectar tokens automáticamente (JWT, OAuth)
Puedes configurar headers por defecto:
const api = axios.create();
api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
O mejor aún, usar interceptores:
api.interceptors.request.use(config => {
  config.headers.Authorization = `Bearer ${getToken()}`;
  return config;
});
2.4. Configurar interceptores por cliente
2.5. Crear clientes aislados para tests
💡 3. Características destacadas de axios.create()
| Característica                          | Descripción                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------------ |
| **Instancias independientes**           | Cada `axios.create()` tiene su propio estado, headers, interceptores, baseURL. |
| **Hereda configuración global**         | Puedes tener defaults globales + defaults por instancia.                       |
| **Permite middlewares (interceptores)** | Cada instancia puede tener interceptores propios.                              |
| **Facilita modularización**             | Divides accesos a APIs en módulos: `userApi`, `productsApi`, etc.              |
| **Ayuda a la seguridad**                | Evita fugas de tokens entre diferentes servicios.                              |
| **Crea clientes reusables**             | Ideal en React, Vue, Node.js, etc.                                             |

*/
