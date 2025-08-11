from .base import *

DEBUG = True


STATIC_URL = '/static/'
STATICFILES_DIRS = [
    BASE_DIR / "static",
]

MEDIA_ROOT = os.path.join(BASE_DIR, 'media')


# user in shubhra
# shubhra shubhra_Jyoti_3
# use in jdpronab
# jdpronab jdpronab_pass
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'north_east_speed',
        'USER': 'shubhra',
        'PASSWORD': 'shubhra_Jyoti_3',
        'HOST':'localhost',
        'PORT':'3306',
    }
}
