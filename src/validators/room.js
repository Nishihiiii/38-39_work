import { z } from 'zod' // импорт библиотеки zod для создания схем валидации

export const createRoomSchema = z.object({ // создание схемы валидации для создания новой комнаты
  name: z.string().min(1).max(100), // проверка названия комнаты: обязательная строка длиной от 1 до 100 symbols
})
