from django.urls import path
from .views import MedicineList

urlpatterns=[
    path('register/',MedicineList.as_view(),name='register'),
    path('',MedicineList.as_view(),name='medicine'),
    path('<int:pk>/',MedicineList.as_view(),name='medicine'),
    path('createMedicine/',MedicineList.as_view(),name='createMedicine'),
    path('getMedicine/',MedicineList.as_view(),name='getMedicine'),
    path('updateMedicine/',MedicineList.as_view(),name='updateMedicine'),
    path('deleteMedicine/<int:pk>/',MedicineList.as_view(),name='deleteMedicine'),
]