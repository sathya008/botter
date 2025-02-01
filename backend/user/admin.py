from django.contrib import admin
from .models import User

admin.site.site_header = 'The Bot Administration'
admin.site.index_title = 'The Bot Config'
admin.site.site_title = 'The Bot Administration'

admin.site.register(User)
