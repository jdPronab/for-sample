from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib.auth.hashers import check_password, make_password

from django.contrib.auth import login, logout, authenticate 
from django.contrib import messages
from django.contrib.auth.forms import AuthenticationForm

from django.db.models import Count, F
from .models import CustomUser, Profile, UserReferral
from main.models import UserAddress, UserAchievements, Achievement


from .decorators import verification_required

from .forms import (CustomUserCreationForm, 
                    ProfileUpdateForm,
                    CustomAuthForm,
                    VerifyForm,
                    OtpResendForm,
                    PasswordResetForm,
                    NewPasswordForm,
                    AddReferrerForm)
from main.forms import UserAddressForm

from . import verify




@login_required
def profile(request, username):
    address = None
    referrals = UserReferral.objects.filter(referrer=request.user)
    achievements = UserAchievements.objects.filter(user=request.user)
    if request.user.profile.address_created:
        address = UserAddress.objects.get(user=request.user)
    context = {'address': address, 'referrals': referrals, 'achievements': achievements}
    return render(request, 'profile.html', context)

@login_required
def profile_update_view(request, id):
    user = CustomUser.objects.get(id=id)
    if request.method == "POST":
        form = ProfileUpdateForm(request.POST, instance=user.profile)
        if form.is_valid():
            form.save()
            return redirect("users-profile", user.username)

    form = ProfileUpdateForm(instance=user.profile)
    context = {'form': form}
    return render(request, 'profile_update.html', context)


def login_view(request):
    if request.method == "POST":
        form = CustomAuthForm(request, data=request.POST)
        if form.is_valid():
            phone_number = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(phone_number=phone_number, password=password)
            if user is not None:
                login(request, user)
                messages.info(request, f"You are now logged in as {user.phone_number}.")
                return redirect("users-profile", username=user.username)
            else:
                messages.error(request,"Invalid mobile number or password.")
        else:
            messages.error(request,"Invalid username or password.")
    form = CustomAuthForm()
    return render(request, 'login.html', {'form': form})

def register_view(request):
    if request.method == "POST":
        print(request.POST)
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            phone_number = form.cleaned_data.get('phone_number')
            print(phone_number)
            password = form.cleaned_data.get('password1')
            user = authenticate(phone_number=phone_number, password=password)
            if user is not None:
                login(request, user)
                messages.info(request, f"You are now logged in as {user.phone_number}.")
                verify.send(phone_number)
                return redirect("verify-register")
            else:
                messages.error(request,"Invalid username or password.")
        else:
            messages.error(request,"Invalid username or password.")
    else:
        form = CustomUserCreationForm()
    return render(request, 'register.html', {'form': form})


@login_required
def verify_view(request):
    if request.method == 'POST':
        form = VerifyForm(request.POST)
        if form.is_valid():
            code = form.cleaned_data.get('code')
            if verify.check(request.user.phone_number, code):
                request.user.profile.is_verified = True
                request.user.save()
                return redirect('add-referral', phone_number=request.user.phone_number)
            else:
                return redirect('otp_resend')
    else:
        form = VerifyForm()
    return render(request, 'verify.html', {'form': form})

def logout_view(request):
    logout(request)
    messages.info(request, "You have successfully logged out.") 
    return redirect("home")

@login_required
def otp_resend_view(request):
    if request.method == "POST":
        verify.send(request.user.phone_number)
        return redirect("verify-register")
    else:
        form = OtpResendForm()
    return render(request, 'resend_otp.html', {'form': form})

def reset_password_view(request):
    if request.method == "POST":
        form = PasswordResetForm(request.POST)
        if form.is_valid():
            phone_number = form.cleaned_data.get('phone_number')
            verify.send(phone_number)
            return redirect("verify_password_reset", phone_number=phone_number)
    else:
        form = PasswordResetForm()
    context = {'form': form}
    return render(request, "reset_password.html", context)

def verify_reset_password_view(request, phone_number):
    if request.method == "POST":
        form = VerifyForm(request.POST)
        if form.is_valid():
            code = form.cleaned_data.get('code')
            if verify.check(phone_number, code):
                return redirect('enter_new_password', phone_number=phone_number)
            else:
                return redirect("resend_otp_password_reset", phone_number=phone_number)
    else:
        form = VerifyForm()
    context = {'form': form}
    return render(request, "verify_reset_password.html", context)

def resend_otp_view(request, phone_number):
    if request.method == "POST":
        verify.send(phone_number)
        return redirect("verify_password_reset", phone_number=phone_number)
    else:
        form = OtpResendForm()
    context = {'form': form}
    return render(request, "resend_otp_reset_passowrd.html", context)

def enter_new_password_view(request, phone_number):

    #TODO:// Add a way to return to the enter new password view if the password1 and password2
    # does not match

    user = CustomUser.objects.get(phone_number=phone_number)
    if request.method == "POST":
        form = NewPasswordForm(request.POST)
        if form.is_valid():
            password1 = form.cleaned_data.get("password1")
            password2 = form.cleaned_data.get("password2")
            if password1 == password2:
                user.password = make_password(password1)
                user.save()
            return redirect('user-login')
    else:
        form = NewPasswordForm()
    context = {'form': form}
    return render(request, "enter_new_password.html", context)


#TODO:// find a better url for redirect if the user is not verified
# this one redirect to resend otp page 
@verification_required
def add_referrer_view(request, phone_number):
    user = CustomUser.objects.get(phone_number=phone_number)
    achievemets = Achievement.objects.all()
    if request.method == "POST":
        form = AddReferrerForm(request.POST)
        if form.is_valid():
            ref_code = form.cleaned_data.get('referral_code')
            referrer_profile = Profile.objects.get(referral_code=ref_code)
            referrer = referrer_profile.user
            UserReferral.objects.create(referrer=referrer, referred=user)
            referrals_count = UserReferral.objects.filter(referrer=referrer).count()
            unlocked_achievements = UserAchievements.objects.filter(user=referrer)
            for achievement in achievemets:
                if referrals_count >= achievement.threshold:
                    if achievement not in unlocked_achievements:
                        UserAchievements.objects.create(user=referrer, achievement=achievement)
            return redirect('users-profile', username=user.username)
    else:
        form = AddReferrerForm()
    context = {"form": form}
    return render(request, "add_referrer.html", context)
