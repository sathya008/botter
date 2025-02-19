import logging
import threading

from django.template import Context, Template
from .models import EmailTemplates, LeadEmailCampaign, Leads, EmailCampaign
from django.core.mail import EmailMessage
from django.template.loader import render_to_string

logger = logging.getLogger(__name__)


def get_formatted_email(body, name):
    t = Template(body)
    c = Context({'full_name': name})
    return t.render(c)


def send_campaign_email(*args, **kwargs):
    try:
        email_campaign_obj = EmailCampaign.objects.get(id=args[0])
        lead_ids = kwargs.get("lead_ids")
        email_template_obj = email_campaign_obj.email_template
        for lead_id in lead_ids:
            try:
                lead_obj = Leads.objects.get(id=lead_id)

                lead_campaign = {
                    "lead_id": lead_id,
                    "email_campaign": email_campaign_obj,
                    "status": "Draft"
                }
                try:
                    full_name = "{} {}".format(lead_obj.first_name, lead_obj.last_name)

                    msg_html = render_to_string(
                        'dynamic_email.html', {
                            "body": get_formatted_email(email_template_obj.body, full_name),
                            "signature": email_template_obj.signature
                        }
                    )
                    subject = email_template_obj.subject
                    message = EmailMessage(subject, msg_html, "harry@thebot.agency", [lead_obj.email])
                    message.content_subtype = 'html'
                    message.send()

                    lead_campaign["status"] = "Email Sent"

                except Exception as e:
                    logger.error("ERROR while sending email {}".format(str(e)))
                    lead_campaign["status"] = "Email Send Failed"

                LeadEmailCampaign.objects.create(**lead_campaign)

            except Exception as e:
                logger.error("ERROR while creating lead campaign {}".format(str(e)))

        email_campaign_obj.status = "Email Sent"
        email_campaign_obj.save()

    except Exception as e:
        logger.error("ERROR send_campaign_email - {}".format(str(e)))


def email_background_thread(*args, **kwargs):
    # do some stuff
    download_thread = threading.Thread(
        target=send_campaign_email, name="end-email", args=args, kwargs=kwargs
    )
    download_thread.start()
