import { Router } from 'express' // импорт встроенного маршрутизатора из фреймворка express
import * as authController from '../controllers/authController.js' // импорт всех методов контроллера аутентификации
import authenticate from '../middleware/authenticate.js' // импорт middleware для проверки jwt-токена пользователя
import { validate, registerSchema, loginSchema } from '../validators/auth.js' // импорт функции валидации и схем для проверки входящих данных

const router = Router() // инициализация нового экземпляра маршрутизатора

router.post('/register', validate(registerSchema), authController.register) // маршрут для регистрации с предварительной валидацией данных тела запроса
router.post('/login', validate(loginSchema), authController.login) // маршрут для входа в систему с проверкой корректности email и пароля
router.post('/logout', authenticate, authController.logout) // маршрут для выхода из системы, защищенный проверкой авторизации пользователя

export default router // экспорт настроенного маршрутизатора для его подключения в основном файле приложения
