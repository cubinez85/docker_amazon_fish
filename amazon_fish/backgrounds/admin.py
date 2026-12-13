from django.contrib import admin
from .models import Background

@admin.register(Background)
class BackgroundAdmin(admin.ModelAdmin):
    list_display = ('name', 'created_at')
