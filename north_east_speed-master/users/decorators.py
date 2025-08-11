from django.contrib.auth.decorators import user_passes_test

def verification_required(function):
	return user_passes_test(lambda u : u.profile.is_verified, login_url='/register/resend_otp')(function)