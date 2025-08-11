from django.db import models

from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils.translation import gettext_lazy as _

from .managers import CustomUserManager


class CustomUser(AbstractUser):
    username = None
    phone_number = models.CharField(_("phone number"), max_length=20, null=False, blank=False, unique=True)
    referral_code = models.CharField(_("referral code"), max_length=6, unique=True, blank=False, null=False)
    verified = models.BooleanField(default=False)
    paid = models.BooleanField(default=False)

    USERNAME_FIELD = "phone_number"
    REQUIRED_FIELDS = []

    objects = CustomUserManager()

    def __str__(self):
        return self.phone_number
