import uuid

from django.db import models
from utils.base_model import BaseModel, CompanyBaseModel
from .constants import QUOTATION_STATUS_CHOICES


def items_file_upload_to(instance, filename):
    ext = filename.split('.')[-1]
    return '{}/{}/{}'.format(
        instance._meta.db_table, instance.code, "{}.{}".format(uuid.uuid4().hex, ext)
    )


class TaxTemplate(CompanyBaseModel):
    name = models.CharField(max_length=250)
    status = models.BooleanField(default=True)

    class Meta:
        db_table = "tax_template"
        verbose_name_plural = "Tax Template"


class TaxTemplateItems(CompanyBaseModel):
    name = models.CharField(max_length=250)
    tax_template = models.ForeignKey(TaxTemplate, on_delete=models.CASCADE, related_name="tax_templates")
    tax_percentage = models.FloatField(default=0.0)

    class Meta:
        db_table = "tax_template_items"
        verbose_name_plural = "Tax Template Items"


class Items(CompanyBaseModel):
    name = models.CharField(max_length=250)
    code = models.CharField(max_length=250)
    description = models.TextField(null=True, blank=True)
    image = models.FileField(upload_to=items_file_upload_to, null=True, blank=True)
    tax_template = models.ForeignKey(TaxTemplate, related_name="item_tax_template", on_delete=models.CASCADE)
    is_igst_item = models.BooleanField(default=False)
    price_in_rs = models.FloatField(default=0.0)
    price_in_dollar = models.FloatField(default=0.0)

    class Meta:
        db_table = "items"
        verbose_name_plural = "Items"


class Address(CompanyBaseModel):
    name = models.CharField(max_length=250)
    address = models.TextField()
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    address_type = models.CharField(
        max_length=100, choices=(("Shipping Address", "Shipping Address"), ("Billing Address", "Billing Address"))
    )
    state = models.CharField(max_length=100)
    country = models.CharField(max_length=100)

    class Meta:
        db_table = "address"
        verbose_name_plural = "Address"


class TermsAndConditions(CompanyBaseModel):
    name = models.CharField(max_length=200)
    description = models.TextField()

    class Meta:
        db_table = "terms_and_conditions"
        verbose_name_plural = "Terms And Conditions"


class Customer(CompanyBaseModel):
    name = models.CharField(max_length=200)
    description = models.TextField(null=True, blank=True)
    address = models.ManyToManyField(Address)
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    website = models.URLField(null=True, blank=True)
    gst_no = models.CharField(max_length=15)
    status = models.BooleanField(default=True)

    class Meta:
        db_table = "customer"
        verbose_name_plural = "Customer"


class Quotation(CompanyBaseModel):
    date = models.DateField()
    customer = models.ForeignKey(Customer, related_name="quotation_customer", on_delete=models.CASCADE)
    shipping_address = models.ForeignKey(Address, related_name="quotation_shipping_address", on_delete=models.CASCADE)
    billing_address = models.ForeignKey(Address, related_name="quotation_billing_address", on_delete=models.CASCADE)
    status = models.CharField(max_length=50, choices=QUOTATION_STATUS_CHOICES, default="Draft")
    terms_and_condition = models.ForeignKey(
        TermsAndConditions, related_name="quotation_terms_and_condition", on_delete=models.CASCADE
    )
    bank_details = models.ForeignKey(
        "company.BankDetails", related_name="quotation_bank_details", on_delete=models.CASCADE
    )
    net_amount = models.FloatField(default=0.0)
    discount_percentage = models.FloatField(default=0.0)
    discount_amount = models.FloatField(default=0.0)
    gross_amount = models.FloatField(default=0.0)
    tax_amount = models.FloatField(default=0.0)
    tax_data = models.JSONField(default=None)

    class Meta:
        db_table = "quotation"
        verbose_name_plural = "Quotation"


class QuotationItems(CompanyBaseModel):
    quotation = models.ForeignKey(Quotation, related_name="quotation_item_fk", on_delete=models.CASCADE)
    item = models.ForeignKey(Items, related_name="quotation_item", on_delete=models.CASCADE)
    qty = models.FloatField(default=0.0)
    price = models.FloatField(default=0.0)
    discount_per = models.FloatField(default=0.0)
    discount_amount = models.FloatField(default=0.0)
    net_amount = models.FloatField(default=0.0)
    gross_amount = models.FloatField(default=0.0)
    tax_amount = models.FloatField(default=0.0)
    tax_data = models.JSONField(default=None)

    class Meta:
        db_table = "quotation_items"
        verbose_name_plural = "Quotation Items"
