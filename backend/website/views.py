import re
import base64
import csv

from django.apps import apps
from django.db.models import Q
from django.shortcuts import render, redirect
from django.core.mail import EmailMessage
from django.template.loader import render_to_string
from django.views.generic import TemplateView
from website import TemplateLayout
from website.template_helpers.theme import TemplateHelper

from django.http import HttpResponse
from rest_framework.decorators import api_view, permission_classes
from rest_framework.pagination import PageNumberPagination

from django.http import JsonResponse

from .serializers import (
    LeadsSerializers, BlogSerializers, BlogDetailSerializers, LoadLogsSerializers, EmailSerializers,
    BlogsSerializers, BulkLeadsSerializers, EmailAccountsSerializers, EmailTemplatesSerializers
)
from utils.base_view import CustomListView, CustomUpdateView, CustomCreateView, CustomDeleteView
from .models import (
    Blogs, EmailCampaign, EmailTemplates, Leads, EmailCampaignMailList, LoadLogs, Emails, EmailAttachments, BulkLeads,
    EmailList, UnSubscribeEmailList, EmailCampaignFiles, EmailAccounts
)
from django.contrib.auth.decorators import login_required
from permission.is_authenticated import IsLoggedInMixin
from .constants import LEAD_STATUS_CHOICES, EMAIL_STATUS_CHOICES, INTERESTED_IN_CHOICES
from .email_utils import send_email
from utils.paginated_data import get_paginated_data
from utils.search import get_search_query
from .tasks import process_email_campaign, process_upload_leads
from .background_jobs import test_email_connection, send_test_email


@api_view(['POST'])
@permission_classes([])
def generate_lead(request):
    from user.models import Clients
    client_obj = Clients.objects.filter(client_id=request.data.get("access_key")).first()
    if client_obj:
        lead = Leads.objects.filter(email=request.data.get("email")).first()
        if not lead:
            serializer = LeadsSerializers(data=request.data)
            if serializer.is_valid():
                instance = serializer.save()
                instance.client = client_obj
                instance.save()

                if client_obj.key == "the-bot":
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
        else:
            LoadLogs.objects.create(
                message="Customer Creating Lead from website - {}".format(request.data.get("source")),
                lead=lead
            )
            return JsonResponse(
                data={
                    "msg": "You are in our list, shortly will connect with you!", "data": [], "success": False
                }, status=400
            )
    else:
        return JsonResponse(
            data={
                "msg": "You are not authorized to connect with us", "data": [], "success": False
            }, status=400
        )


def email_template(request):
    return render(request, 'email.html', {"name": "aljsldkjalskdjad", "domain": "adjlaskdjadks"})


def un_subscribe_view(request):
    context = blank_layout()
    if request.method == "GET":
        unsubscribe_email = request.GET.get("link")
        email = base64.b64decode(bytes(unsubscribe_email, "utf-8")).decode("utf-8")
        context["email"] = email
        context["uuid"] = request.GET.get("uuid")
        return render(request, 'email/unsubscribe.html', context)
    else:
        from user.models import Clients
        client = Clients.objects.get(client_id=request.POST.get("uuid"))
        if client:
            if not UnSubscribeEmailList.objects.filter(
                    email=request.POST.get("email"), client__client_id=request.POST.get("uuid")).exists():
                UnSubscribeEmailList.objects.create(email=request.POST.get("email"))
                context["msg"] = "You have been successfully unsubscribe !"
            else:
                context["msg"] = "You are already in unsubscribe list !"
        else:
            context["msg"] = "Invalid Request !"
        return render(
            request, 'email/unsubscribe-success.html', context
        )


def email_un_subscribe_success(request):
    context = blank_layout()
    return render(
        request, 'email/unsubscribe-success.html', context
    )


def blank_layout():
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context.update(
        {
            "layout_path": TemplateHelper.set_layout("layout_blank.html", context),
        }
    )
    return context


@api_view(['GET', ])
@permission_classes([])
def get_blog_list(request):
    if request.GET.get("access_key"):
        paginator = PageNumberPagination()
        paginator.page_size = 50
        person_objects = Blogs.objects.filter(
            status=True, client__client_id=request.GET.get("access_key"), type=request.GET.get("type", "Blog")
        ).order_by("-date")
        result_page = paginator.paginate_queryset(person_objects, request)
        serializer = BlogSerializers(result_page, many=True)
        return paginator.get_paginated_response(serializer.data)
    else:
        return JsonResponse(data={"msg": "You are not authorized to access"}, status=400)


