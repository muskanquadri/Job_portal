# Job Portal Backend (Python/Django REST API)

A RESTful API for a Job Portal application, built with **Python 3.14**, **Django 5.2**, and **Django REST Framework**.  
Users can view job listings with search and filters, while admins manage jobs via the Django admin panel.

---

## Features

### Public (Users)
- View job listings
- Search jobs by title, company, or location
- Pagination for easy navigation

### Admin (Superuser)
- Add, update, and delete jobs
- Manage jobs via Django admin panel
- Full CRUD access

---

## Technologies Used

- **Backend:** Python 3.14, Django 5.2, Django REST Framework
- **Authentication:** JWT Authentication with `djangorestframework-simplejwt`
- **Database:** SQLite (default)
- **Other:** CORS handling with `django-cors-headers`