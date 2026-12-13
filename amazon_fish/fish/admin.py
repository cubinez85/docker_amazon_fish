from django.contrib import admin
from .models import Fish

@admin.register(Fish)
class FishAdmin(admin.ModelAdmin):
    list_display = ('name', 'latin_name', 'background', 'size', 'speed', 'is_active')
    list_filter = ('background', 'is_active')
