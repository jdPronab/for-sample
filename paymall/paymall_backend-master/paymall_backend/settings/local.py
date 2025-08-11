from .base import *

DEBUG=True

STATIC_URL = '/static/'
MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media/')

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'paymall',
        'USER': 'asdfdsa',
        'PASSWORD': 'asdfds',
        'HOST':'localhost',
        'PORT':'3306',
    }
}
