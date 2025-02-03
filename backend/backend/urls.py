from django.contrib import admin
from django.urls import path

from . import settings
from django.conf.urls.static import static

from website.views import generate_lead, email_template

urlpatterns = [
    path('api/lead-generate/', generate_lead, name='generate_lead'),
    path('', admin.site.urls),
] + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

