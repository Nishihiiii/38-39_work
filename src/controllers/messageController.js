import * as messageService from '../services/messageService.js' // импорт всех функций сервиса сообщений в виде единого объекта

export async function getMessages(req, res, next) { // асинхронный контроллер для получения списка сообщений комнаты
  try {
    const messages = await messageService.getMessages(req.params.id) // получение сообщений по id комнаты, переданному в параметрах url
    res.status(200).json({ messages }) // отправка успешного json-ответа со списком найденных сообщений
  } catch (error) {
    next(error) // передача возникшей ошибки в централизованный middleware обработки ошибок
  }
}

export async function createMessage(req, res, next) { // асинхронный контроллер для отправки и создания нового сообщения
  try {
    const message = await messageService.createMessage( // вызов сервиса создания сообщения со следующими аргументами:
      req.params.id, // уникальный идентификатор комнаты из параметров url
      req.user.sub, // уникальный внешний id авторизованного пользователя из jwt-токена
      req.body.content // текстовое содержимое сообщения из тела входящего запроса
    )
    res.status(201).json({ message }) // возврат созданной сущности сообщения со статус-кодом 201 (created)
  } catch (error) {
    next(error) // перенаправление перехваченной ошибки дальше по цепочке в обработчик
  }
}
