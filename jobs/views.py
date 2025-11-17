from django.shortcuts import render
from rest_framework import viewsets, permissions, filters
from .models import Job
from .serializers import JobSerializer
from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to Job Portal API!")

class JobViewSet(viewsets.ModelViewSet):
    queryset = Job.objects.all().order_by('-posted_at')
    serializer_class = JobSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    
    search_fields = ['title', 'company', 'location']
    ordering_fields = ['posted_at']
    
    def perform_create(self, serializer):
        serializer.save(posted_by=self.request.user)

def job_list(request):
    jobs = Job.objects.all()
    return render(request, 'your_app/job_list.html', {'jobs': jobs})