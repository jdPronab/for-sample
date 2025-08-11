from django.test import TestCase

from rest_framework.test import APIClient
from rest_framework.authtoken.models import Token

token = Token.objects.get(phone_number='1111111111')
client = APIClient()
client.login(username='1111111111', password='asdf_123')
client.post('referral/add', {'code': 'NhWgaK'}, format='json')