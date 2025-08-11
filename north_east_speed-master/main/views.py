from django.shortcuts import render, redirect
from django.conf import settings
from django.contrib.auth.decorators import login_required

from .models import Prize, UserAddress, PrizeCatagory
from users.models import CustomUser

from .forms import UserAddressForm, AddressUpdateForm

def home_view(request):
	categories = PrizeCatagory.objects.all()
	prizes = {}
	for category in categories:
		filtered_prizes = Prize.objects.filter(catergory=category)
		prizes[category] = filtered_prizes

	context = {'prizes': prizes, 'categories': categories}
	return render(request, 'home.html', context)

def about_us_view(request):
	return render(request, 'about_us.html', {})

def gallery_view(request):
	return render(request, 'gallery.html', {})

@login_required
def address_add_view(request, id):
	user = CustomUser.objects.get(id=id)
	if request.method == "POST":
		form = UserAddressForm(request.POST)
		if form.is_valid():
			address = form.save(commit=False)
			address.user = user
			address.save()
			user.profile.address_created = True
			user.profile.save()
			return redirect("users-profile", username=user.username)
	else:
		form = UserAddressForm()
		context = {"form": form}
	return render(request, "address.html", context)

@login_required
def address_update_view(request, id):
	user = CustomUser.objects.get(id=id)
	address = UserAddress.objects.get(user=user)
	if request.method == "POST":
		form = AddressUpdateForm(request.POST, instance=address)
		if form.is_valid():
			form.save()
			return redirect("users-profile", username=user.username)
	else:
		form = AddressUpdateForm(instance=address)
	context = {"form": form}
	return render(request, "address.html", context)