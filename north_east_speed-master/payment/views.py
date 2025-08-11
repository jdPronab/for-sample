from django.contrib.auth import login, logout, authenticate 
from django.shortcuts import render, redirect
from .models import PaymentOrder
from django.views.decorators.csrf import csrf_exempt
import razorpay
from django.conf import settings
from .constants import PaymentStatus
from django.views.decorators.csrf import csrf_exempt
import json

from users.models import CustomUser

def order_payment(request):
    user = request.user
    amount = 1000 # a fix amount
    client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
    razorpay_order = client.order.create(
        {"amount": int(amount) * 100, "currency": "INR", "payment_capture": "1"}
    )
    order = PaymentOrder.objects.create(
        user=user, amount=amount, provider_order_id=razorpay_order["id"]
    )
    order.save()
    return render(
        request,
        "payment.html",
        {
            "callback_url": "http://localhost:8000" + "/payment/callback/",
            "razorpay_key": settings.RAZORPAY_KEY_ID,
            "order": order,
        },
    )


@csrf_exempt
def callback(request):
    def verify_signature(response_data):
        client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
        return client.utility.verify_payment_signature(response_data)

    if "razorpay_signature" in request.POST:
        payment_id = request.POST.get("razorpay_payment_id", "")
        provider_order_id = request.POST.get("razorpay_order_id", "")
        signature_id = request.POST.get("razorpay_signature", "")
        order = PaymentOrder.objects.get(provider_order_id=provider_order_id)
        order.payment_id = payment_id
        order.signature_id = signature_id
        order.save()
        user = order.user
        if verify_signature(request.POST):
            order.status = PaymentStatus.SUCCESS
            order.save()
            user.profile.paid = True
            user.profile.save()
            return redirect("payment-success", user.id)
        else:
            order.status = PaymentStatus.FAILURE
            order.save()
            return redirect("payment-failed", user.id)
    else:
        payment_id = json.loads(request.POST.get("error[metadata]")).get("payment_id")
        provider_order_id = json.loads(request.POST.get("error[metadata]")).get(
            "order_id"
        )
        order = PaymentOrder.objects.get(provider_order_id=provider_order_id)
        order.payment_id = payment_id
        order.status = PaymentStatus.FAILURE
        order.save()
        return render(request, "callback.html", context={"status": order.status})

def success(request, id):
    _user = CustomUser.objects.get(id=id)
    login(request, _user)
    return render(request, "success.html", {'user': _user})

def failed(request, id):
    _user = CustomUser.objects.get(id=id)
    login(request, _user)
    return render(request, "failed.html", {'user': _user})