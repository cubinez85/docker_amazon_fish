# 🐟 Рыбы реки Амазонка

Интерактивная обучающая модель для изучения ихтиофауны бассейна реки Амазонка. 
Веб-приложение позволяет просматривать анимированный аквариум, менять фоны, 
читать подробную информацию о рыбах и управлять контентом через административную панель.

## 🛠 Технологический стек

- **Backend:** Python 3.11, Django 4.2, Django REST Framework
- **Database:** PostgreSQL 16 (в Docker)
- **App Server:** Gunicorn (в Docker)
- **Web Server:** Nginx (на хосте)
- **Containerization:** Docker & Docker Compose

## 🏗 Архитектура

```text
[ Интернет ] 
    │ (HTTPS/HTTP)
    ▼
[ Nginx на хосте :80 ] ──proxy──► [ Gunicorn в Docker :8094 ]
                                        │
                                        ▼
                                  [ PostgreSQL в Docker :5432 ]

## Создание директорий и настройка прав
# Создаём необходимые папки
mkdir -p media staticfiles logs backups

# Назначаем владельца: ваш пользователь и группа www-data (для Nginx)
sudo chown -R $USER:www-data media staticfiles logs backups

# Устанавливаем права: владелец и группа могут читать/писать/исполнять
sudo chmod -R 775 media staticfiles logs backups

# Запускаем контейнеры в фоновом режиме
docker compose up -d

# Применяем миграции PostgreSQL
docker compose exec web python manage.py migrate

# Собираем статические файлы (CSS, JS)
docker compose exec web python manage.py collectstatic --noinput

# Создаём суперпользователя для входа в админку
docker compose exec web python manage.py createsuperuser


## Примеры настроек для разных рыб
Неон голубой:
  Y центр: 40%
  Амплитуда: 8%
  Скорость волны: 1.5
  → Быстро плавает в верх-средней части, активно покачивается

Скалярия:
  Y центр: 50%
  Амплитуда: 5%
  Скорость волны: 0.6
  → Медленно и плавно движется в центре, почти не меняет глубину

Дискус:
  Y центр: 60%
  Амплитуда: 3%
  Скорость волны: 0.4
  → Величаво плывёт в нижней части, почти без вертикальных колебаний

Пиранья:
  Y центр: 45%
  Амплитуда: 15%
  Скорость волны: 2.0
  → Хаотично мечется по всему аквариуму
