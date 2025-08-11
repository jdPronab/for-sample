from django.contrib.auth.forms import UserCreationForm, UserChangeForm
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm 
from django.conf import settings
from django import forms
from django.forms.widgets import PasswordInput, TextInput


from phonenumber_field.formfields import PhoneNumberField

from .models import CustomUser, Profile


User = settings.AUTH_USER_MODEL

class CustomUserCreationForm(UserCreationForm):
    phone_number = forms.CharField(max_length=20, required=True, widget=TextInput(attrs={'placeholder': 'Mobile number'}))

    class Meta:
        model = CustomUser
        fields = ( 'username', 'phone_number',)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['username'].widget.attrs.update({'placeholder': 'Username'})        
        self.fields['password1'].widget.attrs.update({'placeholder': 'Password'})        
        self.fields['password2'].widget.attrs.update({'placeholder': 'Confirm password'})

    def clean_phone_number(self):
        short_phone_number = self.cleaned_data["phone_number"]
        phone_number = f'+91{short_phone_number}'
        return phone_number



class CustomUserChangeForm(UserChangeForm):

    class Meta:
        model = CustomUser
        fields = ('username',)


class ProfileUpdateForm(forms.ModelForm):

    class Meta:
        model = Profile
        fields = ('first_name', 'last_name', 'gender', 'bio')

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['first_name'].widget.attrs.update({'placeholder': 'First Name'})
        self.fields['last_name'].widget.attrs.update({'placeholder': 'Last Name'})
        self.fields['gender'].widget.attrs.update({'placeholder': 'Gender'})
        self.fields['bio'].widget.attrs.update({'placeholder': 'Your bio'})

class CustomAuthForm(AuthenticationForm):
    username = forms.CharField(widget=TextInput(attrs={'placeholder': 'Mobile number'}))
    password = forms.CharField(widget=PasswordInput(attrs={'placeholder':'Password'}))

    def clean_username(self):
        short_phone_number = self.cleaned_data["username"]
        username = f'+91{short_phone_number}'
        return username

class VerifyForm(forms.Form):
    code = forms.CharField(max_length=8, required=True, help_text='Enter code', widget=TextInput(attrs={'placeholder': 'Enter OTP'}))

class OtpResendForm(forms.Form):
    pass

class PasswordResetForm(forms.Form):
    phone_number = forms.CharField(max_length=15, widget=TextInput(attrs={'placeholder': 'Mobile number'}))

    def clean_phone_number(self):
        short_phone_number = self.cleaned_data["phone_number"]
        phone_number = f'+91{short_phone_number}'
        return phone_number

class NewPasswordForm(forms.Form):
    password1 = forms.CharField(max_length=250, min_length=8, widget=TextInput(attrs={'placeholder': 'New Password'}))
    password2 = forms.CharField(max_length=250, min_length=8, widget=TextInput(attrs={'placeholder':'Confirm Password'}))

class AddReferrerForm(forms.Form):
    referral_code = forms.CharField(max_length=6, widget=TextInput(attrs={'placeholder': 'Referral Code'}))
