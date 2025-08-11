from rest_framework import serializers

from paymall.models import (UserReferral, 
                            UserBankCard,
                            BankCard,
                            Wallet,
                            Withdrawal,
                            GameId,
                            Result,
                            UserResult,
                            GameSettings,
                            Betting,
                            Recharge,
                            APKUpload,
                            SiteSetting,
                            ManualResult) 


class UserReferralSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserReferral
        fields = '__all__'

class UserBankCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserBankCard
        fields = '__all__'

class BankCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = BankCard
        fields = '__all__'

class WalletSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wallet
        fields = '__all__'

class RechargeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Recharge
        fields = '__all__'

class WithdrawalSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Withdrawal
        fields = '__all__'

class GameIdSerializer(serializers.ModelSerializer):
    class Meta: 
        model = GameId
        fields = '__all__'

class ResultSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Result
        fields = '__all__'

class UserResultSerializer(serializers.ModelSerializer):
    class Meta: 
        model = UserResult
        fields = '__all__'

class BettingSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Betting
        fields = '__all__'

class GameSettingsSerializer(serializers.ModelSerializer):
    class Meta: 
        model = GameSettings
        fields = '__all__'

class APKUploadSerializer(serializers.ModelSerializer):
    class Meta:
        model = APKUpload
        fields = '__all__'

class SiteSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSetting
        fields = '__all__'

class ManualResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = ManualResult
        fields = '__all__'
