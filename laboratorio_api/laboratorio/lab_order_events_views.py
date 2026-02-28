from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from datetime import datetime
from bson import ObjectId
from bson.errors import InvalidId
from .mongo import db
from .mongo_serializers import LabOrderEventSerializer

col = db["lab_order_events"]

def fix_id(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    if 'created_at' in doc and isinstance(doc['created_at'], datetime):
        doc['created_at'] = doc['created_at'].isoformat()
    return doc

def oid_or_none(id_str: str):
    try:
        return ObjectId(id_str)
    except InvalidId:
        return None

@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def lab_order_events_list_create(request):
    if request.method == "GET":
        q = {}
        
        if 'lab_order_id' in request.query_params:
            q['lab_order_id'] = int(request.query_params['lab_order_id'])
        
        if 'event_type' in request.query_params:
            q['event_type'] = request.query_params['event_type']
        
        if 'source' in request.query_params:
            q['source'] = request.query_params['source']
        
        docs = [fix_id(d) for d in col.find(q).sort('created_at', -1)]
        return Response(docs)

    serializer = LabOrderEventSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    data_to_insert = serializer.validated_data.copy()
    if 'created_at' not in data_to_insert:
        data_to_insert['created_at'] = datetime.now()

    res = col.insert_one(data_to_insert)
    doc = col.find_one({"_id": res.inserted_id})
    return Response(fix_id(doc), status=status.HTTP_201_CREATED)

@api_view(["GET", "DELETE"])
@permission_classes([IsAuthenticated])
def lab_order_events_detail(request, id: str):
    _id = oid_or_none(id)
    if _id is None:
        return Response({"detail": "Invalid ID"}, status=status.HTTP_400_BAD_REQUEST)

    if request.method == "GET":
        doc = col.find_one({"_id": _id})
        if not doc:
            return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)
        return Response(fix_id(doc))

    res = col.delete_one({"_id": _id})
    if res.deleted_count == 0:
        return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)
    return Response(status=status.HTTP_204_NO_CONTENT)