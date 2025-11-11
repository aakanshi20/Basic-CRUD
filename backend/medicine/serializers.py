from rest_framework import serializers
from .models import Medicine


class MedicineSerializers(serializers.ModelSerializer):
    class Meta:
        model = Medicine
        fields = '__all__'  