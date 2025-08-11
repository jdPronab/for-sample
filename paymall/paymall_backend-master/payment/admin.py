from django.contrib import admin
from .models import Payment, UserPayment

admin.site.register(Payment)
admin.site.register(UserPayment)
