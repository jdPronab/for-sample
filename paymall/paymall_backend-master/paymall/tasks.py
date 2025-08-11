import datetime
import pytz
import random
import decimal
from django.utils.timezone import make_aware
from django.utils import timezone
from django.core.exceptions import ObjectDoesNotExist
from django.conf import settings
from celery import shared_task
from .models import (GameId, Betting, Result, 
                     UserResult, Wallet, SiteSetting,
                     ManualResult)

@shared_task()
def finalize_result(ids):
    sitesettings = SiteSetting.load()
    # get all the user and add price to wallet of the users:
    for id in ids:
        bet = Betting.objects.get(id=id)
        user = bet.user
        period = bet.period_id
        doubled = bet.amount * 2
        winprice = doubled - doubled * decimal.Decimal((sitesettings.winning_tax_pc / 100))
        winprice = str(winprice)[:str(winprice).index('.') + 3]
        winfor = bet.betting_for
        UserResult.objects.create(user=user,
                                period_id=period,
                                win_price=winprice,
                                win_for=winfor)
        wallet = user.wallet
        wallet.balance += decimal.Decimal(winprice)
        wallet.save()


@shared_task()
def prepare_result(gameid):
    win_color = {}
    win_number = {}
    total_win_price = None
    cat_bet = {}
    total_color_amount = {}
    colors = ['red', 'green', 'violet']
    numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    color_posibility = ['red', 'green', 'red+violet', 'green+violet']

    bettings = Betting.objects.filter(period_id=gameid)

    manual_result = ManualResult.objects.get(gameid=gameid)
    man_col_dict = {
        'n': None,
        'r': 'red',
        'g': 'green',
        'rv': 'red+violet',
        'gv': 'green+violet'
    }
    man_color = man_col_dict[manual_result.color]

    if len(bettings) == 1:
        the_bet = bettings[0]
        the_color_posib = colors.copy()
        the_nums = numbers.copy()
        if the_bet.betting_for in numbers:
            the_nums.remove(the_bet.betting_for)
        elif the_bet.betting_for in colors:
            the_color_posib.remove(the_bet.betting_for)
            if 'violet' in the_color_posib:
                the_color_posib.remove('violet')
        else:
            the_color_posib = color_posibility

        Result.objects.create(period_id=gameid,
                              price=random.randrange(1000, 20000),
                              number=random.choice(the_nums),
                              color=random.choice(the_color_posib) if man_color == None else man_color)
        return

    elif len(bettings) <= 0:
        Result.objects.create(period_id=gameid,
                              price=random.randrange(1000, 20000),
                              number=random.choice(numbers),
                              color=random.choice(color_posibility) if man_color == None else man_color)
        return
    
    for bet in bettings:
        if bet.betting_for in cat_bet.keys():
            cat_bet[bet.betting_for].append(bet)
        else:
            cat_bet[bet.betting_for] = [bet]
            
    # count the amount for each
    for key, value in cat_bet.items():
        total = 0
        for bet in value:
            total += bet.amount
        total_color_amount[key] = total
    
    
    col_pair = {}
    num_pair = {}

    for key, value in total_color_amount.items():
        if key in colors:
            col_pair[key] = value
        else:
            num_pair[key] = value

    # if color is already provided \
    #  then no need to count for color only the number
    if not man_color:
        # get the color and number with lowest amount
        if len(col_pair) > 0: 
            _min = 99999999999999
            _key = None
            for key, value in col_pair.items():
                if _min > value:
                    _min = value
                    _key = key
            
            if _key == 'violet':
                new_col_pair = col_pair.copy()
                new_col_pair.pop('violet')
                if len(new_col_pair) > 0:
                    final_min = 99999999999999
                    final_key = None
                    for key, value in new_col_pair.items():
                        if final_min > value:
                            final_min = value
                            final_key = key
                    _key = f'{final_key}+violet'
                    _min = col_pair[final_key] + col_pair['violet']
                else:
                    _key = random.choice(color_posibility)
                    _min = random.randrange(1000, 20000)
        else:
            _key = random.choice(color_posibility)
            _min = random.randrange(1000, 20000)

        win_color[_key] = _min
    else:
        if man_color == 'red':
            win_color['red'] = col_pair['red'] if 'red' in col_pair else random.randrange(1000, 20000)
        elif man_color == 'green':
            win_color['green'] = col_pair['green'] if 'green' in col_pair else random.randrange(1000, 20000)
        elif man_color == 'red+violet':
            win_color['red+violet'] = col_pair['red'] if 'red' in col_pair else random.randrange(1000, 20000) + col_pair['violet'] if 'violet' in col_pair else random.randrange(1000, 20000)
        elif man_color == 'green+violet':
            win_color['green+violet'] = col_pair['green'] if 'green' in col_pair else random.randrange(1000, 20000) + col_pair['violet'] if 'violet' in col_pair else random.randrange(1000, 20000)

    if len(num_pair) > 0:
        _min = 99999999999999
        _key = None
        for key, value in num_pair.items():
            if _min > value:
                _min = value
                _key = key
    else:
        _key = random.choice(numbers)
        _min = random.randrange(1000, 20000)

    win_number[_key] = _min
    
    color = list(win_color.keys())[0]
    number = list(win_number.keys())[0]
    total_win_price = win_color[color] + win_number[number]
    Result.objects.create(period_id=gameid,
                          price=total_win_price,
                          number=number,
                          color=color)

    winner_result = []              # list of ids
    color = color.split("+")
    for key, value in cat_bet.items():
        if key in color or key == number:
            for bet in value:
                winner_result.append(bet.id)
    
    finalize_result.delay(winner_result)


