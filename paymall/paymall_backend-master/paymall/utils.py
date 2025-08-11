from .models import GameSettings
from django.core.exceptions import ObjectDoesNotExist

def set_current_gameid(last_gameid, gameid):
    last_gameid = last_gameid
    gameid = gameid
    if not last_gameid:
        GameSettings.objects.create(current_gameid=gameid)
        return
    try:
        g = GameSettings.objects.get(current_gameid=last_gameid)
    except ObjectDoesNotExist:
        GameSettings.objects.create(current_gameid=gameid)
    else:
        g.current_gameid = gameid
        g.save()

def get_current_gameid():
    try:
        g = GameSettings.objects.last()
    except ObjectDoesNotExist:
        gameid = None
    else:
        if not g:
            gameid = g.current_gameid
        else:
            gameid = None
    return gameid