@api_view(['GET', ])
@permission_classes([])
def get_blog_detail(request, slug):
    try:
        if request.GET.get("access_key"):
            blog_details_qs = Blogs.objects.get(status=True, slug=slug, client__client_id=request.GET.get("access_key"))
            serializer = BlogDetailSerializers(blog_details_qs)
            return JsonResponse(data={"data": serializer.data, "success": True}, status=200)
        return JsonResponse(data={"msg": "You are not authorized to access"}, status=400)
    except Exception as e:
        return JsonResponse(data={"data": {}, "msg": "Blog Not Exists!", "success": False}, status=403)


@login_required
def dynamic_email_template(request):
    from .models import EmailTemplates
    email_obj = EmailTemplates.objects.filter(id=36).first()
    body = email_obj.body

    from django.template import Context, Template
    t = Template(body)

    c = Context({'full_name': 'The Bot', "link": "link"})
    html = t.render(c)

    return render(request, 'email_campaign/dynamic_empty_layout.html', {
        "body": html, "signature": email_obj.signature, "link": "link", "logo": email_obj.logo.url
    })


class DashboardView(IsLoggedInMixin, TemplateView):
    template_name = "dashboard.html"
    status = ""

    def get_context_data(self, **kwargs):
        context = TemplateLayout.init(self, super().get_context_data(**kwargs))
        return context


@login_required
def email_campaign_list(request):
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    queryset = EmailCampaign.objects.filter(
        get_search_query(request, ["name"]), client__in=request.session.get("client")).order_by("-id")
    context["menu"] = "email_campaign"
    get_paginated_data(context, queryset, request)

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
            created_by=request.user,
            email_account_id=request.POST.get("email_account"),
            client_id=request.session.get("client")[0]
        )
        return redirect("email_campaign_details", pk=email_campaign.id)

    context["templates"] = EmailTemplates.objects.filter(client__in=request.session.get("client"))
    context["email_accounts"] = EmailAccounts.objects.filter(client__in=request.session.get("client"))

    return render(request, 'new-campaign.html', context)


@login_required
def email_campaign_detail(request, pk):
    context = {"send_by_file": request.GET.get("send_by_file", False)}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "email_campaign"

    email_campaign_obj = EmailCampaign.objects.get(id=pk)
    context["leads"] = []

    if request.method == "GET":
        query = {"client__in": request.session.get("client")}
        if request.GET.get("start_date"):
            query["created_at__date__gte"] = request.GET.get("start_date")
        if request.GET.get("end_date"):
            query["created_at__date__lte"] = request.GET.get("end_date")

        if request.GET.get("contacts") == "true":
            context["leads"] = EmailList.objects.filter(**query)
            context["email_type"] = "contacts"
        else:
            if request.GET.get("interested_in"):
                query["interested_in__icontains"] = request.GET.get("interested_in")
            if query:
                context["leads"] = Leads.objects.filter(**query)
                context["email_type"] = "leads"

    if request.method == "POST":
        if request.POST.get("send_by_file") == "true":
            lead_ids = []
            email_campaign_file = EmailCampaignFiles.objects.create(
                file=request.FILES.get("file"), campaign=email_campaign_obj, created_by=request.user,
                client_id=request.session.get("client")[0]
            )

            email_campaign_obj.status = "Email Sending"
            email_campaign_obj.save()

            process_email_campaign.delay(
                email_campaign_obj.id, lead_ids=lead_ids, email_type=request.POST.get("email_type"),
                email_campaign_file=email_campaign_file.id
            )

        else:
            lead_ids = []
            for lead_id in request.POST.getlist("selected_lead"):
                if request.POST.get("select_lead_id_{}".format(lead_id)):
                    lead_ids.append(lead_id)
            if lead_ids:
                email_campaign_obj.status = "Email Sending"
                email_campaign_obj.client_id = request.session.get("client")[0]
                email_campaign_obj.save()
                process_email_campaign.delay(
                    email_campaign_obj.id, lead_ids=lead_ids, email_type=request.POST.get("email_type")
                )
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
    query = Q()
    if request.GET.get("search", ""):
        query = Q(
            Q(email__icontains=request.GET.get("search", ""))
            | Q(first_name__icontains=request.GET.get("search", ""))
            | Q(last_name__icontains=request.GET.get("search", ""))
        )
    queryset = EmailCampaignMailList.objects.filter(
        Q(email_campaign=email_campaign_obj), query
    )

    get_paginated_data(context, queryset, request)
    return render(request, 'campaign-lead-details.html', context)


