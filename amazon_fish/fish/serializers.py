from rest_framework import serializers
from .models import Fish

class FishSerializer(serializers.ModelSerializer):
    class Meta:
        model = Fish
        fields = [
            'id', 'name', 'latin_name', 'description', 'habitat',
            'image', 'background', 'x', 'y', 'amplitude', 'wave_speed',
            'speed', 'size', 'direction', 'is_active'
        ]
