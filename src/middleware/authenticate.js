import { createRemoteJWKSet, jwtVerify } from "jose"; // импорт функций для удаленного получения публичных ключей и проверки jwt
import config from "../config.js"; // импорт файла конфигурации с настройками supabase
import AppError from "../utils/appError.js"; // импорт кастомного класса для генерации ошибок

const JWKS = createRemoteJWKSet( // создание набора публичных ключей (jwks) для проверки подписей токенов
  new URL(`${config.supabase.url}/auth/v1/.well-known/jwks.json`), // формирование url-адреса к jwks вашего проекта supabase
);

const ISSUER = `${config.supabase.url}/auth/v1`; // определение валидного издателя (issuer) токенов для валидации

export default async function authenticate(req, res, next) { // создание асинхронного middleware для аутентификации пользователей
  const authHeader = req.headers.authorization; // извлечение заголовка authorization из входящего запроса

  if (!authHeader?.startsWith("Bearer ")) { // проверка наличия заголовка и соответствия его формата схеме bearer
    return next(new AppError("Вы не авторизованы", 401)); // передача ошибки авторизации в обработчик, если заголовок некорректен
  }

  const token = authHeader.slice(7).trim(); // отсечение префикса "bearer " и лишних пробелов для получения чистого токена

  try {
    const { payload } = await jwtVerify(token, JWKS, { // верификация jwt-токена с проверкой подписи через jwks
      issuer: ISSUER, // проверка соответствия издателя токена
      audience: "authenticated", // проверка соответствия целевой аудитории токена
    });

    req.user = payload; // сохранение расшифрованных данных пользователя в объект запроса req
    next(); // передача управления следующему middleware или контроллеру
  } catch (err) {
    console.error("JWT verify error:", err.message); // логирование ошибки верификации токена в консоль сервера
    return next(new AppError("Недействительный или истёкший токен", 401)); // передача ошибки 401 в обработчик при провале валидации
  }
}
