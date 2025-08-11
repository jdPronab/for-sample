from django.db.models.signals import post_save
from django.dispatch import receiver
from django.conf import settings

from .models import CustomUser
from paymall.models import Wallet


User = settings.AUTH_USER_MODEL

import secrets
import string

def generate_ref_code():
    alpha_num = string.ascii_letters + string.digits
    new_ref = ''.join(secrets.choice(alpha_num) for i in range(6))
    return new_ref

@receiver(post_save, sender=User)
def add_to_user(sender, instance, created, **kwargs):
    if created:
        got_unique = False
        while got_unique == False:
            new_ref_code = generate_ref_code()
            if not CustomUser.objects.filter(referral_code=new_ref_code).exists():
                got_unique = True
        instance.referral_code = new_ref_code
        instance.save()
        wallet = Wallet.objects.create(user=instance, balance=float(0.00))
        wallet.save()
        
# @receiver(post_save, sender=User)
# def save_wallet(sender, instance, **kwargs):
#     instance.wallet.save()
    