import { z } from "zod"; // импорт библиотеки zod для валидации схем данных
import AppError from "../utils/appError.js"; // импорт кастомного класса для генерации ошибок

export function validate(schema) { // функция-обёртка (higher-order function) для создания middleware валидации
  return (req, res, next) => { // возвращение стандартного middleware express
    const result = schema.safeParse(req.body); // безопасная проверка тела запроса на соответствие переданной схеме
    if (!result.success) { // проверка, завершилась ли валидация ошибкой
      return next(new AppError(result.error.errors[0].message, 400)); // передача текста первой ошибки валидации в обработчик с кодом 400
    }
    req.body = result.data; // перезапись req.body очищенными и валидированными данными из zod
    next(); // передача управления следующему middleware или контроллеру
  };
}

export const registerSchema = z.object({ // создание схемы валидации для регистрации пользователя
  email: z.email(), // проверка на корректный формат адреса электронной почты
  password: z.string().min(8), // проверка, что пароль является строкой длиной не менее 8 символов
  name: z.string().min(1).optional(), // проверка имени: строка минимум из 1 символа, поле является необязательным
});

export const loginSchema = z.object({ // создание схемы валидации для входа в систему
  email: z.email(), // обязательная проверка формата электронной почты
  password: z.string().min(8), // обязательная проверка минимальной длины пароля
});
