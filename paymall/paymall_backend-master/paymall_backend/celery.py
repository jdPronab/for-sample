import os
from celery import Celery
from celery.schedules import crontab

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'paymall_backend.settings.prod')
app = Celery('paymall_backend')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()

app.conf.beat_schedule = {

    'create_gameid' : {
        'task': 'create_gameid',
        'schedule': 180.0, # also change in task.py
    },

}