from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils.translation import gettext as _


from django.conf import settings

from .managers import CustomUserManager

from main.models import UserAddress, Achievement


class CustomUser(AbstractUser):
    phone_number = models.CharField(max_length=20, blank=False, unique=True)

    USERNAME_FIELD = 'phone_number'
    REQUIRED_FIELDS = ('username',)

    objects = CustomUserManager()

    def __str__(self):
        return str(self.phone_number)



User = settings.AUTH_USER_MODEL

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    avatar = models.ImageField(default='default.jpg', upload_to='profile_images')
    bio = models.TextField(blank=True)

    first_name = models.CharField(max_length=100, null=True, blank=True)
    last_name = models.CharField(max_length=100, blank=True)

    GENDER_CHOICES = (
            ("M", "Male"),
            ("F", "Female"),
            ("O", "Other"),
        )

    gender = models.CharField(max_length=30, null=True, blank=True, choices=GENDER_CHOICES)
    referral_code = models.CharField(max_length=200, unique=True)
    highest_achievement = models.ForeignKey(Achievement, null=True, blank=True, on_delete=models.DO_NOTHING)
    is_verified = models.BooleanField(default=False)
    paid = models.BooleanField(default=False)

    address_created = models.BooleanField(default=False)

    def __str__(self):
        return str(self.user.phone_number)

class UserReferral(models.Model):
    referrer = models.ForeignKey(User, on_delete=models.DO_NOTHING, related_name='referrer')
    referred = models.ForeignKey(User, on_delete=models.DO_NOTHING, related_name='referrered')

    class Meta:
        unique_together = (('referrer', 'referred'),)


    def __str__(self):
        return f'{self.referred.phone_number} is referred by {self.referrer.phone_number}'
    # querying the referrals 
    # UserReferral.objects.filter(referrer=user).count()
