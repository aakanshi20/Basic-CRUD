from django.shortcuts import render
from django.http import HttpResponse
from .models import Medicine
from .serializers import MedicineSerializers
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from django.contrib.auth.models import User
import logging

logger = logging.getLogger('myapp')

class RegisterView(APIView):
    def post(self,request):
        username = request.data.get('username')
        password = request.data.get('password')
        email = request.data.get('email')

        if  not username or not password:
            return Response({
                'success': False,
                'message': 'Username and password are required'
            })
        
        if User.objects.filter(username=username).exists():
            return Response({
                'success': False,
                'message': 'Username already exists'
            })
        
        user = User.objects.create_user(username=username,password=password,email=email)
        return Response({
            'success': True,
            'message': 'User registered successfully'
        })


class MedicineList(APIView):
    authenticated_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]
    def get(self, request,pk=None):
        try:
            if pk:
                logger.info(f'Fetching medicine with id {pk}')
                try:
                    medicines = Medicine.objects.get(id=pk,is_deleted=0)
                    serializer = MedicineSerializers(medicines)
                    logger.debug(f'Medicine data fetched: {serializer.data}')
                    return Response({
                            'success': True,
                            'message': 'Medicine fetched successfully',
                            'data': serializer.data
                        })
                except Medicine.DoesNotExist:
                    logger.warning(f'Medicine with id {pk} does not exist')
                    return Response({
                        'success': False,
                        'message': 'Medicine does not found',
                    })
                          
            else:
                logger.info('Fetching all medicines')
                medicines = Medicine.objects.filter(is_deleted=0).order_by('created_at')
                serializer = MedicineSerializers(medicines, many=True)
                logger.debug(f"Fetched {len(medicines)} medicines")
                return Response({
                    'success': True,
                    'message': 'Medicines fetched successfully',
                    'data': serializer.data
                })
        except Exception as e:
            logger.exception("Error while fetching medicine(s)") 
            return Response({
                'success': False,
                'message': str(e)
            })
        
    

    def post (self, request):
        try:
            action = request.data.get('action')
            if action == 'getMedicine':
                pk = request.data.get('id')
                if pk:
                    logger.info(f'Fetching medicine with id {pk}')
                    try:
                        medicines = Medicine.objects.get(id=pk,is_deleted=0)
                        serializer = MedicineSerializers(medicines, context={'request': request})
                        logger.debug(f'Medicine data fetched: {serializer.data}')
                        return Response({
                                'success': True,
                                'message': 'Medicine fetched successfully',
                                'data': serializer.data
                            })
                    except Medicine.DoesNotExist:
                        logger.warning(f'Medicine with id { pk} does not exist')
                        return Response({
                            'success': False,
                            'message': 'Medicine does not found',   
                        })
                else:
                    logger.info('Fetching all medicines')
                    medicines = Medicine.objects.filter(is_deleted=0).order_by('created_at')
                    serializer = MedicineSerializers(medicines, many=True, context={'request': request})
                    logger.debug(f"Fetched {len(medicines)} medicines")
                    return Response({
                        'success': True,
                        'message': 'Medicines fetched successfully',
                        'data': serializer.data
                    })
            
            elif action == 'createMedicine':
                logger.info('Creating a new medicine')
                ser = MedicineSerializers(data=request.data, context={'request': request})
                if ser.is_valid():
                    ser.save()
                    logger.debug('Medicine created successfully')
                    return Response({
                        'success': True,
                        'message': 'Medicine created successfully',
                        'data': ser.data
                    })
                else:
                    logger.warning(f"Validation failed: {ser.errors}")
                    return Response({
                        'success': False,
                        'message': 'Validation failed',
                        'errors': ser.errors
                        })
                
            else:
                logger.error(action)
                return Response({
                    'success': False,
                    'message': 'Invalid action'
                })
            
        except Exception as e:
            logger.exception("Error while creating medicine")
            return Response({
                'success': False,
                'message': str(e)
            })
     
    def put (self, request):
        try:
            logger.info('Updating a medicine by id')
            pk = request.data.get('id')
            try:
                if pk is None:
                    return Response({
                        'success': False,
                        'message': 'id is required'
                    })
                medicines = Medicine.objects.get(id=pk,is_deleted=0)
                serializer = MedicineSerializers(medicines, data=request.data,context={'request': request})
                if serializer.is_valid():
                    serializer.save()
                    logger.debug('Medicine updated successfully')
                    return Response({
                        'success': True,
                        'message': 'Medicine updated successfully',
                        'data': serializer.data
                    })
                else:
                    logger.warning('Invalid data')
                    return Response({
                        'success': False,
                        'message': 'Invalid data',
                        'data': serializer.errors
                    })
            except Medicine.DoesNotExist:
                logger.warning(f'Medicine with id {pk} does not exist')
                return Response({
                    'success': False,
                    'message': 'Medicine does not found',
                })
        except Exception as e:
            logger.exception("Error while updating medicine")
            return Response({
                'success': False,
                'message': str(e)
            })
        

    def delete (self, request,pk=None):
        try:
            logger.info('Deleting a medicine by id')
            medicine = Medicine.objects.get(id=pk,is_deleted=0)
            medicine.is_deleted = 1
            medicine.save()
            logger.debug('Medicine deleted successfully')
            return Response({
                'success': True,
                'message': 'Medicine deleted successfully',
            })
        except Medicine.DoesNotExist:
            logger.warning(f'Medicine with id {pk} does not exist')
            return Response({
                'success': False,
                'message': 'Medicine does {pk} not found',
            })
        except Exception as e:
            logger.exception("Error while deleting medicine")
            return Response({
                'success': False,
                'message': str(e)
            })
