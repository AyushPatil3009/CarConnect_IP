from django.urls import path
from .views import car_list_create_view, CarDetailView, user_car_list_view, seller_messages_view
from . import views

urlpatterns = [
    path('', car_list_create_view, name='car-list-create'),
    path('<int:pk>/', CarDetailView.as_view(), name='car-detail'),
    path('my-listings/', user_car_list_view, name='user-car-list'),
    path('<int:pk>/contact/', views.contact_seller, name='contact-seller'), # NEW: Contact seller endpoint
    path('my-messages/', seller_messages_view, name='seller-messages'), # NEW: Seller messages endpoint
    path('messages/<int:pk>/mark-read/', views.mark_message_read_unread, name='mark-message-read-unread'), # NEW: Endpoint to mark messages as read/unread
]

# This code defines the URL patterns for the car app, mapping the root URL to the car_list_create_view
# and the detail view for individual cars to the CarDetailView class.

