# 🛒 E-Commerce Backend (Tienda el Shalom)

Este proyecto es un backend completo para un e-commerce, desarrollado como parte de una entrega para Coderhouse.  
Implementa gestión de usuarios, productos, carritos de compra, autentificación, autorización, tickets de compra, envío de emails y más.

---

## 🚀 Tecnologías Utilizadas

- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **JWT (JSON Web Tokens)**
- **Passport**
- **Nodemailer**
- Arquitectura en capas:  
  ✔ Controllers  
  ✔ Services  
  ✔ Repositories  
  ✔ DAO (Acceso a Datos)  
  ✔ DTO (Transferencia de Datos)  
  ✔ Middlewares  
  ✔ Utils  

---

## 📌 Características Principales del Proyecto

### 🔐 Autenticación y Autorización
- Registro de usuarios  
- Inicio de sesión con JWT  
- Logout  
- Roles: `user`, `admin`  
- Middleware **current** para obtener el usuario autenticado  
- Middleware **authorization** para proteger rutas según rol  

---

### 🛍 Gestión de Productos
- Crear, listar, obtener por ID, actualizar y eliminar productos  
- Validaciones de stock, precio y campos obligatorios  
- Persistencia en MongoDB

---

### 🛒 Carrito de Compras
Cada usuario posee un carrito asociado automáticamente al momento de registrarse.

Funciones implementadas:
- Crear carrito automáticamente  
- Obtener carrito por ID  
- Agregar productos  
- Actualizar cantidades  
- Eliminar productos del carrito  
- Vaciar carrito  

---

### 💳 Proceso de Compra (Purchase)

El endpoint: POST /api/carts/:cid/purchase. Implementa la lógica completa de compra:

#### ✔ Verificación de stock  
Para cada producto del carrito:
- Si **hay stock suficiente**, se descuenta la cantidad.
- Si **NO hay stock suficiente**, se mueve a un arreglo de "no procesados".

#### ✔ Creación del Ticket  
Si al menos un producto tiene stock:
- Se genera un **Ticket** con:
  - Código único (UUID)
  - Fecha
  - Total pagado
  - Email del comprador

#### ✔ Actualización del Carrito  
Luego del proceso:
- El carrito **queda solo con los productos NO comprados**.

#### ✔ Notificación por Email  
Se envía un correo de confirmación con:
- Código de ticket  
- Total abonado  
- Lista de productos comprados  

---

## 📬 Envío de Email de Compra

Se realiza mediante Nodemailer, utilizando una cuenta Gmail configurada con contraseña de aplicación.

## ✨ Autor

NAR :)


### Nota
El registro de usuario, login y demás se realiza mediante el endpoint: "/api/sessions/"

Para la ruta "/:cid/purchase" no se ha configurado el envio del e-mail debido a que la consigna no lo pide. Por ello, siempre saldrá: "error al enviar al correo"