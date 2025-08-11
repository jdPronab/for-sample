from django.db.models.signals import post_save
from django.dispatch import receiver

from django.conf import settings

from .models import Profile

User = settings.AUTH_USER_MODEL



import secrets
import string

def generate_ref_code():
    alpha_num = string.ascii_letters + string.digits
    new_ref = ''.join(secrets.choice(alpha_num) for i in range(6))
    return new_ref

@receiver(post_save, sender=User)
def create_profile(sender, instance, created, **kwargs):
    if created:
        # a good place to generate a referral code for the user/profile
        got_unique = False
        while got_unique == False:
            new_ref_code = generate_ref_code()
            if not Profile.objects.filter(referral_code=new_ref_code).exists():
                got_unique = True

        Profile.objects.create(user=instance, referral_code=new_ref_code)


@receiver(post_save, sender=User)
def save_profile(sender, instance, **kwargs):
    instance.profile.save()

'''

check if user is referred bey a user's code then increment the users
referral count

check for achievement threshold and if pass the threshold
then assign the new highest achievement

'''

# @receiver(post_save, sender=Profile)
# def increment_referral_count(sender, instance, response, **kwargs):
#     # ref_by = instance.profile.referral_count += 1
#     # instance.profile.save()
#     print(response)