class LeadListView(CustomListView):
    model = Leads
    menu = "leads"
    template_name = "lead/list.html"
    fields = "__all__"
    search = ["first_name", "last_name", "email", "phone", "status", "interested_in"]
    filter_col = ("created_at__gte", "created_at__lte", "interested_in")
    static_values = {"interested_in": INTERESTED_IN_CHOICES}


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
            instance.client_id = request.session.get("client")[0]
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
        context["activities"] = LoadLogs.objects.filter(lead=instance).order_by("-id")[:5]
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


class LeadActivityView(CustomCreateView):
    model = LoadLogs
    menu = "leads"
    template_name = "lead/details.html"
    fields = "__all__"
    object = None

    def post(self, request, *args, **kwargs):
        serializer = LoadLogsSerializers(data=request.POST)
        context = self.get_context_data(**kwargs)
        if serializer.is_valid():
            instance = serializer.save()
            instance.save()
        else:
            context["errors"] = serializer.errors

        return redirect('leads_activity_list', pk=request.POST.get("lead"))


class LeadActivityListView(CustomListView):
    model = LoadLogs
    menu = "leads"
    template_name = "lead/activity.html"
    fields = "__all__"
    filter_col = ["lead"]
    object_list = []
    paginate_by = 5
    pk_filter = {"lead": "pk"}

    # def get(self, request, *args, **kwargs):
    #     context = self.get_context_data(**kwargs)
    #     context["data"] = Leads.objects.get(id=kwargs.get("pk"))
    #     return render(request, self.template_name, context)


class EmailListView(CustomListView):
    model = Emails
    menu = "email"
    template_name = "email/list.html"
    fields = "__all__"


class SendEmailFormView(CustomCreateView):
    template_name = "email/send_email.html"
    menu = "email"
    model = Emails
    fields = "__all__"
    object = None

    def get_context_data(self, **kwargs):
        context = self.get_context(**kwargs)
        model = self.request.resolver_match.kwargs.get("model")
        pk = self.request.resolver_match.kwargs.get("pk")
        if model != 'new':
            model_class = apps.get_model("website", model)
            try:
                model_obj = model_class.objects.get(id=pk)
                context["model"] = model
                context["model_id"] = model_obj.id
                context["email"] = model_obj.email
            except Exception as e:
                context["error"] = "Invalid Content Given"
        else:
            context["model"] = model
            context["model_id"] = 0
        context["email_accounts"] = EmailAccounts.objects.filter(client__in=self.request.user.clients)
        return context

    def post(self, request, *args, **kwargs):
        serializer = EmailSerializers(data=request.POST)
        context = self.get_context_data(**kwargs)
        if serializer.is_valid():
            instance = serializer.save()
            instance.client_id = request.session.get("client")[0]
            instance.save()

            for file in request.FILES.getlist("file"):
                try:
                    content_type = file.content_type
                    EmailAttachments.objects.create(file=file, email=instance, content_type=content_type)
                except Exception as e:
                    print("ERROR While Attaching resources - {}".format(str(e)))
            send_email(instance.id)
            return redirect('email_list')
        else:
            context["errors"] = serializer.errors

        return render(request, self.template_name, context)


class EmailDetailsView(CustomUpdateView):
    model = Emails
    menu = "email"
    template_name = "email/detail.html"
    fields = "__all__"
    object = None

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        instance = Emails.objects.get(id=kwargs.get("pk"))
        context["data"] = instance
        attachments = instance.email_attachment.all()
        context["attachments"] = attachments
        if request.GET.get("attachment"):
            context["fileUrl"] = instance.email_attachment.get(id=request.GET.get("attachment")).file.url
        return render(request, self.template_name, context)

# In your api/views.py or website/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Blogs
from .serializers import BlogSerializers

class BlogListView(APIView):
    def get(self, request):
        # Check what query is being executed
        print("=== API BLOG LIST ===")
        
        # Get ALL active blogs ordered by date (newest first)
        blogs = Blogs.objects.filter(status=True).order_by('-date')
        
        # Debug: Print what we're returning
        print(f"Returning {blogs.count()} blogs:")
        for blog in blogs:
            print(f" - {blog.title} | {blog.date} | {blog.status}")
        
        serializer = BlogSerializers(blogs, many=True)
        return Response({
            "results": serializer.data,
            "count": blogs.count()
        })


class BlogsListView(CustomListView):
    order_by = ("-date",)
    model = Blogs
    menu = "blog"
    template_name = "blogs/list.html"
    fields = "__all__"
    search = ["title", "description"]


