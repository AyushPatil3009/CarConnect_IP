from django.urls import path
from .views import login_view, register_view,logout_view # Import the new views

urlpatterns = [
    path('register/', register_view, name='register'),
    path('login/', login_view, name='login'),
    path('logout/', logout_view, name='logout'),
]

# path('logout/', LogoutView.as_view(), name='logout'), # Add this line
