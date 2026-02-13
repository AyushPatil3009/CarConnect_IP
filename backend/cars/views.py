# cars/views.py
from rest_framework import generics
from .models import Car
from .serializers import CarSerializer
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from rest_framework.status import HTTP_201_CREATED, HTTP_401_UNAUTHORIZED, HTTP_400_BAD_REQUEST, HTTP_404_NOT_FOUND
from rest_framework.authentication import TokenAuthentication
from .models import Message
from .serializers import MessageSerializer
from rest_framework.permissions import AllowAny

@api_view(['POST'])
@permission_classes([AllowAny])
def contact_seller(request, pk):
    try:
        car = Car.objects.get(pk=pk)
    except Car.DoesNotExist:
        return Response({'detail': 'Car not found.'}, status=HTTP_404_NOT_FOUND)

    # Ensure the buyer is not the seller
    # This assumes an authenticated user for sending messages, which might not be required
    # If unauthenticated users can send messages, this check needs adjustment or removal
    if request.user.is_authenticated and request.user == car.owner:
        return Response({'detail': 'You cannot send a message to yourself for your own car.'}, status=HTTP_400_BAD_REQUEST)

    serializer = MessageSerializer(data=request.data)
    if serializer.is_valid():
        # The car ID is part of the URL, so we pass it directly
        serializer.save(car=car)
        return Response(serializer.data, status=HTTP_201_CREATED)
    return Response(serializer.errors, status=HTTP_400_BAD_REQUEST)

@api_view(['GET', 'POST'])
@authentication_classes([TokenAuthentication])
def car_list_create_view(request):
    if request.method == 'POST':
        if not request.user.is_authenticated:
            return Response({'detail': 'Authentication credentials were not provided.'}, status=HTTP_401_UNAUTHORIZED)
        
        serializer = CarSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(owner=request.user)
            return Response(serializer.data, status=HTTP_201_CREATED)
        return Response(serializer.errors, status=400)
    
    cars = Car.objects.all()
    make = request.query_params.get('make')
    model = request.query_params.get('model')
    min_price = request.query_params.get('min_price')
    max_price = request.query_params.get('max_price')

    if make:
        cars = cars.filter(make__icontains=make)
    if model:
        cars = cars.filter(model__icontains=model)
    if min_price:
        cars = cars.filter(price__gte=min_price)
    if max_price:
        cars = cars.filter(price__lte=max_price)

    serializer = CarSerializer(cars, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def user_car_list_view(request):
    cars = Car.objects.filter(owner=request.user)
    serializer = CarSerializer(cars, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def seller_messages_view(request):
    # Get all messages for cars owned by the authenticated user
    messages = Message.objects.filter(car__owner=request.user).order_by('-sent_at')
    serializer = MessageSerializer(messages, many=True)
    return Response(serializer.data)

class CarDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Car.objects.all()
    serializer_class = CarSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    authentication_classes = [TokenAuthentication]

@api_view(['PATCH'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def mark_message_read_unread(request, pk):
    try:
        message = Message.objects.get(pk=pk)
    except Message.DoesNotExist:
        return Response({'detail': 'Message not found.'}, status=HTTP_404_NOT_FOUND)

    # Ensure the authenticated user owns the car associated with this message
    if request.user != message.car.owner:
        return Response({'detail': 'You do not have permission to perform this action.'}, status=HTTP_401_UNAUTHORIZED)

    # Assuming 'is_read' is sent in the request data for updating
    is_read = request.data.get('is_read')
    if is_read is not None:
        message.is_read = is_read
        message.save()
        serializer = MessageSerializer(message)
        return Response(serializer.data)
    
    return Response({'detail': 'Invalid data provided.'}, status=HTTP_400_BAD_REQUEST)


# This view allows authenticated users to create new car listings and retrieve a list of all cars.
# The user_car_list_view function retrieves only the cars owned by the authenticated user.




























 # Now we can rely on the decorator for authentication
        # Django will automatically set request.user if a token is provided
#         if serializer.is_valid():
#             serializer.save(owner=request.user)
#             return Response(serializer.data, status=HTTP_201_CREATED)
#         return Response(serializer.errors, status=400)
    
#     # This block handles the GET request with filters
#     cars = Car.objects.all()

#     # Apply filters based on query parameters
#     make = request.query_params.get('make')
#     model = request.query_params.get('model')
#     min_price = request.query_params.get('min_price')
#     max_price = request.query_params.get('max_price')

#     if make:
#         cars = cars.filter(make__icontains=make)
#     if model:
#         cars = cars.filter(model__icontains=model)
#     if min_price:
#         cars = cars.filter(price__gte=min_price)
#     if max_price:
#         cars = cars.filter(price__lte=max_price)

#     serializer = CarSerializer(cars, many=True)
#     return Response(serializer.data)

# class CarDetailView(generics.RetrieveUpdateDestroyAPIView):
#     queryset = Car.objects.all()
#     serializer_class = CarSerializer
#     permission_classes = [IsAuthenticated]



# The @api_view(['GET', 'POST']) decorator is a simpler way to handle multiple request types.
# The @authentication_classes and @permission_classes decorators explicitly enforce that a valid token is required to make a POST request.

# This code uses the CsrfExemptMixin to disable CSRF protection for the CarListCreateView.
# This is useful for API endpoints where you want to allow cross-origin requests without CSRF tokens
# By adding CsrfExemptMixin to the view, we are telling Django to skip the CSRF check for this specific API endpoint.


# from django.shortcuts import render
# # Create your views here.
# from rest_framework import generics
# from .models import Car
# from .serializers import CarSerializer
# from rest_framework.permissions import IsAuthenticatedOrReadOnly

# class CarListCreateView(generics.ListCreateAPIView):
#     queryset = Car.objects.all()
#     serializer_class = CarSerializer
#     permission_classes = [IsAuthenticatedOrReadOnly]

# class CarDetailView(generics.RetrieveUpdateDestroyAPIView):
#     queryset = Car.objects.all()
#     serializer_class = CarSerializer
#     permission_classes = [IsAuthenticatedOrReadOnly]


# This endpoint will only return the cars posted by the currently authenticated user.
# user_car_list_view: This is our new view. The key line is Car.objects.filter(owner=request.user), which ensures it only returns the cars belonging to the current user.