class BlogsCreateView(CustomCreateView):
    model = Blogs
    menu = "blog"
    template_name = "blogs/create.html"
    fields = "__all__"
    object = None

    def post(self, request, *args, **kwargs):
        # Debugging
        print("=== DEBUGGING BLOG CREATE ===")
        print("POST data:", dict(request.POST))
        print("FILES:", dict(request.FILES))
        print("Session client:", request.session.get("client"))
        print("=== END DEBUGGING ===")
        
        context = self.get_context_data(**kwargs)
        
        # Create mutable copy of POST data
        post_data = request.POST.copy()
        
        # FIX 1: Ensure status is properly set to True when checkbox is checked
        if 'status' in post_data and post_data['status'] == 'true':
            post_data['status'] = True
            print("✅ Status set to: True (checkbox checked)")
        else:
            post_data['status'] = False  # Default to False if checkbox not checked
            print("❌ Status set to: False (checkbox not checked)")
        
        # FIX 2: Force status to True for all new blogs (temporarily for testing)
        post_data['status'] = True
        print("🔧 STATUS FORCED TO TRUE FOR TESTING")
        
        # Handle client assignment properly
        client_data = request.session.get("client")
        if client_data:
            client_id = client_data[0] if isinstance(client_data, list) else client_data
            post_data['client'] = client_id
            print("Setting client to:", client_id)
        
        # Handle author assignment
        if request.user.is_authenticated:
            post_data['author'] = request.user.id
            print("Setting author to:", request.user.id)
        
        # Fix time_to_read - set default if not provided
        if 'time_to_read' not in post_data or not post_data['time_to_read']:
            post_data['time_to_read'] = "20 min"
        
        # Generate slug if not provided
        if not post_data.get('slug') and post_data.get('title'):
            title = post_data['title']
            slug = re.sub(r'[^\w\s-]', '', title).strip().lower()
            slug = re.sub(r'[-\s]+', '-', slug)
            post_data['slug'] = slug
            print("Generated slug:", slug)
        
        # FIX 3: Handle image upload properly
        try:
            # Prepare data for serializer
            serializer = BlogSerializers(data=post_data, context={'request': request})
            
            if serializer.is_valid():
                try:
                    # Save the instance with proper image handling
                    instance = serializer.save()
                    
                    # FIX 4: Manual image handling if serializer doesn't handle it
                    if request.FILES.get('image'):
                        print("🖼️ Handling image upload...")
                        instance.image = request.FILES['image']
                        instance.save()
                        print("✅ Image saved successfully")
                    
                    print("🎉 Blog saved successfully!")
                    print(f"ID: {instance.id}")
                    print(f"Title: {instance.title}")
                    print(f"Status: {instance.status}")
                    print(f"Slug: {instance.slug}")
                    print(f"Image: {instance.image}")
                    
                    return redirect('blog_detail', pk=instance.id)
                    
                except Exception as e:
                    context["errors"] = f"Error saving blog: {str(e)}"
                    print(f"❌ Error saving blog: {e}")
                    import traceback
                    traceback.print_exc()
            else:
                context["errors"] = serializer.errors
                print("❌ Serializer errors:", serializer.errors)
                
        except Exception as e:
            context["errors"] = f"Error processing form: {str(e)}"
            print(f"❌ Error processing form: {e}")
            import traceback
            traceback.print_exc()
        
        return render(request, self.template_name, context)
       
class BlogsDetailsView(CustomUpdateView):
    model = Blogs
    menu = "blog"
    template_name = "blogs/detail.html"
    fields = "__all__"
    object = None

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        instance = Blogs.objects.get(id=kwargs.get("pk"))
        context["data"] = instance
        return render(request, self.template_name, context)

    def post(self, request, *args, **kwargs):
        try:
            print("=== DEBUGGING BLOG UPDATE ===")
            print("POST data:", dict(request.POST))
            print("FILES:", dict(request.FILES))
            print("=== END DEBUGGING ===")
            
            instance = Blogs.objects.get(id=kwargs.get("pk"))
            context = self.get_context_data(**kwargs)
            
            # Create mutable copy
            post_data = request.POST.copy()
            
            # Fix checkbox value for status
            if 'status' in post_data:
                post_data['status'] = True
            else:
                post_data['status'] = False
            
            # Prepare data for serializer
            serializer = BlogSerializers(instance=instance, data=post_data, context={'request': request}, partial=True)
            
            if serializer.is_valid():
                instance = serializer.save()
                print("Blog updated successfully")
                return redirect('blog_detail', pk=instance.id)
            else:
                context["errors"] = serializer.errors
                context["data"] = instance
                print("Update errors:", serializer.errors)
                return render(request, self.template_name, context)
                
        except Exception as e:
            print(f"Error updating blog: {e}")
            import traceback
            traceback.print_exc()
            return redirect('blog_list')

