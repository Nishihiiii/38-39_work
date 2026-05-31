import * as authService from '../services/authService.js' // импорт всех функций сервиса аутентификации в виде единого объекта

export async function register(req, res, next) { // асинхронный контроллер для обработки запроса на регистрацию
  try {
    const { email, password, name } = req.body // деструктуризация необходимых данных из тела входящего запроса
    const { user, session } = await authService.register(email, password, name) // вызов бизнес-логики регистрации пользователя через сервис
    res.status(201).json({ user, session }) // отправка json-ответа с созданными данными и статус-кодом 201 (created)
  } catch (error) {
    next(error) // передача перехваченной ошибки в централизованный обработчик ошибок
  }
}

export async function login(req, res, next) { // асинхронный контроллер для обработки запроса на вход в систему
  try {
    const { email, password } = req.body // извлечение учетных данных пользователя из тела запроса
    const { session } = await authService.login(email, password) // вызов сервиса для проверки данных и создания сессии
    res.status(200).json({ session }) // отправка json-ответа со статус-кодом 200 и данными активной сессии
  } catch (error) {
    next(error) // передача возникшей ошибки дальше по цепочке в middleware ошибок
  }
}

export async function logout(req, res, next) { // асинхронный контроллер для обработки запроса на выход из системы
  try {
    await authService.logout(req.headers.authorization.split(' ')[1]) // извлечение токена из заголовка и передача его в сервис для деактивации
    res.status(200).json({ message: 'Выход выполнен' }) // отправка успешного ответа пользователю с текстовым уведомлением
  } catch (error) {
    next(error) // передача ошибки в обработчик, если процесс завершения сессии провалился
  }
}
