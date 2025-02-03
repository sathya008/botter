from django.shortcuts import render
from django.core.mail import EmailMessage
from django.template.loader import render_to_string

from rest_framework.decorators import api_view, permission_classes
from django.http import JsonResponse
from .serializers import LeadsSerializers


@api_view(['POST'])
@permission_classes([])
def generate_lead(request):
    return JsonResponse(
        data={"msg": "Lead Successfully created", "data": {}, "success": True}, status=200
    )
    # serializer = LeadsSerializers(data=request.data)
    # if serializer.is_valid():
    #     instance = serializer.save()
    #     try:
    #         msg_html = render_to_string(
    #             'email.html', {"name": "{} {}".format(
    #                 request.data.get("first_name"), request.data.get("last_name")
    #             )}
    #         )
    #         subject = "Global Growth with Data-Driven Strategies 🚀"
    #         message = EmailMessage(subject, msg_html, "harry@thebot.agency", [request.data.get("email")])
    #         message.content_subtype = 'html'  # this is required because there is no plain text email version
    #         message.send()
    #
    #     except Exception as e:
    #         instance.email_error = str(e)
    #         instance.save()
    #
    #     return JsonResponse(
    #         data={"msg": "Lead Successfully created", "data": {}, "success": True}, status=200
    #     )
    #
    # return JsonResponse(
    #     data={
    #         "msg": "Something went wrong", "data": serializer.errors, "success": False
    #     }, status=400
    # )


def email_template(request):
    return render(request, 'email.html', {"name":"aljsldkjalskdjad", "domain":"adjlaskdjadks"})