class BlogsDeleteView(CustomDeleteView):
    model = Blogs
    menu = "blog"
    template_name = "blogs/delete.html"
    fields = "__all__"
    object = None

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        instance = Blogs.objects.get(id=kwargs.get("pk"))
        context["data"] = instance
        return render(request, self.template_name, context)

    def post(self, request, *args, **kwargs):
        try:
            instance = Blogs.objects.get(id=kwargs.get("pk"))
            instance.delete()
            return redirect('blog_list')
        except Exception as e:
            return redirect('blog_list')

@login_required
def export_lead_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="leads.csv"'

    writer = csv.writer(response)
    writer.writerow(["Email", "Phone", "Date", "Source", "First Name", "Last Name", "Status", "Note"])

    leads_data = Leads.objects.filter(client__in=request.session.get("client")).values_list(
        "email", "phone", "created_at", "source", "first_name", "last_name", "status", "note"
    )
    for user in leads_data:
        writer.writerow(user)

    return response


@login_required
def export_campaign_mail_delivery_csv(request):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="campaign-mail-delivery.csv"'

    writer = csv.writer(response)
    writer.writerow(["Email", "Date", "Status"])

    mailing_list = EmailCampaignMailList.objects.filter(
        email_campaign=request.GET.get("email_campaign"), client__in=request.session.get("client")
    ).values_list("email", "created_at", "status")
    for mailing in mailing_list:
        writer.writerow(mailing)

    return response


class LeadBulkUploadView(CustomCreateView):
    model = BulkLeads
    menu = "leads"
    template_name = "lead/upload-lead.html"
    fields = "__all__"
    object = None

    def post(self, request, *args, **kwargs):
        upload_type = "leads" if request.POST.get("upload_type") == "lead" else "email_contact_list"
        data = {'file': request.FILES.get("file"), 'created_by': request.user.id}
        serializer = BulkLeadsSerializers(data=data)
        context = self.get_context_data(**kwargs)
        if serializer.is_valid():
            instance = serializer.save()
            instance.client_id = request.session.get("client")[0]
            instance.save()
            process_upload_leads.delay(instance.id, upload_type=upload_type)
            return redirect(upload_type)
        else:
            context["errors"] = serializer.errors

        return render(request, self.template_name, context)


class LeadDeleteView(CustomDeleteView):
    model = Leads
    menu = "leads"
    template_name = "lead/delete.html"
    fields = "__all__"
    object = None

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        instance = Leads.objects.get(id=kwargs.get("pk"))
        context["data"] = instance
        return render(request, self.template_name, context)

    def post(self, request, *args, **kwargs):
        try:
            instance = Leads.objects.get(id=kwargs.get("pk"))
            instance.delete()
            return redirect('leads')
        except Exception as e:
            return redirect('leads')


class EmailContactListView(CustomListView):
    model = EmailList
    menu = "email_campaign"
    template_name = "email_campaign/contacts.html"
    fields = "__all__"
    is_client_filter = True


class EmailCampaignContactDeleteView(CustomDeleteView):
    model = EmailList
    menu = "email_campaign"
    template_name = "email_campaign/contact_delete.html"
    fields = "__all__"
    object = None

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        if request.GET.get("id"):
            instance = self.model.objects.get(id=request.GET.get("id"))
            context["data"] = instance
        return render(request, self.template_name, context)

    def post(self, request, *args, **kwargs):
        try:
            if request.POST.get("id"):
                instance = self.model.objects.get(id=request.POST.get("id"))
                instance.delete()
            else:
                self.model.objects.all().delete()
            return redirect('email_contact_list')
        except Exception as e:
            return redirect('email_contact_list')


class EmailAccountsContactListView(CustomListView):
    model = EmailAccounts
    menu = "email_accounts"
    template_name = "settings/email_accounts/list.html"
    fields = "__all__"
    parent_menu = "settings"


