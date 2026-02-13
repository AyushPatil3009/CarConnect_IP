from rest_framework import serializers
from .models import Car

class CarSerializer(serializers.ModelSerializer):
    class Meta:
        model = Car
        fields = '__all__'

from .models import Message

class MessageSerializer(serializers.ModelSerializer):
    # Optional: Display car details in the message serializer
    car_make = serializers.ReadOnlyField(source='car.make')
    car_model = serializers.ReadOnlyField(source='car.model')

    class Meta:
        model = Message
        fields = '__all__'
        read_only_fields = ['car']