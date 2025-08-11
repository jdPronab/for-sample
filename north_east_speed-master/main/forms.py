from django import forms

from django.conf import settings

from .models import UserAddress

class UserAddressForm(forms.ModelForm):

    class Meta:
        model = UserAddress
        exclude = ['user']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['village'].widget.attrs.update({'placeholder': 'Village'})
        self.fields['post_office'].widget.attrs.update({'placeholder': 'Post Office'})
        self.fields['police_station'].widget.attrs.update({'placeholder': 'Police Station'})
        self.fields['district'].widget.attrs.update({'placeholder': 'District'})
        self.fields['state'].widget.attrs.update({'placeholder': 'State'})
        self.fields['pin_code'].widget.attrs.update({'placeholder': 'Pin code'})

class AddressUpdateForm(forms.ModelForm):

    class Meta:
        model = UserAddress
        exclude = ['user']

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['village'].widget.attrs.update({'placeholder': 'Village'})
        self.fields['post_office'].widget.attrs.update({'placeholder': 'Post Office'})
        self.fields['police_station'].widget.attrs.update({'placeholder': 'Police Station'})
        self.fields['district'].widget.attrs.update({'placeholder': 'District'})
        self.fields['state'].widget.attrs.update({'placeholder': 'State'})
        self.fields['pin_code'].widget.attrs.update({'placeholder': 'Pin code'})