class EmailAccountsCreateView(CustomCreateView):
    model = EmailAccounts
    menu = "email_accounts"
    template_name = "settings/email_accounts/create.html"
    fields = "__all__"
    parent_menu = "settings"
    object = None

    def post(self, request, *args, **kwargs):
        serializer = EmailAccountsSerializers(data=request.POST)
        context = self.get_context_data(**kwargs)
        if serializer.is_valid():
            instance = serializer.save()
            instance.client_id = request.session.get("client")[0]
            instance.save()
            return redirect('email_account_details', pk=instance.id)
        else:
            context["errors"] = serializer.errors
        return render(request, self.template_name, context)


class EmailAccountsDetailsView(CustomUpdateView):
    model = EmailAccounts
    menu = "email_accounts"
    template_name = "settings/email_accounts/detail.html"
    fields = "__all__"
    parent_menu = "settings"
    object = None

    def post(self, request, *args, **kwargs):
        try:
            instance = EmailAccounts.objects.get(id=kwargs.get("pk"))
            serializer = EmailAccountsSerializers(data=request.POST, instance=instance)
            context = self.get_context_data(**kwargs)
            if serializer.is_valid():
                instance = serializer.save()
                instance.client_id = request.session.get("client")[0]
                instance.save()
                return redirect('email_account_details', pk=instance.id)
            else:
                context["errors"] = serializer.errors
            return redirect('email_account_details', pk=instance.id)
        except Exception as e:
            return redirect('email_contact_list')

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        instance = self.model.objects.get(id=kwargs.get("pk"))
        context["data"] = instance

        if request.GET.get("test_connection") == "true":
            context["test_connection"] = True
            try:
                response = test_email_connection(config=instance)
                context["is_success"] = response
                instance.status = response
                instance.meta_data = {}
                instance.save()
                return redirect("email_account_details", pk=instance.id)
            except Exception as e:
                instance.meta_data = {"error": str(e)}
                instance.status = False
                instance.save()
                return redirect("email_account_details", pk=instance.id)
        return render(request, self.template_name, context)


class DeleteView(CustomDeleteView):
    menu = "email_accounts"
    template_name = "delete.html"
    fields = "__all__"
    parent_menu = "settings"
    object = None

    def get(self, request, *args, **kwargs):
        from django.apps import apps
        model = apps.get_model(kwargs.get("app_name"), kwargs.get("model_name"))
        context = self.get_context_data(**kwargs)
        if request.GET.get("id"):
            instance = model.objects.get(id=request.GET.get("id"))
            context["data"] = instance
        context["app_name"] = kwargs.get("app_name")
        context["model_name"] = kwargs.get("model_name")
        context["redirect"] = request.GET.get("redirect")
        return render(request, self.template_name, context)

    def post(self, request, *args, **kwargs):
        try:
            model = apps.get_model(kwargs.get("app_name"), kwargs.get("model_name"))
            if request.POST.get("id"):
                instance = model.objects.get(id=request.POST.get("id"))
                instance.delete()
            return redirect(request.POST.get("redirect"))
        except Exception as e:
            return redirect(request.POST.get("redirect"))


@login_required
def send_test_email_view(request):
    if request.method == "POST":
        recipient = request.POST.get("recipient")
        email_account = request.POST.get("email_account")
        email_account_obj = EmailAccounts.objects.get(id=email_account)
        result = send_test_email(email_account_obj, recipient)
        return redirect("email_account_details", pk=email_account)


class EmailTemplateListView(CustomListView):
    model = EmailTemplates
    menu = "email_template"
    template_name = "email_template/list.html"
    fields = "__all__"
    parent_menu = "email_template"


class EmailTemplateCreateView(CustomCreateView):
    model = EmailTemplates
    menu = "email_template"
    template_name = "email_template/create.html"
    fields = "__all__"
    parent_menu = "email_template"
    object = None

    def post(self, request, *args, **kwargs):
        serializer = EmailTemplatesSerializers(data=request.POST)
        context = self.get_context_data(**kwargs)
        if serializer.is_valid():
            instance = serializer.save()
            instance.client_id = request.session.get("client")[0]
            instance.save()
            return redirect('email_template_details', pk=instance.id)
        else:
            context["errors"] = serializer.errors
        return render(request, self.template_name, context)


