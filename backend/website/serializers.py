from rest_framework import serializers
from .models import Leads, Blogs


class LeadsSerializers(serializers.ModelSerializer):
    class Meta:
        model = Leads
        fields = "__all__"


class BlogSerializers(serializers.ModelSerializer):
    class Meta:
        model = Blogs
        fields = ("title", "slug", "image", "description", "date", "time_to_read", "keywords")


class BlogDetailSerializers(serializers.ModelSerializer):
    class Meta:
        model = Blogs
        fields = ("title", "slug", "image", "description", "content", "date", "time_to_read", "keywords")
