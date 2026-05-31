import prisma from '../prisma/prismaClient.js' // импорт клиента prisma для взаимодействия с базой данных
import AppError from '../utils/appError.js' // импорт кастомного класса для генерации ошибок с кодами статуса

async function getUserBySupabaseId(supabaseId) { // вспомогательная функция для получения пользователя по его внешнему id
  const user = await prisma.user.findUnique({ where: { supabaseId } }) // поиск уникальной записи пользователя в базе данных
  if (!user) throw new AppError('Пользователь не найден', 404) // выброс ошибки 404, если пользователя с таким id нет
  return user // возвращение найденного объекта пользователя
}

export async function getMessages(roomId) { // асинхронная функция для получения списка сообщений конкретной комнаты
  const room = await prisma.room.findUnique({ where: { id: roomId } }) // предварительная проверка существования комнаты
  if (!room) throw new AppError('Комната не найдена', 404) // выброс ошибки 404, если запрашиваемой комнаты не существует

  return prisma.message.findMany({ // запрос на получение всех сообщений, соответствующих критерию
    where: { roomId }, // фильтрация сообщений только для указанной комнаты
    orderBy: { createdAt: 'asc' }, // сортировка сообщений в хронологическом порядке (от старых к новым)
    include: { sender: { select: { id: true, name: true, email: true } } }, // подгрузка связанных данных отправителя с выбором конкретных безопасных полей
  })
}

export async function createMessage(roomId, supabaseId, content) { // асинхронная функция создания и отправки нового сообщения в комнату
  const user = await getUserBySupabaseId(supabaseId) // получение локальных данных пользователя по его supabaseid
  const member = await prisma.roomMember.findUnique({ // проверка, является ли пользователь участником данной комнаты
    where: { userId_roomId: { userId: user.id, roomId } }, // поиск по составному уникальному ключу таблицы участников
  })
  if (!member) throw new AppError('Вы не являетесь участником этой комнаты', 403) // запрет на отправку сообщений посторонним лицам с выбросом ошибки 403

  return prisma.message.create({ // создание новой записи сообщения в базе данных и возвращение результата
    data: { roomId, senderId: user.id, content }, // сохранение связи с комнатой, автором и самого текста сообщения
    include: { sender: { select: { id: true, name: true, email: true } } }, // автоматическое включение профиля отправителя в возвращаемый объект ответа
  })
}
