from django.shortcuts import render, redirect
from django.core.mail import EmailMessage
from django.template.loader import render_to_string
from django.views.generic import TemplateView
from website import TemplateLayout


from rest_framework.decorators import api_view, permission_classes
from rest_framework.pagination import PageNumberPagination
from django.http import JsonResponse

from .serializers import LeadsSerializers, BlogSerializers, BlogDetailSerializers
from .models import Blogs, EmailCampaign, EmailTemplates, Leads, LeadEmailCampaign
from .background_jobs import email_background_thread
from django.contrib.auth.decorators import login_required
from permission.is_authenticated import IsLoggedInMixin
from .constants import LEAD_STATUS_CHOICES, EMAIL_STATUS_CHOICES, INTERESTED_IN_CHOICES


@api_view(['POST'])
@permission_classes([])
def generate_lead(request):
    serializer = LeadsSerializers(data=request.data)
    if serializer.is_valid():
        instance = serializer.save()
        try:
            msg_html = render_to_string(
                'email.html', {"name": "{} {}".format(
                    request.data.get("first_name"), request.data.get("last_name")
                )}
            )
            subject = "Global Growth with Data-Driven Strategies 🚀"
            message = EmailMessage(subject, msg_html, "harry@thebot.agency", [request.data.get("email")])
            message.content_subtype = 'html'  # this is required because there is no plain text email version
            message.send()

        except Exception as e:
            instance.email_error = str(e)
            instance.save()

        return JsonResponse(
            data={"msg": "Lead Successfully created", "data": {}, "success": True}, status=200
        )

    return JsonResponse(
        data={
            "msg": "Something went wrong", "data": serializer.errors, "success": False
        }, status=400
    )


def email_template(request):
    return render(request, 'email.html', {"name":"aljsldkjalskdjad", "domain":"adjlaskdjadks"})


@api_view(['GET',])
@permission_classes([])
def get_blog_list(request):
    paginator = PageNumberPagination()
    paginator.page_size = 10
    person_objects = Blogs.objects.filter(status=True).order_by("-date")
    result_page = paginator.paginate_queryset(person_objects, request)
    serializer = BlogSerializers(result_page, many=True)
    return paginator.get_paginated_response(serializer.data)


@api_view(['GET',])
@permission_classes([])
def get_blog_detail(request, slug):
    try:
        blog_details_qs = Blogs.objects.get(status=True, slug=slug)
        serializer = BlogDetailSerializers(blog_details_qs)
        return JsonResponse(data={"data": serializer.data, "success": True}, status=200)
    except Exception as e:
        return JsonResponse(data={"data": {}, "msg": "Blog Not Exists!", "success": False}, status=403)


@login_required
def dynamic_email_template(request):
    from .models import EmailTemplates
    email_obj = EmailTemplates.objects.all().first()
    body = email_obj.body

    from django.template import Context, Template
    t = Template(body)

    c = Context({'full_name': 'The Bot'})
    html = t.render(c)

    return render(request, 'dynamic_email.html', {
        "body": html, "signature": email_obj.signature
    })


class DashboardView(IsLoggedInMixin, TemplateView):
    template_name = "dashboard.html"
    status = ""

    def get_context_data(self, **kwargs):
        context = TemplateLayout.init(self, super().get_context_data(**kwargs))
        return context


@login_required
def email_list(request):
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    email_campaign_qs = EmailCampaign.objects.all()
    context["data"] = email_campaign_qs
    context["menu"] = "email_campaign"
    return render(request, 'email-campaign.html', context)


@login_required
def new_campaign(request):
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "email_campaign"

    if request.method == "POST":
        email_campaign = EmailCampaign.objects.create(
            name=request.POST.get("name"),
            email_template_id=request.POST.get("email_template"),
            created_by=request.user
        )
        return redirect("email_campaign_details", pk=email_campaign.id)

    context["templates"] = EmailTemplates.objects.all()

    return render(request, 'new-campaign.html', context)


@login_required
def email_campaign_detail(request, pk):
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "email_campaign"

    email_campaign_obj = EmailCampaign.objects.get(id=pk)
    context["leads"] = []

    if request.method == "GET":
        query = {}
        if request.GET.get("start_date"):
            query["created_at__date__gte"] = request.GET.get("start_date")
        if request.GET.get("end_date"):
            query["created_at__date__lte"] = request.GET.get("end_date")
        if request.GET.get("interested_in"):
            query["interested_in__icontains"] = request.GET.get("interested_in")
        if query:
            context["leads"] = Leads.objects.filter(**query)
    if request.method == "POST":
        lead_ids = []
        for lead_id in request.POST.getlist("selected_lead"):
            if request.POST.get("select_lead_id_{}".format(lead_id)):
                lead_ids.append(lead_id)
        if lead_ids:
            email_campaign_obj.status = "Email Sending"
            email_campaign_obj.save()
            email_background_thread(email_campaign_obj.id, lead_ids=lead_ids)
        else:
            email_campaign_obj.status = "No Lead Selected"
            email_campaign_obj.save()

    context["data"] = email_campaign_obj
    return render(request, 'campaign-detail.html', context)


@login_required
def campaign_lead_details(request, pk):
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "email_campaign"

    email_campaign_obj = EmailCampaign.objects.get(id=pk)
    context["detail"] = email_campaign_obj
    context["data"] = LeadEmailCampaign.objects.filter(email_campaign=email_campaign_obj)
    return render(request, 'campaign-lead-details.html', context)


from utils.base_view import CustomListView, CustomUpdateView, CustomCreateView


class LeadListView(CustomListView):
    model = Leads
    menu = "leads"
    template_name = "lead/list.html"
    fields = "__all__"


class LeadCreateView(CustomCreateView):
    model = Leads
    menu = "leads"
    template_name = "lead/create.html"
    fields = "__all__"
    object = None

    def get_context_data(self, **kwargs):
        context = self.get_context(**kwargs)
        context["status"] = LEAD_STATUS_CHOICES
        context["interested_in"] = INTERESTED_IN_CHOICES
        return context

    def post(self, request, *args, **kwargs):
        serializer = LeadsSerializers(data=request.POST)
        context = self.get_context_data(**kwargs)
        if serializer.is_valid():
            instance = serializer.save()
            instance.save()
            return redirect('leads_details', pk=instance.id)
        else:
            context["errors"] = serializer.errors

        return render(request, self.template_name, context)


class LeadDetailsView(CustomUpdateView):
    model = Leads
    menu = "leads"
    template_name = "lead/details.html"
    fields = "__all__"
    object = None

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        instance = Leads.objects.get(id=kwargs.get("pk"))
        context["data"] = instance
        context["status"] = LEAD_STATUS_CHOICES
        context["interested_in"] = INTERESTED_IN_CHOICES
        return render(request, self.template_name, context)

    def post(self, request, *args, **kwargs):
        try:
            instance = Leads.objects.get(id=kwargs.get("pk"))
            serializer = LeadsSerializers(data=request.POST, instance=instance)
            context = self.get_context_data(**kwargs)
            if serializer.is_valid():
                instance = serializer.save()
                return redirect('leads_details', pk=instance.id)
            else:
                context["errors"] = serializer.errors
            return redirect('leads_details', pk=instance.id)
        except Exception as e:
            return redirect('leads')
