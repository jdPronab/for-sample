from django.urls import path

from . import views

urlpatterns = [
	path('', views.home_view, name='home'),
	path('about_us/', views.about_us_view, name='about-us'),
	path('gallery/', views.gallery_view, name='gallery'),
	path('address/<int:id>/add', views.address_add_view, name='address_add'),
	path('address/<int:id>/update', views.address_update_view, name='address_update'),
]
