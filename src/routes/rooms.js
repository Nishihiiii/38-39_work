import { Router } from 'express' // импорт встроенного маршрутизатора из фреймворка express
import * as roomController from '../controllers/roomController.js' // импорт всех методов контроллера для работы с комнатами
import authenticate from '../middleware/authenticate.js' // импорт middleware для проверки jwt-токена пользователя
import { validate } from '../validators/auth.js' // импорт универсальной функции валидации данных
import { createRoomSchema } from '../validators/room.js' // импорт схемы валидации для создания новой комнаты

const router = Router() // инициализация нового экземпляра маршрутизатора

router.get('/', roomController.getRooms) // публичный маршрут для получения списка всех доступных комнат
router.get('/:id', roomController.getRoomById) // публичный маршрут для получения детальной информации о комнате по её id
router.post('/', authenticate, validate(createRoomSchema), roomController.createRoom) // защищенный маршрут создания комнаты с валидацией названия
router.delete('/:id', authenticate, roomController.deleteRoom) // защищенный маршрут для удаления комнаты по её id
router.post('/:id/join', authenticate, roomController.joinRoom) // защищенный маршрут для добавления пользователя в участники комнаты
router.delete('/:id/leave', authenticate, roomController.leaveRoom) // защищенный маршрут для выхода пользователя из состава участников

export default router // экспорт настроенного маршрутизатора для подключения в основном файле приложения
