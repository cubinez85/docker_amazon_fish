from rest_framework import viewsets
from .models import Fish
from .serializers import FishSerializer
from django.shortcuts import render


class FishViewSet(viewsets.ModelViewSet):
    queryset = Fish.objects.all()
    serializer_class = FishSerializer


def aquarium_home(request):
    return render(request, 'aquarium.html')
