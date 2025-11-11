from django.db import models

class Medicine(models.Model):
    medicine_name = models.CharField(max_length=100,null=True,blank=True)
    medicine_description = models.TextField(null=True,blank=True)
    medicine_price = models.DecimalField(max_digits=10, decimal_places=2,null=True,blank=True)
    medicine_image = models.ImageField(upload_to='medicine_images/',null=True,blank=True)
    medicine_quantity = models.PositiveIntegerField(null=True,blank=True)
    is_deleted  = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'medicine'

# Create your models here.
