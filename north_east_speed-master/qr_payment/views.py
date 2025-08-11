from django.shortcuts import render, redirect

from .forms import UploadScreenshot
from .models import QrUploader
from users.models import CustomUser

def order_qr_payment(request):
    codes = QrUploader.objects.all()
    context = {"codes": codes}
    return render(request, "qr_payment.html", context)

def upload_screenshot(request, id):
    user = CustomUser.objects.get(id=id)
    if request.method == "POST":
        print(request.FILES)
        form = UploadScreenshot(request.POST, request.FILES)
        print(form)
        print(form.is_valid())
        if form.is_valid():
            print("I am inside")
            qr_payment = form.save(commit=False)
            qr_payment.user = user
            qr_payment.save()
            print("saved!!")
            return redirect("users-profile", username=user.username)
    
    form = UploadScreenshot()
    context = {'form': form}
    return render(request, "upload_screenshot.html", context)
