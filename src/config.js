import 'dotenv/config' // автоматическая загрузка переменных окружения из файла .env

const config = { // создание объекта для централизованного хранения конфигурации
  port: process.env.PORT || 3000, // порт сервера из переменной окружения или 3000 по умолчанию

  supabase: { // настройки подключения к базе данных supabase
    url: process.env.SUPABASE_URL, // адрес вашего проекта supabase
    anonKey: process.env.SUPABASE_ANON_KEY, // публичный ключ для безопасного доступа к api
  },

  cors: { // конфигурация политики общего доступа к ресурсам (cors)
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173', // разрешенный адрес фронтенда или локальный хост по умолчанию
    credentials: true, // разрешение на передачу куки и заголовков авторизации
  },

  nodeEnv: process.env.NODE_ENV || 'development', // режим работы приложения (например, разработка или продакшн)
}

export default config // экспорт объекта конфигурации для использования в других модулях
