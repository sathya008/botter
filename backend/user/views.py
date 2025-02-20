from django.views.generic import TemplateView, FormView
from website.template_helpers.theme import TemplateHelper
from django.contrib.auth import authenticate, login, logout
from django.shortcuts import redirect
from user.models import User
from django.contrib import messages


class AuthView(TemplateView):
    template_name = "auth_login_basic.html"

    # Predefined function
    def get_context_data(self, **kwargs):
        context = super(AuthView, self).get_context_data(**kwargs)

        # Update the context
        context.update(
            {
                "layout_path": TemplateHelper.set_layout("layout_blank.html", context),
            }
        )
        return context

    def post(self, request, *args, **kwargs):
        username = request.POST.get('email')
        password = request.POST.get('password')

        if not User.objects.filter(email=username).exists():
            messages.error(request, 'User Name and Password not matching')
            return redirect('auth-login')

        # Authenticate the user with the provided username and password
        user = authenticate(email=username, password=password)

        if user is None:
            messages.error(request, 'User Name and Password not matching')
            return redirect('auth-login')
        else:
            login(request, user)
            return redirect('/')


def logout_view(request):
    logout(request)
    return redirect('auth-login')
