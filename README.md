# Task Manager - Full Stack приложение

Полноценное приложение для управления задачами с авторизацией, статистикой и личным кабинетом пользователя.

## Технологии

### Backend
- **Node.js** (v18+)
- **Express** - веб-фреймворк
- **PostgreSQL** - база данных
- **JWT** - аутентификация
- **bcrypt** - хеширование паролей

### Frontend
- **React** (v18+)
- **React Router** - навигация
- **Axios** - HTTP запросы
- **CSS** - стилизация

## Функциональность

### Уровень 1 (Базовый)
- ✅ Просмотр списка задач
- ✅ Добавление новой задачи
- ✅ Удаление задачи
- ✅ Отметка задачи как выполненной

### Уровень 2 (Продвинутый)
- ✅ Регистрация пользователей
- ✅ Авторизация (JWT токены)
- ✅ Личные задачи для каждого пользователя
- ✅ Статистика задач (всего, выполнено, в работе)
- ✅ Защищенные маршруты
- ✅ Адаптивный дизайн

## Установка и запуск

### Настройка базы данных

1. **Откройте SQL Shell (psql)** или PowerShell:
   ```bash
   psql -U postgres
   ```
   (введите пароль)

2. **Создайте базу данных:**
   ```sql
   CREATE DATABASE task_manager;
   \q
   ```

### Запуск backend

1. **Откройте PowerShell** и перейдите в папку backend:
   ```bash
   cd C:\Users\katia\пр\backend
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Создайте файл `.env`** с настройками:
   ```bash
   @"
   DB_USER=postgres
   DB_PASSWORD=ваш_пароль_от_postgres
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=task_manager
   JWT_SECRET=ваш_секретный_ключ
   PORT=5000
   "@ | Out-File -FilePath ".env" -Encoding UTF8
   ```
   
   **Важно:** Замените `ваш_пароль_от_postgres` на реальный пароль

4. **Запустите сервер:**
   ```bash
   npm run dev
   ```
   
   Должны увидеть:
   ```
   Server is running on port 5000
   Database initialized successfully
   ```

### Запуск frontend

1. **Откройте **НОВЫЙ** PowerShell** (оставив backend работающим)

2. **Перейдите в папку frontend:**
   ```bash
   cd C:\Users\katia\пр\frontend
   ```

3. **Установите зависимости:**
   ```bash
   npm install
   npm install react-router-dom axios
   ```

4. **Запустите React приложение:**
   ```bash
   npm start
   ```

5. **Откройте браузер** по адресу: http://localhost:3000
