import { PrismaClient } from "./generated/prisma/index.js"; // импорт сгенерированного клиента prisma
import { PrismaPg } from "@prisma/adapter-pg"; // импорт адаптера prisma для базы данных postgresql
import  pg  from "pg"; // импорт основного модуля pg для работы с postgresql

const adapter = new PrismaPg( // создание нового экземпляра адаптера prisma
  new pg.Pool({ // инициализация пула соединений с базой данных
    connectionString: process.env.DATABASE_URL, // строка подключения к базе данных из переменных окружения
  }),
);

const prisma = new PrismaClient({ adapter }); // создание клиента prisma с подключенным адаптером пула
export default prisma; // экспорт настроенного экземпляра клиента для использования в проекте
