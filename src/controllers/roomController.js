import * as roomService from '../services/roomService.js' // импорт всех функций сервиса комнат в виде единого объекта

export async function getRooms(req, res, next) { // асинхронный контроллер для получения списка всех комнат
  try {
    const rooms = await roomService.getRooms() // вызов сервиса для получения массива комнат из базы данных
    res.status(200).json({ rooms }) // отправка успешного json-ответа со статус-кодом 200 и списком комнат
  } catch (error) {
    next(error) // передача возникшей ошибки в глобальный middleware обработки ошибок
  }
}

export async function getRoomById(req, res, next) { // асинхронный контроллер для получения конкретной комнаты по её id
  try {
    const room = await roomService.getRoomById(req.params.id) // извлечение id из параметров url-маршрута и запрос к сервису
    res.status(200).json({ room }) // отправка найденной комнаты клиенту в формате json со статус-кодом 200
  } catch (error) {
    next(error) // перенаправление ошибки в централизованный обработчик
  }
}

export async function createRoom(req, res, next) { // асинхронный контроллер для создания новой комнаты
  try {
    const room = await roomService.createRoom(req.body.name, req.user.sub) // создание комнаты с передачей названия из тела запроса и id создателя из объекта пользователя
    res.status(201).json({ room }) // возврат созданной сущности со статус-кодом 201 (created)
  } catch (error) {
    next(error) // отправка ошибки дальше по цепочке выполнения
  }
}

export async function deleteRoom(req, res, next) { // асинхронный контроллер для удаления комнаты
  try {
    await roomService.deleteRoom(req.params.id) // вызов сервиса удаления по id комнаты из параметров url
    res.status(204).send() // отправка ответа со статус-кодом 204 (no content), подтверждающим успешное удаление без тела ответа
  } catch (error) {
    next(error) // передача ошибки в обработчик
  }
}

export async function joinRoom(req, res, next) { // асинхронный контроллер для входа текущего пользователя в комнату
  try {
    await roomService.joinRoom(req.params.id, req.user.sub) // добавление пользователя в участники комнаты по id комнаты и id пользователя
    res.status(200).json({ message: 'Вы вошли в комнату' }) // отправка json-ответа об успешном действии
  } catch (error) {
    next(error) // передача ошибки в middleware
  }
}

export async function leaveRoom(req, res, next) { // асинхронный контроллер для выхода пользователя из комнаты
  try {
    await roomService.leaveRoom(req.params.id, req.user.sub) // удаление связи пользователя с комнатой через сервис
    res.status(200).json({ message: 'Вы покинули комнату' }) // отправка текстового подтверждения успешного выхода
  } catch (error) {
    next(error) // перенаправление ошибки в обработчик
  }
}