class EmailTemplateDetailsView(CustomUpdateView):
    model = EmailTemplates
    menu = "email_template"
    template_name = "email_template/detail.html"
    fields = "__all__"
    parent_menu = "email_template"
    object = None

    def post(self, request, *args, **kwargs):
        try:
            instance = EmailTemplates.objects.get(id=kwargs.get("pk"))
            serializer = EmailTemplatesSerializers(data=request.POST, instance=instance)
            context = self.get_context_data(**kwargs)
            if serializer.is_valid():
                instance = serializer.save()
                return redirect('email_template_details', pk=instance.id)
            else:
                context["errors"] = serializer.errors
            return redirect('email_template_details', pk=instance.id)
        except Exception as e:
            return redirect('email_template_list')

    def get(self, request, *args, **kwargs):
        context = self.get_context_data(**kwargs)
        instance = self.model.objects.get(id=kwargs.get("pk"))
        context["data"] = instance
        return render(request, self.template_name, context)



# ADD THESE IMPORTS AT THE TOP (if not already there)
from django.db.models import Q
from .models import ChatSession, ChatMessage, ChatUserData

# ADD THESE API VIEWS (somewhere in your views.py after existing views)

@api_view(['POST'])
@permission_classes([])
def start_chat_session(request):
    """Start a new chat session and track conversation"""
    try:
        from user.models import Clients
        client_obj = Clients.objects.filter(client_id=request.data.get("access_key")).first()
        if not client_obj:
            return JsonResponse({"msg": "Invalid access key", "success": False}, status=400)
        
        session_id = request.data.get("session_id")
        user_ip = request.META.get('REMOTE_ADDR')
        user_agent = request.META.get('HTTP_USER_AGENT', '')
        
        # Create or get session
        session, created = ChatSession.objects.get_or_create(
            session_id=session_id,
            defaults={
                'user_ip': user_ip,
                'user_agent': user_agent,
                'client': client_obj
            }
        )
        
        return JsonResponse({
            "msg": "Session started" if created else "Session resumed",
            "session_id": session.session_id,
            "success": True
        }, status=200)
        
    except Exception as e:
        return JsonResponse({"msg": str(e), "success": False}, status=400)

@api_view(['POST'])
@permission_classes([])
def track_chat_message(request):
    """Track individual chat messages"""
    try:
        session_id = request.data.get("session_id")
        message_type = request.data.get("message_type")
        content = request.data.get("content")
        flow_state = request.data.get("flow_state")
        
        session = ChatSession.objects.get(session_id=session_id)
        message = ChatMessage.objects.create(
            session=session,
            message_type=message_type,
            content=content,
            flow_state=flow_state
        )
        
        return JsonResponse({"msg": "Message tracked", "success": True}, status=200)
        
    except ChatSession.DoesNotExist:
        return JsonResponse({"msg": "Session not found", "success": False}, status=404)
    except Exception as e:
        return JsonResponse({"msg": str(e), "success": False}, status=400)

@api_view(['POST'])
@permission_classes([])
def update_chat_user_data(request):
    """Update user data collected during chat"""
    try:
        session_id = request.data.get("session_id")
        user_data = request.data.get("user_data", {})
        
        session = ChatSession.objects.get(session_id=session_id)
        user_data_obj, created = ChatUserData.objects.get_or_create(session=session)
        
        # Update fields
        for key, value in user_data.items():
            if hasattr(user_data_obj, key) and value:
                setattr(user_data_obj, key, value)
        user_data_obj.save()
        
        return JsonResponse({"msg": "User data updated", "success": True}, status=200)
        
    except ChatSession.DoesNotExist:
        return JsonResponse({"msg": "Session not found", "success": False}, status=404)
    except Exception as e:
        return JsonResponse({"msg": str(e), "success": False}, status=400)

# ADD THESE ADMIN VIEWS
@login_required
def chat_sessions_list(request):
    """Custom admin view for chat sessions"""
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "chat_sessions"
    
    # Get search query
    search_query = request.GET.get('search', '')
    if search_query:
        sessions = ChatSession.objects.filter(
            Q(session_id__icontains=search_query) |
            Q(user_ip__icontains=search_query) |
            Q(user_agent__icontains=search_query)
        ).order_by('-created_at')
    else:
        sessions = ChatSession.objects.all().order_by('-created_at')
    
    # Pagination
    paginator = Paginator(sessions, 20)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    context["sessions"] = page_obj
    context["search_query"] = search_query
    
    return render(request, 'chat_sessions/list.html', context)

@login_required
def chat_session_detail(request, pk):
    """Custom admin view for session details"""
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "chat_sessions"
    
    try:
        session = ChatSession.objects.get(id=pk)
        context["session"] = session
        context["messages"] = session.messages.all()
        context["user_data"] = getattr(session, 'user_data', None)
    except ChatSession.DoesNotExist:
        return redirect('chat_sessions_list')
    
    return render(request, 'chat_sessions/detail.html', context)

