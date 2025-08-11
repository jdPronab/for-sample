from django.contrib import admin

from .models import (UserReferral, BankCard, 
                     UserBankCard, Wallet, 
                     Withdrawal, GameId,
                     Result, Betting,
                     GameSettings, UserResult,
                     Recharge, APKUpload,
                     SiteSetting, ManualResult)

admin.site.register(UserReferral)
admin.site.register(BankCard)                      
# admin.site.register(UserBankCard)
admin.site.register(Wallet)
admin.site.register(Withdrawal)
admin.site.register(GameId)
admin.site.register(Result)
admin.site.register(UserResult)
admin.site.register(Betting)
admin.site.register(GameSettings)
admin.site.register(Recharge)
admin.site.register(APKUpload)
admin.site.register(SiteSetting)
admin.site.register(ManualResult)