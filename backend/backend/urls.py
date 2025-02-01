from django.contrib import admin
from django.urls import path

from . import settings
from django.conf.urls.static import static

from website.views import generate_lead, email_template

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/lead-generate/', generate_lead, name='generate_lead'),
    path('lead-email_template/', email_template, name='email_template'),
] + static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
