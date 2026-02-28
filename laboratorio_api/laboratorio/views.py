from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import LabTest, LabOrder
from .serializers import LabTestSerializer, LabOrderSerializer
from .permissions import IsAdminOrReadOnly


class LabTestViewSet(viewsets.ModelViewSet):
    queryset = LabTest.objects.all().order_by('id')
    serializer_class = LabTestSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ['test_name', 'sample_type']
    filterset_fields = ['is_available']
    ordering_fields = ['id', 'test_name', 'price']


class LabOrderViewSet(viewsets.ModelViewSet):
    queryset = LabOrder.objects.select_related('test').all().order_by('-id')
    serializer_class = LabOrderSerializer
    permission_classes = [IsAdminOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['status', 'test']
    search_fields = ['patient_name', 'test__test_name']
    ordering_fields = ['id', 'created_at', 'status']

    def get_permissions(self):
        if self.action == 'list':
            return [AllowAny()]
        return super().get_permissions()