from django.contrib import admin


from .models import QrUploader, QrPayment

admin.site.register(QrUploader)
admin.site.register(QrPayment)
