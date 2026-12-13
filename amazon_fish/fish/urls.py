from rest_framework.routers import DefaultRouter
from .views import FishViewSet

router = DefaultRouter()
router.register(r'fishes', FishViewSet, basename='fish')
urlpatterns = router.urls
