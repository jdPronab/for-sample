from django.urls import path

from . import views

from django.contrib.auth import views as auth_views
from .forms import CustomAuthForm

urlpatterns = [
	path('profile/<username>', views.profile, name='users-profile'),
	path('profile/<int:id>/update/', views.profile_update_view, name='users-profile-update'),
	path('login/', views.login_view, name='user-login'),
	path('register/', views.register_view, name='user-register'),
	path('register/verify/', views.verify_view, name='verify-register'),
	path('register/resend_otp/', views.otp_resend_view, name='otp_resend'),
	path('logout/', views.logout_view, name='user-logout'),
	path('reset_password/', views.reset_password_view, name='password_reset'),
	path('reset_password/<phone_number>/verify/', views.verify_reset_password_view, name='verify_password_reset'),
	path('reset_password/<phone_number>/otp/resend/', views.resend_otp_view, name='resend_otp_password_reset'),
	path('reset_password/<phone_number>/new/password/', views.enter_new_password_view, name='enter_new_password'),
	path('referral/<phone_number>/add/', views.add_referrer_view, name='add-referral'),
]
