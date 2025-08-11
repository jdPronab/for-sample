from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Payment(models.Model):

    amount = models.DecimalField(max_digits=15, decimal_places=2)
    transaction_id = models.CharField(max_length=200)
    transaction_date = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.transaction_id
    
class UserPayment(models.Model):
    user = models.ForeignKey(User, on_delete=models.DO_NOTHING, related_name="user_payments")
    payment = models.ForeignKey(Payment, on_delete=models.DO_NOTHING, related_name="payment")

    def __str__(self) -> str:
        return self.user.phone_number