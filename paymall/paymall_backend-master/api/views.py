from django.shortcuts import render
from django.contrib.auth import get_user_model
from django.db.models import Q
from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from django.http import Http404
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.authtoken.models import Token
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
import decimal
from . import verify

from users.serializers import CustomUserSerializer
from paymall.serializers import (UserReferralSerializer, 
                                 UserBankCardSerializer, 
                                 BankCardSerializer, \
                                 WalletSerializer,
                                 WithdrawalSerializer,
                                 GameIdSerializer,
                                 ResultSerializer,
                                 UserResultSerializer,
                                 BettingSerializer,
                                 RechargeSerializer,
                                 APKUploadSerializer,
                                 ManualResultSerializer,
                                 SiteSettingSerializer)
from .serializers import (CreateUserSerializer)
from paymall.models import (UserReferral,
                            BankCard,
                            UserBankCard,
                            Wallet,
                            Withdrawal,
                            GameId,
                            Result,
                            UserResult,
                            Betting,
                            Recharge,
                            APKUpload,
                            ManualResult,
                            SiteSetting)
from users.models import CustomUser

User = get_user_model()


class CreateUserAPIView(generics.CreateAPIView):
    serializer_class = CreateUserSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        # We create a token than will be used for future auth
        token = Token.objects.create(user=serializer.instance)
        token_data = {"token": token.key}
        return Response(
            {**serializer.data, **token_data},
            status=status.HTTP_201_CREATED,
            headers=headers
        )

class LogoutUserAPIView(APIView):
    queryset = get_user_model().objects.all()

    def get(self, request, format=None):
        # simply delete the token to force a login
        request.user.auth_token.delete()
        return Response(status=status.HTTP_200_OK)

class CurrentUserView(APIView):
    def get(self, request):
        serializer = CustomUserSerializer(request.user)
        return Response(serializer.data)

class GetUserView(APIView):
    def get_object(self, id):
        try:
            return CustomUser.objects.get(id=id)
        except CustomUser.DoesNotExist:
            raise Http404
        
    def get(self, request, id):
        user = self.get_object(id)
        print(user)
        serializer = CustomUserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)


