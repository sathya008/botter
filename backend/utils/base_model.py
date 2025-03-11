from django.db import models


class BaseModel(models.Model):
    created_by = models.ForeignKey("user.User", on_delete=models.CASCADE, related_name="user_created_%(class)ss")
    updated_by = models.ForeignKey("user.User", on_delete=models.CASCADE, related_name="user_updated_%(class)ss")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class CompanyBaseModel(BaseModel):
    company = models.ForeignKey("company.Company", on_delete=models.CASCADE, related_name="company_%(class)ss")

    class Meta:
        abstract = True
