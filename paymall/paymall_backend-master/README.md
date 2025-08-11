### Before pushing to production CHECKLIST
* change celery setting to prod from local



## TODO:
* add setting to change time interval for game
* 

# start django server - development
```cmd 

python manage.py runserver --settings=paymall_backend.settings.local
python manage.py runserver --settings=paymall_backend.settings.client

```
# start django server - production
```cmd 

python manage.py runserver --settings=paymall_backend.settings.prod

```


# start redis server
```cmd 

redis-server --port 6360

```

# starting celery in background
```cmd

celery -A paymall_backend beat -l info --logfile=celery.beat.log --detach  
celery -A paymall_backend worker -l info --logfile=celery.log --detach

```

## Available API
```cmd
/result/
betting/
gameid/
recharge/
recharge/<int:pk>/
```

## test bet
```json
{
    {
        "user": 4,
        "period_id": "20230803045",
        "betting_for": "red",
        "amount": 200.00
    },
    {
        "user": 4,
        "period_id": "20230803045",
        "betting_for": "green",
        "amount": 2300.00
    },
    {
        "user": 4,
        "period_id": "20230803045",
        "betting_for": "red",
        "amount": 20.00
    },
    {
        "user": 4,
        "period_id": "20230803045",
        "betting_for": "0",
        "amount": 20.00
    },
    {
        "user": 4,
        "period_id": "20230803045",
        "betting_for": "0",
        "amount": 20.00
    },
    {
        "user": 4,
        "period_id": "20230803045",
        "betting_for": "1",
        "amount": 20.00
    }
}
```