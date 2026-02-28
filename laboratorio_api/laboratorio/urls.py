from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import LabTestViewSet, LabOrderViewSet
from .test_catalog_views import test_catalog_list_create, test_catalog_detail
from .lab_order_events_views import lab_order_events_list_create, lab_order_events_detail

router = DefaultRouter()
router.register(r"lab-tests", LabTestViewSet, basename="lab-tests")
router.register(r"lab-orders", LabOrderViewSet, basename="lab-orders")

urlpatterns = [
    # MongoDB endpoints
    path("test-catalog/", test_catalog_list_create, name="test-catalog-list"),
    path("test-catalog/<str:id>/", test_catalog_detail, name="test-catalog-detail"),
    path("lab-order-events/", lab_order_events_list_create, name="lab-order-events-list"),
    path("lab-order-events/<str:id>/", lab_order_events_detail, name="lab-order-events-detail"),
]

urlpatterns += router.urls