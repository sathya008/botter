import uuid
from django.contrib.auth.admin import UserAdmin

from django.contrib import admin
from .models import User, Clients

admin.site.site_header = 'The Bot Administration'
admin.site.index_title = 'The Bot Config'
admin.site.site_title = 'The Bot Administration'


@admin.register(User)
class BotUserAdmin(UserAdmin):
    ordering = ('email', )
    list_display = ('email', )
    # readonly_fields = ("email", )
    search_fields = ("email", "first_name", "last_name")
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Info', {'fields': ('first_name', 'last_name',)}),
        ('Permissions', {'fields': ('is_active', 'is_admin', 'groups', 'user_permissions')}),
    )
    add_fieldsets = (
        ('User Details', {'fields': ('email', 'password')}),
        ('Permission', {'fields': ('is_active', 'is_admin')}),
    )
    list_filter = ("email",)


class ClientsAdmin(admin.ModelAdmin):
    list_display = ("client_id", "name")

    def get_form(self, request, obj=None, **kwargs):
        form = super(ClientsAdmin, self).get_form(request, obj, **kwargs)
        form.base_fields['client_id'].initial = uuid.uuid4()
        form.base_fields['secret'].initial = uuid.uuid4().hex
        return form


admin.site.register(Clients, ClientsAdmin)
