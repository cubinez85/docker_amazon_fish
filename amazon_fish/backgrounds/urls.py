from rest_framework.routers import DefaultRouter
from .views import BackgroundViewSet

router = DefaultRouter()
router.register(r'backgrounds', BackgroundViewSet, basename='background')
urlpatterns = router.urls
