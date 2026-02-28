from rest_framework import serializers

class TestCatalogSerializer(serializers.Serializer):
    test_name = serializers.CharField(max_length=120)
    category = serializers.CharField(max_length=100, required=False, allow_blank=True)
    normal_range = serializers.CharField(max_length=200, required=False, allow_blank=True)
    method = serializers.CharField(max_length=200, required=False, allow_blank=True)
    is_active = serializers.BooleanField(default=True)

class EventType:
    CREATED = "Created"
    PROCESSING = "Processing"
    COMPLETED = "Completed"
    CANCELLED = "Cancelled"
    RESULT_UPDATED = "Result_Updated"
    
    CHOICES = [
        (CREATED, "created"),
        (PROCESSING, "processing"),
        (COMPLETED, "completed"),
        (CANCELLED, "cancelled"),
        (RESULT_UPDATED, "result_updated"),
    ]
class Source:
    WEB = "Web"
    MOBILE = "Mobile"
    SYSTEM = "System"
    
    CHOICES = [
        (WEB, "web"),
        (MOBILE, "mobile"),
        (SYSTEM, "system")
    ]
class LabOrderEventSerializer(serializers.Serializer):
    
    lab_order_id = serializers.IntegerField()
    event_type = serializers.ChoiceField(choices=EventType.CHOICES, default=EventType.CREATED)
    source = serializers.ChoiceField(choices=Source.CHOICES,default=Source.WEB)
    note = serializers.CharField(required=False, allow_blank=True)
    created_at = serializers.DateTimeField(required=False)