from .base import *

DEBUG = False

ADMINS = [
    ('dsf', 'asdf@gamil.com'),
]


ALLOWED_HOSTS = [
    'asdf.com',
    'www.asdf.com',
]

STATIC_URL = '/static/'
STATIC_ROOT = '/var/www/asdf.com/static'
STATICFILES_DIRS = [
    BASE_DIR / "static",
]

MEDIA_ROOT = '/var/www/asdf.com/media'


DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'north_east_speed',
        'USER': 'nescom',
        'PASSWORD': 'asdf',
        'HOST':'localhost',
        'PORT':'3306',
    }
}

CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True
