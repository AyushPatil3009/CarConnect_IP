from django.db import models
from django.contrib.auth.models import User

# Choices for dropdown menus
FUEL_CHOICES = [
    ('Petrol', 'Petrol'),
    ('Diesel', 'Diesel'),
    ('CNG', 'CNG'),
    ('Electric', 'Electric'),
    ('Hybrid', 'Hybrid'),
]

TRANSMISSION_CHOICES = [
    ('Manual', 'Manual'),
    ('Automatic', 'Automatic'),
]

OWNER_CHOICES = [
    ('1st Owner', '1st Owner'),
    ('2nd Owner', '2nd Owner'),
    ('3rd Owner', '3rd Owner'),
    ('4+ Owner', '4+ Owner'),
]

BODY_TYPE_CHOICES = [
    ('SUV', 'SUV'),
    ('Sedan', 'Sedan'),
    ('Hatchback', 'Hatchback'),
    ('Coupe', 'Coupe'),
    ('Convertible', 'Convertible'),
    ('Minivan', 'Minivan'),
    ('Pickup Truck', 'Pickup Truck'),
]

class Car(models.Model):
    make = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    year = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    mileage = models.IntegerField()
    description = models.TextField()
    image = models.ImageField(upload_to='car_images/')
    owner = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    # New fields
    fuel_type = models.CharField(max_length=50, choices=FUEL_CHOICES, default='Petrol')
    transmission = models.CharField(max_length=50, choices=TRANSMISSION_CHOICES, default='Manual')
    owner_number = models.CharField(max_length=50, choices=OWNER_CHOICES, default='1st Owner')
    city = models.CharField(max_length=100, default='Ahmedabad')
    body_type = models.CharField(max_length=50, choices=BODY_TYPE_CHOICES, default='Sedan')
    
    def __str__(self):
        return f"{self.make} {self.model} ({self.year})"


class Message(models.Model):
    car = models.ForeignKey(Car, on_delete=models.CASCADE, related_name='messages')
    sender_name = models.CharField(max_length=100)
    sender_email = models.EmailField()
    message_content = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f"Message for {self.car.make} {self.car.model} from {self.sender_name}"
