from django.urls import path
from . import views

urlpatterns = [
	path('', views.order_payment, name="payment"),
	path('callback/', views.callback, name="callback"),
	path('<int:id>/success/', views.success, name="payment-success"),
	path('<int:id>/failed/', views.failed, name="payment-failed"),
]