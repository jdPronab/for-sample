from django.shortcuts import render
from django.http import HttpResponse
from django.conf import settings

from .forms import CustomUserCreationForm


def create_user(request):
    if request.method == "POST":
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            return HttpResponse("Saved")
    else:
        form = CustomUserCreationForm()

    return render(request, "home.html", {"form": form})
