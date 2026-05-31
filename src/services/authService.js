import supabase from '../utils/supabase.js' // импорт настроенного клиента supabase для работы с аутентификацией
import prisma from '../prisma/prismaClient.js' // импорт клиента prisma для работы с основной базой данных
import AppError from '../utils/appError.js' // импорт кастомного класса для генерации ошибок

export async function register(email, password, name) { // асинхронная функция регистрации нового пользователя
  const { data, error } = await supabase.auth.signUp({ email, password }) // регистрация аккаунта в сервисе аутентификации supabase
  if (error) throw new AppError(error.message, 400) // выброс ошибки, если supabase вернул ошибку регистрации

  const user = await prisma.user.create({ // создание записи о пользователе в локальной базе данных через prisma
    data: {
      supabaseId: data.user.id, // связывание локального пользователя с его id из supabase
      email, // сохранение электронной почты
      name, // сохранение имени пользователя
    },
  })

  return { user, session: data.session } // возвращение созданного пользователя и данных его текущей сессии
}

export async function login(email, password) { // асинхронная функция авторизации пользователя
  const { data, error } = await supabase.auth.signInWithPassword({ email, password }) // проверка учетных данных через supabase
  if (error) throw new AppError('Неверный электронный адрес или пароль', 401) // выброс кастомной ошибки 401 при неудачном входе

  return { session: data.session } // возвращение данных активной сессии пользователя
}

export async function logout(accessToken) { // асинхронная функция выхода из системы
  const { error } = await supabase.auth.signOut(accessToken) // отзыв токена и завершение сессии в supabase
  if (error) throw new AppError(error.message, 400) // выброс ошибки, если при выходе что-то пошло не так
}
