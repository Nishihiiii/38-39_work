class AppError extends Error { // создание класса ошибки, наследующего базовый класс Error
  constructor(message, statusCode) { // конструктор принимающий сообщение и код статуса
    super(message); // вызов конструктора родительского класса Error
    this.statusCode = statusCode; // сохранение кода статуса в свойстве объекта
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error"; // определение статуса "fail" для 4xx или "error" для остальных
    this.isOperational = true; // маркер для отличия операционных ошибок от системных

    Error.captureStackTrace(this, this.constructor); // сохранение трассировки стека без включения самого конструктора
  }
}

export default AppError; // экспорт класса по умолчанию для использования в других файлах