class AddReferralAPIView(APIView):
    def post(self, request, format=None):
        passed_code = request.data.get('code')
        if passed_code == '':
            return Response(status=status.HTTP_200_OK)
        referrer = CustomUser.objects.get(referral_code=passed_code)
        wallet = referrer.wallet
        sitesettings = SiteSetting.load()
        wallet.balance += decimal.Decimal(sitesettings.referrral_bonus)
        wallet.save()
        data = {'referrer': referrer.id, 'referred': request.user.id}
        serializer = UserReferralSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class BalanceAPIView(APIView):
    
    def get(self, request, format=None):
        wallet = request.user.wallet
        serializer = WalletSerializer(wallet)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    # do the math in frontend
    def put(self, request, format=None):
        wallet = request.user.wallet
        balance = request.data.get('balance')
        # balance = str(balance)[:str(balance).index('.') + 3]
        balance = decimal.Decimal(balance).quantize(decimal.Decimal('1.00'))
        data = {"balance": balance, "user": request.user.id}
        serializer = WalletSerializer(wallet, data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserReferralsLevel1APIView(APIView):
    def get(self, request, format=None):
        all_referrals = UserReferral.objects.filter(referrer=request.user.id)
        serializer = UserReferralSerializer(all_referrals, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class UserReferralsLevel2APIView(APIView):
    def get(self, request, format=None):
        all_level1_referrals = UserReferral.objects.filter(referrer=request.user.id)
        all_level2_referrals = []
        for referral in all_level1_referrals:
            the_user = referral.referred
            the_referrals = UserReferral.objects.filter(referrer=the_user.id)
            for ref in the_referrals:
                all_level2_referrals.append(ref)
        print(all_level2_referrals)
        serializer = UserReferralSerializer(all_level2_referrals, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class UserReferralsLevel3APIView(APIView):
    def get(self, request, format=None):
        all_level1_referrals = UserReferral.objects.filter(referrer=request.user.id)
        all_level2_referrals = []
        for referral in all_level1_referrals:
            the_user = referral.referred
            the_referrals = UserReferral.objects.filter(referrer=the_user.id)
            for ref in the_referrals:
                all_level2_referrals.append(ref)
        
        all_level3_referrals = []
        for referral in all_level2_referrals:
            the_user = referral.referred
            the_referrals = UserReferral.objects.filter(referrer=the_user.id)
            for ref in the_referrals:
                all_level3_referrals.append(ref)
        serializer = UserReferralSerializer(all_level3_referrals, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class GameIdAPIView(APIView):
    def get(self, request, format=None):
        # make sure send the current game or handle it from frontend
        # 
        current_game = GameId.objects.last()
        serializer = GameIdSerializer(current_game)
        return Response(serializer.data, status=status.HTTP_200_OK)

class ResultAPIView(APIView):
    def get(self, request, format=None):
        last_hundred_results = Result.objects.all().order_by('-id')[:100]
        serializer = ResultSerializer(last_hundred_results, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class ResultPaginationAPIView(APIView):
    
    def get(self, request, format=None):
        data = []
        nextPage = 1
        previousPage = 1
        results = Result.objects.all().order_by('-id')
        # print(request.query_params.get('page'))
        page = request.query_params.get('page', 1)
        paginator = Paginator(results, 10)
        try:
            data = paginator.page(page)
        except PageNotAnInteger:
            data = paginator.page(1)
        except EmptyPage:
            data = paginator.page(paginator.num_pages)

        serializer = ResultSerializer(data,context={'request': request}, many=True)
        if data.has_next():
            nextPage = data.next_page_number()
        if data.has_previous():
            previousPage = data.previous_page_number()
        
        return Response({'data': serializer.data , 'count': paginator.count, 'numpages' : paginator.num_pages, 'nextlink': '/pageresult/?page=' + str(nextPage), 'prevlink': '/pageresult/?page=' + str(previousPage)})

class BettingAPIView(APIView):
    def post(self, request, format=None):
        user = request.user.id
        data = {"user": user, 
                "period_id": request.data.get("period_id"), 
                "betting_for": request.data.get("betting_for"),
                "amount": request.data.get("amount")}
        serializer = BettingSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class RechargeAPIView(APIView):
    def get(self, request, format=None):
        results = Recharge.objects.filter(user=request.user.id)
        serializer = RechargeSerializer(results, many=True)
        return Response(serializer.data)
    
    def post(self, request, format=None):
        data = {
            "user": request.user.id,
            "amount": request.data.get("amount"),
            "upi_ref": request.data.get("upi_ref"),
        }
        serializer = RechargeSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class WithdrawalAPIView(APIView):
    def get(self, request, format=None):
        # results = Withdrawal.objects.filter(Q(accepted=False) & Q(rejected=False))
        results = Withdrawal.objects.filter(user=request.user.id)
        serializer = WithdrawalSerializer(results, many=True)
        return Response(serializer.data)
    
    def post(self, request, format=None):
        data = {
            "user": request.user.id,
            "amount": request.data.get("amount")
        }
        serializer = WithdrawalSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class OtpSendAPIView(APIView):
    permission_classes = [AllowAny]
    def post(self, request, format=None):
        phone = request.data.get('phone')
        verify.send(phone)
        return Response(status=status.HTTP_200_OK)

class OtpCheckAPIView(APIView):
    permission_classes = [AllowAny]
    def post(self, request, format=None):
        phone = request.data.get('phone')
        code = request.data.get('code')
        if verify.check(phone, code):
            return Response(status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)

class BankCardAPIView(APIView):
    def get(self, request, format=None):
        cards = BankCard.objects.filter(user=request.user.id)
        serializer = BankCardSerializer(cards, many=True)
        return Response(serializer.data)

    def post(self, request, format=None):
        serializer = BankCardSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Admin api

class AdminRechargeAPIView(APIView):
    def get(self, request, format=None):
        results = Recharge.objects.filter(Q(accepted=False) & Q(rejected=False))
        serializer = RechargeSerializer(results, many=True)
        return Response(serializer.data)

class AdminRechargeUpdateAPIView(APIView):
    def get_object(self, pk):
        try:
            return Recharge.objects.get(pk=pk)
        except Recharge.DoesNotExist:
            raise Http404
        
    def put(self, request, pk, format=None):
        recharge = self.get_object(pk)
        user = recharge.user
        wallet = user.wallet
        print(user, wallet)
        if request.data.get("accepted"):
            if request.data.get("accepted"):
                sitesettings = SiteSetting.load()
                final = recharge.amount - recharge.amount * decimal.Decimal((sitesettings.recharge_tax_pc / 100))
                wallet.balance += final
                wallet.save()
        serializer = RechargeSerializer(recharge, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdminWithdrawalAPIView(APIView):
    def get(self, request, format=None):
        results = Withdrawal.objects.filter(Q(accepted=False) & Q(rejected=False))
        serializer = WithdrawalSerializer(results, many=True)
        return Response(serializer.data)

class AdminWithdrawalUpdateAPIView(APIView):
    def get_object(self, pk):
        try:
            return Withdrawal.objects.get(pk=pk)
        except Withdrawal.DoesNotExist:
            raise Http404
        
    def put(self, request, pk, format=None):
        withdraw = self.get_object(pk)
        user = withdraw.user
        wallet = user.wallet
        # print(user, wallet)
        if request.data.get("rejected"):
            if request.data.get("rejected"):
                wallet.balance += withdraw.amount
                wallet.save()
        serializer = WithdrawalSerializer(withdraw, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AdminBankCardAPIView(APIView):
    def get(self, request, pk, format=None):
        cards = BankCard.objects.filter(user=pk)
        serializer = BankCardSerializer(cards, many=True)
        return Response(serializer.data)

class APKAPIView(APIView):
    def get(self, request, format=None):
        apk = APKUpload.objects.last()
        serializer =  APKUploadSerializer(apk)
        return Response(serializer.data)

class ManualResultAPIView(APIView):
    # get only the last one, the others are not nessary
    def get(self, request, format=None):
        result = ManualResult.objects.last()
        serializer = ManualResultSerializer(result)
        return Response(serializer.data, status=status.HTTP_200_OK)


class ManualResultGetAPIView(APIView):
    def get_object(self, pk):
        try:
            return ManualResult.objects.get(pk=pk)
        except ManualResult.DoesNotExist:
            raise Http404
    
    # update what the winning color is
    def put(self, request, pk, format=None):
        result = self.get_object(pk)
        serializer = ManualResultSerializer(result, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SiteSettingAPIView(APIView):
    def get(self, request, format=None):
        setting = SiteSetting.load()
        serializer = SiteSettingSerializer(setting)
        return Response(serializer.data, status=status.HTTP_200_OK)

class OrderPaginationAPIView(APIView):
    def get(self, request, format=None):

        orders = []

        current_game = GameId.objects.last()
        bettings = Betting.objects.filter(user=request.user).order_by('-created_at')[:10]
        
        order = {
            'gameid': None,
            'bet_for': None,
            'bet_price': None,
            'winner_color': None,
            'winner_number': None,
            'win_price': None,
        }

        for bet in bettings:
            order['gameid'] = bet.period_id
            order['bet_for'] = bet.betting_for
            order['bet_price'] = str(bet.amount)
            if bet.period_id == current_game.gameid:
                order['winner_color'] = 'Wait'
                order['winner_number'] = 'Wait'
                order['win_price']= 'Wait'
            else: 
                try:
                    result = Result.objects.get(period_id=bet.period_id)
                except Result.MultipleObjectsReturned:
                    result = Result.objects.filter(period_id=bet.period_id).order_by('-created_at')[0]
                except Result.DoesNotExist:
                    result = None
                if result != None:
                    order['winner_number'] = result.number
                    order['winner_color'] = result.color

                    if (bet.betting_for == result.color or
                        bet.betting_for == result.number):
                        doubled = bet.amount * 2
                        sitesettings = SiteSetting.load()
                        price = doubled - (doubled * decimal.Decimal((sitesettings.winning_tax_pc / 100)))
                        price = str(price)[:str(price).index('.') + 3]
                        order['win_price'] = f"+{price}"
                    else:
                        order['win_price'] = f"-{bet.amount}"
                else:
                    order['winner_number'] = 'Nill'
                    order['winner_color'] = 'Nill'
                    order['win_price']= 'Nill'
            
            orders.append(order)
            order = {
                'gameid': None,
                'bet_for': None,
                'bet_price': None,
                'winner_color': None,
                'winner_number': None,
                'win_price': None,
            }
        
        return Response({'data': orders})

class AllOrdersAPIView(APIView):
    def get(self, request, format=None):

        orders = []

        current_game = GameId.objects.last()
        bettings = Betting.objects.filter(user=request.user).order_by('-created_at')
        
        order = {
            'gameid': None,
            'bet_for': None,
            'bet_price': None,
            'winner_color': None,
            'winner_number': None,
            'win_price': None,
        }

        for bet in bettings:
            order['gameid'] = bet.period_id
            order['bet_for'] = bet.betting_for
            order['bet_price'] = bet.amount
            if bet.period_id == current_game.gameid:
                order['winner_color'] = 'Wait'
                order['winner_number'] = 'Wait'
                order['win_price']= 'Wait'
            else: 
                try:
                    result = Result.objects.get(period_id=bet.period_id)
                except Result.MultipleObjectsReturned:
                    result = Result.objects.filter(period_id=bet.period_id).order_by('-created_at')[0]
                except Result.DoesNotExist:
                    result = None
                if result != None:
                    order['winner_number'] = result.number
                    order['winner_color'] = result.color

                    if (bet.betting_for == result.color or
                        bet.betting_for == result.number):
                        doubled = bet.amount * 2
                        sitesettings = SiteSetting.load()
                        price = doubled - (doubled * decimal.Decimal((sitesettings.winning_tax_pc / 100)))
                        price = str(price)[:str(price).index('.') + 3]
                        order['win_price'] = f"+{price}"
                    else:
                        order['win_price'] = f"-{bet.amount}"
                else:
                    order['winner_number'] = 'Nill'
                    order['winner_color'] = 'Nill'
                    order['win_price']= 'Nill'
            
            orders.append(order)
            order = {
                'gameid': None,
                'bet_for': None,
                'bet_price': None,
                'winner_color': None,
                'winner_number': None,
                'win_price': None,
            }
        
        return Response({'data': orders})