@shared_task(name="checking_30_seconds_left")
def checking_30_seconds_left(gameid, endtime):
    while 1:
        # now = datetime.datetime.now()
        # now_aware = make_aware(now, timezone=pytz.timezone(settings.TIME_ZONE))
        now = timezone.localtime()
        delta = endtime - now
        if delta <= datetime.timedelta(seconds=30):
            # start the finalize result task
            print(f"Starting to prepare results")
            prepare_result.delay(gameid)
            return


@shared_task(name="create_gameid")
def create_gameid():
    # get the end time of the last game i.e last gameid
    # add 5 minutes to the last game end time
    # create a game id ~ format: YYYYMMDDNNN 20230801001 //date(YYYYMMDD) an increment number 
    # if the game id is first one
        # get the current time
        # add the 5 minutes to the time
        # create a game id

    # try:
    #     last_game = GameId.objects.latest('created_at')
    #     print(last_game)
    # except ObjectDoesNotExist:
    #     last_game = None

    games = GameId.objects.all().order_by("-created_at")[:2]    
    if len(games) > 1:
        last_game = games[0]
        prev_game = games[1]
    elif len(games) == 1:
        last_game = games[0]
        prev_game = None
    else:
        last_game = None
        prev_game = None

    # now = datetime.datetime.now()
    # now = make_aware(now, timezone=pytz.timezone(settings.TIME_ZONE))
    print(f"Time Zone {timezone.localtime()}")
    now = timezone.localtime()
    inc_min = datetime.timedelta(seconds=180) # also change in celery.py
    new_time = now + inc_min
    day = now.strftime("%Y%m%d")
    if not last_game:
        new_gameid = f"{day}{'{:0>3}'.format(1)}"
        GameId.objects.create(gameid=new_gameid, game_end_at=new_time)
        ManualResult.objects.create(gameid=new_gameid)
        print(f"First Game {new_gameid} {new_time}")
        checking_30_seconds_left.delay(new_gameid, new_time)
        return
    
    # last_game_local = timezone.localtime(last_game.game_end_at)
    # print(f"Last game time {last_game_local}")
    # print(f"Currenty {now.date()} {last_game_local.date()}")
    # last_gameid = last_game.gameid

    if last_game and not prev_game:
        id = int(last_game.gameid) + 1
        new_gameid = str(id)
        print(f"Same Date id no Prev game {new_gameid}")
    elif last_game and prev_game:
        last_game_local = timezone.localtime(last_game.game_end_at)
        prev_game_local = timezone.localtime(prev_game.game_end_at)

        if prev_game_local.date() == last_game_local.date():
            id = int(last_game.gameid) + 1
            new_gameid = str(id)
            print(f"Same Date id {new_gameid}")
        else:
            new_gameid = f"{day}{'{:0>3}'.format(1)}"
            print(f"I am running from else")
    else:
        print("Something is not right. Aborting...")
        return
        
    GameId.objects.create(gameid=new_gameid, game_end_at=new_time)
    ManualResult.objects.create(gameid=new_gameid)
    print(f"Game {new_gameid} {new_time}")
    checking_30_seconds_left.delay(new_gameid, new_time)
