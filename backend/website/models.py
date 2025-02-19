from django.db import models
from django.db.models.signals import pre_delete
from django.dispatch import receiver
from .constants import INTERESTED_IN_CHOICES


def blog_image_upload_path(instance, filename):
    return '{2}/{0}/{1}'.format(instance.slug, filename, instance._meta.db_table)


class Leads(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    email = models.EmailField("Leads Email")
    phone = models.CharField("Leads Phone Number", max_length=20)
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    note = models.TextField(null=True, blank=True)
    source = models.TextField(default='')
    location = models.TextField(default='')
    email_error = models.TextField(default="")
    interested_in = models.CharField(max_length=100, choices=INTERESTED_IN_CHOICES, default=INTERESTED_IN_CHOICES[0][0])

    class Meta:
        db_table = "lead"
        verbose_name_plural = "Leads"

    @property
    def full_name(self):
        return "{} {}".format(self.first_name, self.last_name)


class Blogs(models.Model):
    title = models.TextField()
    description = models.TextField()
    content = models.TextField()
    status = models.BooleanField(default=False)
    slug = models.CharField(max_length=200)
    author = models.ForeignKey("user.User", on_delete=models.CASCADE)
    date = models.DateTimeField()
    image = models.FileField(upload_to=blog_image_upload_path)
    time_to_read = models.CharField(max_length=50, default="20 min")
    keywords = models.TextField(null=True, blank=True)

    class Meta:
        db_table = "blog"
        verbose_name_plural = "Blogs"


@receiver(pre_delete, sender=Blogs, dispatch_uid='blog_file_delete')
def blog_file_deletion(sender, instance, using, **kwargs):
    if instance.image:
        try:
            instance.image.delete(instance.image.name)
        except Exception as e:
            print("ERROR in connector_file_deletion - {}".format(str(e)))


class EmailTemplates(models.Model):
    name = models.CharField(max_length=100)
    subject = models.TextField()
    body = models.TextField()
    signature = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(
        "user.User", related_name="email_created_by", on_delete=models.SET_NULL,
        null=True, blank=True
    )
    updated_by = models.ForeignKey(
        "user.User", related_name="email_updated_by", on_delete=models.SET_NULL, null=True, blank=True
    )

    class Meta:
        db_table = "email_templates"
        verbose_name_plural = "Email Templates"


class EmailCampaign(models.Model):
    name = models.CharField(max_length=100)
    email_template = models.ForeignKey(
        EmailTemplates, related_name="email_campaign_template", on_delete=models.CASCADE
    )
    status = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(
        "user.User", related_name="created_by_%(class)ss", on_delete=models.SET_NULL,
        null=True, blank=True
    )
    updated_by = models.ForeignKey(
        "user.User", related_name="updated_by_%(class)ss", on_delete=models.SET_NULL, null=True, blank=True
    )

    class Meta:
        db_table = "email_campaign"
        verbose_name_plural = "Email Campaign"


class LeadEmailCampaign(models.Model):
    lead = models.ForeignKey(Leads, on_delete=models.CASCADE, related_name="lead_email_campaign")
    email_campaign = models.ForeignKey(
        EmailCampaign, on_delete=models.CASCADE, related_name="email_campaign_fk", null=True, blank=True
    )
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=100, default="Draft")
    meta_data = models.JSONField(null=True, blank=True)

    class Meta:
        db_table = "lead_email_campaign"
        verbose_name_plural = "Lead Email Campaign"
