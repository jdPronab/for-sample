from django.contrib import admin

from .models import Prize, Achievement, UserAddress, PrizeCatagory

admin.site.register(Prize)
admin.site.register(Achievement)
admin.site.register(UserAddress)
admin.site.register(PrizeCatagory)