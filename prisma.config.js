import { defineConfig } from 'prisma/config' // импорт функции для инициализации конфигурации prisma
import 'dotenv/config' // автоматическая загрузка переменных окружения из файла .env

export default defineConfig({ // экспорт объекта конфигурации по умолчанию
  schema: './src/prisma/schema/schema.prisma', // путь к основному файлу схемы базы данных
  generator: { // блок настройки генератора клиентского кода
    output: './src/prisma/generated', // директория, куда будут сохранены сгенерированные файлы
  },
  datasource: { // блок настройки источника данных
    url: process.env.DIRECT_URL, // использование переменной окружения для прямого подключения к базе
    provider: 'postgresql', // указание типа используемой базы данных
  },
})
