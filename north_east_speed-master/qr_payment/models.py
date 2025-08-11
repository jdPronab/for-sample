from django.db import models
from django.conf import settings

User = settings.AUTH_USER_MODEL

class QrUploader(models.Model):
    text = models.CharField(max_length=300)
    code_image = models.ImageField(upload_to='qr_code_images')

class QrPayment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="qr_payments")
    image = models.ImageField(upload_to="qr_payments")
    upi_transaction_id = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    modified_at = models.DateTimeField(auto_now=True)

