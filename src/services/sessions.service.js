import bcrypt from "bcrypt"
import SessionsRepository from "../repositories/session.repository.js"
import { generateToken, verifyToken } from "../utils/jwt.js"
import CartService from "./carts.service.js"

export default class SessionsService {
    static async register(data) {
        const { first_name, last_name, email, password, age } = data
        // Lista de correos que serán administradores
        const ADMIN_EMAILS = [
            "admin@example.com",
            "supervisor@test.com",
            "soporte@prueba.com"
        ]
        // Validación 1: Campos vacíos
        if (!first_name || !last_name || !email || !password || !age) {
            throw new Error("Completa todos los campos para continuar.")
        }
        // Validación 2: Edad válida
        const ageNum = Number(age)
        if (Number.isNaN(ageNum) || ageNum < 18) {
            throw new Error("La edad debe ser un número válido y mayor o igual que 18.")
        }
        // Validación 3: Correo duplicado
        const userExists = await SessionsRepository.getByEmail(email);
        if (userExists) {
            throw new Error("El correo ya existe.");
        }
        // Encriptar contraseña
        const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10))

        // Permitir rol desde el body -> permite crear admins desde el endpoint /register
        // const role = data.role || "user"    //⚠️ NO recomendado en producción (cualquiera podría ser admin)
        const role = ADMIN_EMAILS.includes(email) ? "admin" : "user"
        // Si el email coincide con el del "ADMIN_EMAILS" → asignar admin
        // Si no → asignar user
        // Crear usuario con cart: null inicialmente o sea sin dueño
        const newUser = await SessionsRepository.createUser({
            first_name,
            last_name,
            email,
            age: ageNum,
            password: hashedPassword,
            role, // USER por defecto
            cart: null     // con esta opcion se crea el carrito AUTOMÁTICAMENTE al registrar un usuario nuevo
        })
        if (!newUser) throw new Error("Error creando usuario en base de datos.");
        //Crear carrito
        const userCart = await CartService.createCart()
        if (!userCart?.id) throw new Error("Error creando carrito para el usuario.")
        //Asociar carrito al usuario
        const updatedUser = await SessionsRepository.updateUser(
            newUser._id,
            { cart: userCart.id }
        )
        //Retornar usuario final
        return {
            ...updatedUser.toObject(),
            cart: userCart.id
        }
    }

    static async login(email, password) {
        if (!email || !password) {
            throw new Error("Email y contraseña son obligatorios.")
        }
        const user = await SessionsRepository.getByEmail(email);
        if (!user) {
            throw new Error("Usuario no encontrado.");
        }
        const validPassword = bcrypt.compareSync(password, user.password)
        if (!validPassword) {
            throw new Error("Contraseña incorrecta.")
        }
        const token = generateToken(user)
        return { token }
    }

    static validateCurrentUser(token) {
        if (!token) {
            throw new Error("No se recibió token.")
        }
        const decoded = verifyToken(token);
        if (!decoded) {
            throw new Error("Sesión expirada o inválida.")
        }
        return decoded
    }

    static async generateResetLink(email) {
        const user = await UsersRepository.findByEmail(email)
        if (!user) throw new Error("No existe un usuario con ese correo.")
        const token = jwt.sign(
            { id: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: "1h" } // Token válido por 1 hora
        )
        return `http://localhost:${PORT}/reset-password?token=${token}`
    }

static async resetPassword(token, newPassword) {
        if (!token) throw new Error("Token faltante.")
        // Validar token y expiración
        let decoded
            try {
                decoded = jwt.verify(token, JWT_SECRET);
            } catch (err) {
                throw new Error("Token inválido o expirado.")
            }
        const user = await UsersRepository.findById(decoded.id)
        if (!user) throw new Error("Usuario no encontrado.")
        // Validación: No puede ser igual a la anterior
        const samePassword = bcrypt.compareSync(newPassword, user.password)
        if (samePassword) {
            throw new Error("No puedes usar la misma contraseña anterior.")
        }
        // Encriptar nueva contraseña
        const hashed = bcrypt.hashSync(newPassword, 10)
        await UsersRepository.updatePassword(user._id, hashed)
        return true
    }
}

