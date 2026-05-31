import prisma from '../prisma/prismaClient.js' // импорт клиента prisma для взаимодействия с базой данных
import AppError from '../utils/appError.js' // импорт кастомного класса для генерации ошибок с кодами статуса

async function getUserBySupabaseId(supabaseId) { // вспомогательная функция для получения пользователя по его внешнему id
  const user = await prisma.user.findUnique({ where: { supabaseId } }) // поиск уникальной записи пользователя в базе данных
  if (!user) throw new AppError('Пользователь не найден', 404) // выброс ошибки 404, если пользователя с таким id нет
  return user // возвращение найденного объекта пользователя
}

export async function getRooms() { // асинхронная функция получения списка всех комнат
  return prisma.room.findMany({ // запрос на получение множества записей из таблицы комнат
    orderBy: { createdAt: 'desc' }, // сортировка комнат по дате создания от новых к старым
  })
}

export async function getRoomById(id) { // асинхронная функция для поиска конкретной комнаты по её уникальному id
  const room = await prisma.room.findUnique({ where: { id } }) // запрос на поиск одной комнаты по первичному ключу
  if (!room) throw new AppError('Комната не найдена', 404) // выброс ошибки 404, если комната отсутствует в базе данных
  return room // возвращение объекта найденной комнаты
}

export async function createRoom(name, supabaseId) { // асинхронная функция создания новой комнаты и добавления туда создателя
  const user = await getUserBySupabaseId(supabaseId) // получение локальных данных пользователя по его supabaseid
  const existing = await prisma.room.findUnique({ where: { name } }) // проверка, нет ли уже комнаты с таким уникальным названием
  if (existing) throw new AppError('Комната с таким названием уже существует', 400) // запрет на создание дубликата с выбросом ошибки 400
  const room = await prisma.room.create({ data: { name } }) // создание новой записи комнаты в базе данных
  await prisma.roomMember.create({ data: { roomId: room.id, userId: user.id } }) // автоматическое добавление создателя в состав участников этой комнаты
  return room // возвращение объекта успешно созданной комнаты
}

export async function deleteRoom(id) { // асинхронная функция для удаления комнаты по её id
  const room = await prisma.room.findUnique({ where: { id } }) // предварительная проверка существования удаляемой комнаты
  if (!room) throw new AppError('Комната не найдена', 404) // выброс ошибки 404, если удалять нечего
  await prisma.room.delete({ where: { id } }) // удаление записи комнаты (связанные участники удалятся каскадно, если настроено)
}

export async function joinRoom(roomId, supabaseId) { // асинхронная функция для входа пользователя в существующую комнату
  const user = await getUserBySupabaseId(supabaseId) // получение локального id пользователя
  const room = await prisma.room.findUnique({ where: { id: roomId } }) // проверка существования комнаты, в которую хотят войти
  if (!room) throw new AppError('Комната не найдена', 404) // выброс ошибки 404 при попытке войти в несуществующую комнату

  const existing = await prisma.roomMember.findUnique({ // проверка, не состоит ли пользователь уже в этой комнате
    where: { userId_roomId: { userId: user.id, roomId } }, // поиск по составному уникальному ключу таблицы участников
  })
  if (existing) throw new AppError('Вы уже в этой комнате', 400) // выброс ошибки 400, если пользователь уже является участником

  return prisma.roomMember.create({ data: { roomId, userId: user.id } }) // добавление новой записи об участнике и возвращение результата
}

export async function leaveRoom(roomId, supabaseId) { // асинхронная функция для выхода пользователя из комнаты
  const user = await getUserBySupabaseId(supabaseId) // получение локальных данных пользователя
  const member = await prisma.roomMember.findUnique({ // проверка, действительно ли пользователь состоит в этой комнате
    where: { userId_roomId: { userId: user.id, roomId } }, // поиск по комбинации id пользователя и id комнаты
  })
  if (!member) throw new AppError('Вы не в этой комнате', 400) // выброс ошибки 400, если пользователя и так не было среди участников
  await prisma.roomMember.delete({ where: { userId_roomId: { userId: user.id, roomId } } }) // удаление записи об участии пользователя в данной комнате
}
