from django.contrib import admin
from .models import *


@admin.register(Leads)
class LeadsAdmin(admin.ModelAdmin):
    list_display = ("email", "first_name", "last_name", "phone")
