from django.db import models
from django.contrib.auth import get_user_model
from django.utils.translation import gettext_lazy as _

User = get_user_model()

class SingletonModel(models.Model):
    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        self.pk = 1
        super(SingletonModel, self).save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass

    @classmethod
    def load(cls):
        obj, created = cls.objects.get_or_create(pk=1)
        return obj


class UserReferral(models.Model):
    referrer = models.ForeignKey(User, on_delete=models.DO_NOTHING, related_name='referrer')
    referred = models.ForeignKey(User, on_delete=models.DO_NOTHING, related_name='referred')

    class Meta:
        unique_together = (('referrer', 'referred'),)

    def __str__(self) -> str:
        return f'{self.referred.phone_number} by {self.referrer.phone_number}'

class BankCard(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    actual_name = models.CharField(_('actual name'), max_length=300)
    bank_name = models.CharField(_('bank name'), max_length=600)
    account_number = models.CharField(_('account number'), max_length=200)
    ifsc_code = models.CharField(_('ifsc code'), max_length=200)
    branch_name = models.CharField(_('branch name'), max_length=300)


    def __str__(self) -> str:
        return self.actual_name

class UserBankCard(models.Model):

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='card_user')
    bank_card = models.ForeignKey(BankCard, on_delete=models.DO_NOTHING, related_name="bank_card")

    class Meta:
        unique_together = (('user', 'bank_card'),)

    def __str__(self) -> str:
        return self.user.phone_number

class Wallet(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    balance = models.DecimalField(max_digits= 15, decimal_places=2)
    modified = models.DateTimeField(auto_now=True)

    def __str__(self) -> str:
        return self.user.phone_number

class Withdrawal(models.Model):
    user = models.ForeignKey(User, on_delete=models.DO_NOTHING)
    amount = models.DecimalField(max_digits=15, decimal_places=2)
    accepted = models.BooleanField(default=False)
    rejected = models.BooleanField(default=False)
    modified_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.user.phone_number} {self.amount}"

class Recharge(models.Model):
    user = models.ForeignKey(User, on_delete=models.DO_NOTHING)
    amount = models.DecimalField(max_digits=15, decimal_places=2)
    upi_ref = models.CharField(max_length=300)
    accepted = models.BooleanField(default=False)
    rejected = models.BooleanField(default=False)
    modified_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.user.phone_number} {self.amount}"

class GameId(models.Model):
    gameid = models.CharField(max_length=300)
    game_end_at = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.gameid
    
class Betting(models.Model):
    user = models.ForeignKey(User, on_delete=models.DO_NOTHING)
    period_id = models.CharField(max_length=300)
    betting_for = models.CharField(max_length=300)
    amount = models.DecimalField(max_digits= 15, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.user.phone_number} {self.period_id}" 

class Result(models.Model):
    period_id = models.CharField(max_length=300)
    price = models.DecimalField(max_digits=15, decimal_places=2)
    number = models.CharField(max_length=10)
    color = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.period_id

class UserResult(models.Model):
    user = models.ForeignKey(User, on_delete=models.DO_NOTHING)
    period_id = models.CharField(max_length=300)
    win_price = models.DecimalField(max_digits=15, decimal_places=2)
    win_for = models.CharField(max_length=10)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.user.phone_number} {self.period_id}"

class GameSettings(models.Model):
    current_gameid = models.CharField(max_length=300)
    
    def __str__(self) -> str:
        return f"Game Settings"

class APKUpload(models.Model):
    file = models.FileField(upload_to="apks/")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.file.url

class SiteSetting(SingletonModel):
    contact_number = models.CharField(max_length=20, blank=True)
    email = models.CharField(max_length=300, blank=True)
    telegram_number = models.CharField(max_length=20, blank=True)
    telegram_link = models.CharField(max_length=400, blank=True)
    referrral_bonus = models.DecimalField(max_digits=15, decimal_places=2)
    upi_ids = models.CharField(max_length=900, blank=True)
    winning_tax_pc = models.IntegerField(default=0)
    recharge_tax_pc = models.IntegerField(default=0)

    def __str__(self) -> str:
        return f"settings"

class ManualResult(models.Model):
    CHOICE = [
        ('r', 'Red'),
        ('g', 'Green'),
        ('rv', 'Red + Violet'),
        ('gv', 'Green + Violet'),
        ('n', 'None')
    ]
    gameid = models.CharField(max_length=300)
    color = models.CharField(default='n', max_length=5, choices=CHOICE)

    def __str__(self):
        return self.gameid
    