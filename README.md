# Inventario Backend

Backend para un sistema de inventario desarrollado con **Node.js**, **Express** y **MySQL**, pensado para conectarse a una base de datos local o en **AWS RDS**.

## Características

- Gestión de categorías
- Gestión de productos
- Gestión de proveedores
- Gestión de clientes
- Registro de compras
- Registro de ventas
- Control de movimientos de inventario
- Actualización automática de stock desde compras y ventas
- API REST lista para conectar con frontend

## Tecnologías

- Node.js
- Express
- MySQL
- mysql2
- dotenv
- cors
- morgan
- nodemon

## Estructura del proyecto

```bash
inventario-backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
└── README.md

Requisitos previos

Antes de iniciar, asegúrate de tener instalado:

Node.js 18 o superior

MySQL 8 o superior

npm

Instalación

Clona el repositorio:
    git clone https://github.com/tu-usuario/inventario-backend.git
    cd inventario-backend

Instala las dependencias:
    npm install

Variables de entorno:
Crea un archivo .env en la raíz del proyecto con esta estructura:
    PORT=3000
    DB_HOST=localhost
    DB_PORT=3306
    DB_NAME=inventario_db
    DB_USER=root
    DB_PASSWORD=tu_password

Si usas AWS RDS:
    PORT=3000
    DB_HOST=tu-endpoint-rds.amazonaws.com
    DB_PORT=3306
    DB_NAME=inventario_db
    DB_USER=admin
    DB_PASSWORD=tu_password

    Ejecución del proyecto

Modo desarrollo:

npm run dev

Modo producción:

npm start
Probar que el servidor funciona

Abre en el navegador o Postman:

GET http://localhost:3000/

Respuesta esperada:

{
  "ok": true,
  "message": "API de inventario funcionando"
}
Configuración de la base de datos

Debes crear la base de datos inventario_db y sus tablas antes de usar la API.

Ejemplo:

CREATE DATABASE IF NOT EXISTS inventario_db;
USE inventario_db;

Luego ejecuta el script SQL de tablas que corresponde al sistema de inventario.

Endpoints principales
Categorías

GET /api/categorias

GET /api/categorias/:id

POST /api/categorias

PUT /api/categorias/:id

DELETE /api/categorias/:id

Proveedores

GET /api/proveedores

GET /api/proveedores/:id

POST /api/proveedores

PUT /api/proveedores/:id

DELETE /api/proveedores/:id

Clientes

GET /api/clientes

GET /api/clientes/:id

POST /api/clientes

PUT /api/clientes/:id

DELETE /api/clientes/:id

Productos

GET /api/productos

GET /api/productos/:id

GET /api/productos/stock-bajo/listado

POST /api/productos

PUT /api/productos/:id

DELETE /api/productos/:id

Compras

GET /api/compras

GET /api/compras/:id

POST /api/compras

Ventas

GET /api/ventas

GET /api/ventas/:id

POST /api/ventas

Movimientos

GET /api/movimientos

Ejemplos de uso
Crear una categoría

POST /api/categorias

{
  "nombre": "Tecnología",
  "descripcion": "Productos tecnológicos"
}
Crear un producto

POST /api/productos

{
  "codigo": "P001",
  "nombre": "Mouse Inalámbrico",
  "descripcion": "Mouse ergonómico USB",
  "id_categoria": 1,
  "id_proveedor": 1,
  "precio_compra": 25000,
  "precio_venta": 40000,
  "stock_actual": 50,
  "stock_minimo": 10,
  "unidad_medida": "UNIDAD"
}
Registrar una compra

POST /api/compras

{
  "numero_factura": "FC-001",
  "id_proveedor": 1,
  "id_usuario": 1,
  "subtotal": 250000,
  "impuesto": 0,
  "total": 250000,
  "observacion": "Compra inicial",
  "detalles": [
    {
      "id_producto": 1,
      "cantidad": 10,
      "precio_unitario": 25000,
      "subtotal": 250000
    }
  ]
}
Registrar una venta

POST /api/ventas

{
  "numero_factura": "FV-001",
  "id_cliente": 1,
  "id_usuario": 1,
  "subtotal": 80000,
  "impuesto": 0,
  "total": 80000,
  "observacion": "Venta mostrador",
  "detalles": [
    {
      "id_producto": 1,
      "cantidad": 2,
      "precio_unitario": 40000,
      "subtotal": 80000
    }
  ]
}
Scripts disponibles
npm run dev
npm start