from django.urls import path, include

from . import views

urlpatterns = [
	path('', views.order_qr_payment, name="qr_payment"),
    path('<int:id>/upload/', views.upload_screenshot, name="upload_screenshot")
]