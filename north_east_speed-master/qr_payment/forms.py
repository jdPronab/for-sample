from django import forms

from .models import QrPayment

class UploadScreenshot(forms.ModelForm):
    
    class Meta:
        model = QrPayment
        exclude =['user', 'created_at', 'modified_at']
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['image'].widget.attrs.update({'placeholder': 'Upload Screenshot'})
        self.fields['upi_transaction_id'].widget.attrs.update({'placeholder': 'UPI Transaction ID'})