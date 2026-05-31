import { Router } from 'express' // импорт встроенного маршрутизатора из фреймворка express
import * as messageController from '../controllers/messageController.js' // импорт методов контроллера для работы с сообщениями
import authenticate from '../middleware/authenticate.js' // импорт middleware для обязательной проверки jwt-токена пользователя
import { validate } from '../validators/auth.js' // импорт универсальной функции валидации данных
import { createMessageSchema } from '../validators/message.js' // импорт схемы валидации текста входящего сообщения

const router = Router() // инициализация нового экземпляра маршрутизатора

router.get('/:id/messages', authenticate, messageController.getMessages) // защищенный маршрут для просмотра истории сообщений конкретной комнаты
router.post('/:id/messages', authenticate, validate(createMessageSchema), messageController.createMessage) // защищенный маршрут отправки сообщения с валидацией содержимого

export default router // экспорт настроенного маршрутизатора для подключения в основном файле приложения