@login_required
def chat_session_delete(request, pk):
    """Delete chat session"""
    if request.method == 'POST':
        try:
            session = ChatSession.objects.get(id=pk)
            session.delete()
        except ChatSession.DoesNotExist:
            pass
    return redirect('chat_sessions_list')

# ========== CHATBOT VIEWS ==========
from django.core.paginator import Paginator
from django.db.models import Q

@login_required
def chat_sessions_list(request):
    """Custom admin view for chat sessions"""
    context = {}
    # Use your existing template layout
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "chat_sessions"
    
    # Get search query
    search_query = request.GET.get('search', '')
    if search_query:
        sessions = ChatSession.objects.filter(
            Q(session_id__icontains=search_query) |
            Q(user_ip__icontains=search_query)
        ).order_by('-created_at')
    else:
        sessions = ChatSession.objects.all().order_by('-created_at')
    
    # Pagination
    paginator = Paginator(sessions, 20)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    context["sessions"] = page_obj
    context["search_query"] = search_query
    
    return render(request, 'chat_sessions/list.html', context)

@login_required
def chat_session_detail(request, pk):
    """Custom admin view for session details"""
    context = {}
    template_layout = TemplateLayout()
    context = template_layout.init(context)
    context["menu"] = "chat_sessions"
    
    try:
        session = ChatSession.objects.get(id=pk)
        context["session"] = session
        context["messages"] = session.messages.all()
        context["user_data"] = getattr(session, 'user_data', None)
    except ChatSession.DoesNotExist:
        return redirect('chat_sessions_list')
    
    return render(request, 'chat_sessions/detail.html', context)

@login_required
def chat_session_delete(request, pk):
    """Delete chat session"""
    if request.method == 'POST':
        try:
            session = ChatSession.objects.get(id=pk)
            session_name = session.session_id
            session.delete()
            # Optional: Add success message
            from django.contrib import messages
            messages.success(request, f'Session "{session_name}" deleted successfully.')
        except ChatSession.DoesNotExist:
            from django.contrib import messages
            messages.error(request, 'Session not found.')
    
    return redirect('chat_sessions_list')

# API functions for chatbot
@api_view(['POST'])
@permission_classes([])
def start_chat_session(request):
    try:
        from user.models import Clients
        client_obj = Clients.objects.filter(client_id=request.data.get("access_key")).first()
        if not client_obj:
            return JsonResponse({"msg": "Invalid access key", "success": False}, status=400)
        
        session_id = request.data.get("session_id")
        session, created = ChatSession.objects.get_or_create(
            session_id=session_id,
            defaults={
                'user_ip': request.META.get('REMOTE_ADDR'),
                'user_agent': request.META.get('HTTP_USER_AGENT', ''),
                'client': client_obj
            }
        )
        
        return JsonResponse({"msg": "Session started", "success": True}, status=200)
    except Exception as e:
        return JsonResponse({"msg": str(e), "success": False}, status=400)

@api_view(['POST'])
@permission_classes([])
def track_chat_message(request):
    try:
        session_id = request.data.get("session_id")
        session = ChatSession.objects.get(session_id=session_id)
        ChatMessage.objects.create(
            session=session,
            message_type=request.data.get("message_type"),
            content=request.data.get("content"),
            flow_state=request.data.get("flow_state")
        )
        return JsonResponse({"msg": "Message tracked", "success": True}, status=200)
    except Exception as e:
        return JsonResponse({"msg": str(e), "success": False}, status=400)

@api_view(['POST'])
@permission_classes([])
def update_chat_user_data(request):
    try:
        session_id = request.data.get("session_id")
        session = ChatSession.objects.get(session_id=session_id)
        user_data = request.data.get("user_data", {})
        
        user_data_obj, created = ChatUserData.objects.get_or_create(session=session)
        for key, value in user_data.items():
            if hasattr(user_data_obj, key) and value:
                setattr(user_data_obj, key, value)
        user_data_obj.save()
        
        return JsonResponse({"msg": "User data updated", "success": True}, status=200)
    except Exception as e:
        return JsonResponse({"msg": str(e), "success": False}, status=400)
    

{
    'name': 'Chat Sessions',
    'url': 'chat_sessions_list',
    'icon': 'bx bx-chat',
    'menu': 'reports'
}


def dashboard(request):
    sessions_count = ChatSession.objects.count()
    context = {
        "sessions_count": sessions_count,
    }
    return render(request, "dashboard.html", context)
