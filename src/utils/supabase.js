import { createClient } from '@supabase/supabase-js' // импорт функции инициализации клиента из официального sdk
import config from '../config.js' // импорт ранее созданного объекта с настройками конфигурации

const supabase = createClient(config.supabase.url, config.supabase.anonKey) // создание и инициализация экземпляра клиента supabase с помощью url и ключа доступа

export default supabase // экспорт настроенного клиента по умолчанию для выполнения запросов к базе данных в других файлах
