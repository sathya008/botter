import logging
import threading

from django.template import Context, Template
from .models import Emails
from django.core.mail import EmailMessage
from django.template.loader import render_to_string

logger = logging.getLogger(__name__)


def send_email(*args, **kwargs):
    try:
        email_obj = Emails.objects.get(id=args[0])
        message = EmailMessage(
            email_obj.subject, email_obj.body, "harry@thebot.agency", [email_obj.email],
            cc=email_obj.cc.split(","), bcc=email_obj.bcc.split(",")
        )
        for attach in email_obj.email_attachment.all():
            try:
                message.attach(attach.file.name, attach.file.read())
            except Exception as e:
                logger.error("ERROR while attaching file - {}".format(attach.file.name))

        message.content_subtype = 'html'
        message.send()

        email_obj.status = "Email Sent"
        email_obj.save()

    except Exception as e:
        logger.error("ERROR send_campaign_email - {}".format(str(e)))