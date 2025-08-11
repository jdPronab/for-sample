from .base import *
import logging
import sys

DEBUG = False

ADMINS = [
    ('asdfads', 'asdfsdf@gamil.com'),
]


ALLOWED_HOSTS = ["asdf.com", "www.asdf.com"]

STATIC_URL = '/bacstic/'
STATIC_ROOT = '/var/www/asdf.com/static'
STATICFILES_DIRS = [
    BASE_DIR / "static",
]

MEDIA_ROOT = '/var/www/asdf.com/media'


DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'colorgame',
        'USER': 'pcmcom',
        'PASSWORD': 'asdf',
        'HOST':'localhost',
        'PORT':'3306',
    }
}

CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework.authentication.TokenAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        'rest_framework.permissions.IsAuthenticated',
    )
}

CSRF_COOKIE_NAME = "csrftoken"
CSRF_TRUSTED_ORIGINS = ["http://asdf.com", "http://www.asdf.com", "https://asdf.com", "https://www.asdf.com"]

CORS_ORIGIN_ALLOW_ALL = True

CORS_ALLOW_HEADERS = (
    "accept",
    "authorization",
    "content-type",
    "user-agent",
    "x-csrftoken",
    "x-requested-with",
)

LOGGING = {
   'version': 1,
   'disable_existing_loggers': False,
   'formatters': {
       'verbose': {
           'format': '%(asctime)s %(name)-12s %(levelname)-8s %(message)s',
       },
   },
   'handlers': {
       'console': {
           'level': 'INFO',
           'class': 'logging.StreamHandler',
           'stream': sys.stdout,
           'formatter': 'verbose'
       },
       "file": {
            "level": "INFO",
            "class": "logging.FileHandler",
            "filename": "debug.log",
        },
   },
   'loggers': {
       'django': {
           'handlers': ['file', 'console'],
           'level': 'INFO',
           'propagate': True,
       },
   },
}
