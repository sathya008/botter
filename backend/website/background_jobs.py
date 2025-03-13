import logging
import threading
import uuid

import base64

import pandas as pd

from django.template import Context, Template
from .models import (
    EmailTemplates, EmailCampaignMailList, Leads, EmailCampaign, BulkLeads, EmailList, UnSubscribeEmailList
)
from django.core.mail import EmailMessage
from django.template.loader import render_to_string

logger = logging.getLogger(__name__)


def get_formatted_email(body, name):
    t = Template(body)
    c = Context({'full_name': name})
    return t.render(c)


def send_campaign_email(*args, **kwargs):
    try:
        un_subscribe_emails = list(
            UnSubscribeEmailList.objects.all().values_list("email", flat=True)
        )
        email_campaign_obj = EmailCampaign.objects.get(id=args[0])
        lead_ids = kwargs.get("lead_ids")
        email_template_obj = email_campaign_obj.email_template
        for lead_id in lead_ids:
            try:
                if kwargs.get("email_type") == "leads":
                    lead_obj = Leads.objects.get(id=lead_id)
                    email_list = EmailList.objects.create(
                        email=lead_obj.email, first_name=lead_obj.first_name, last_name=lead_obj.last_name,
                        status="In Progress"
                    )
                else:
                    email_list = EmailList.objects.get(id=lead_id)

                lead_campaign = {
                    "email_list_id": email_list.id,
                    "email_campaign": email_campaign_obj,
                    "status": "Draft",
                }

                if email_list.email not in un_subscribe_emails:
                    try:
                        email_unsubscribe_link = base64.b64encode(bytes(email_list.email, "utf-8")).decode('utf-8')
                        full_name = "{} {}".format(email_list.first_name, email_list.last_name)
                        msg_html = render_to_string(
                            'dynamic_email.html', {
                                "body": get_formatted_email(email_template_obj.body, full_name),
                                "signature": email_template_obj.signature,
                                "link": email_unsubscribe_link
                            }
                        )
                        subject = email_template_obj.subject
                        message = EmailMessage(subject, msg_html, "harry@thebot.agency", [email_list.email])
                        message.content_subtype = 'html'
                        message.send()

                        lead_campaign["status"] = "Email Sent"

                    except Exception as e:
                        logger.error("ERROR while sending email {}".format(str(e)))
                        lead_campaign["status"] = "Email Failed"
                else:
                    lead_campaign["status"] = "In UnSubscribed"

                EmailCampaignMailList.objects.create(**lead_campaign)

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


def upload_leads(*args, **kwargs):
    try:
        bulk_leads_obj = BulkLeads.objects.get(id=args[0])
        dataset_df = pd.read_csv(bulk_leads_obj.file).fillna("")
        dataset_df.columns = dataset_df.columns.str.lower()
        if kwargs.get("upload_type") == "leads":
            for index, row in dataset_df.iterrows():
                Leads.objects.create(
                    email=row.get("email"), first_name=row.get("first_name"), last_name=row.get("last_name"),
                    phone=row.get("phone"), note=row.get("note", ""), source=row.get("source", "")
                )
        else:
            for index, row in dataset_df.iterrows():
                EmailList.objects.create(
                    email=row.get("email"), first_name=row.get("first_name"), last_name=row.get("last_name"),
                )
        bulk_leads_obj.status = True
        bulk_leads_obj.save()
        logger.info("UPLOAD LEADS SUCCESSFUL")
    except Exception as e:
        logger.error("ERROR upload_leads - {}".format(str(e)))


def upload_leads_background_thread(*args, **kwargs):
    upload_thread = threading.Thread(
        target=upload_leads, name="upload-leads", args=args, kwargs=kwargs
    )
    upload_thread.start()
