from django.db import models


class Leads(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    email = models.EmailField("Leads Email")
    phone = models.CharField("Leads Phone Number", max_length=20)
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    note = models.TextField()
    source = models.TextField(default='')
    location = models.TextField(default='')
    email_error = models.TextField(default="")

    class Meta:
        db_table = "lead"
        verbose_name_plural = "Leads"
