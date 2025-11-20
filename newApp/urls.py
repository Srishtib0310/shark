from django.contrib import admin
from django.urls import path
from . import views
from django.views.generic import TemplateView
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('header/',views.header,name="header"),
    path('',views.home,name="home"),
    path('footer/',views.footer,name="footer"),
    path('about/',views.about,name="about"),
    path('course/<str:country>',views.course,name="course"),
    path('addUniversityInfo/',views.addUniversityInfo,name="addUniversityinfo"),
    path('saveUniversityInfo/',views.saveUniversityInfo,name="saveUniversityinfo"),
    path('mbbs/<str:country>',views.mbbs,name="mbbs"),
    path('addAboutUnInfo/',views.addAboutUnInfo,name="addAboutUnInfo"),
    path('saveAboutUnInfo/',views.saveAboutUnInfo,name="saveAboutUnInfo"),
    path('contact/',views.contact,name="contact"),
    path('privacyPolicy/',views.privacyPolicy,name="privacyPolicy"),
    # path('form/',views.form,name="form"),
    path('applicationForm/',views.applicationForm,name="applicationForm"),
    path('sitemap.xml/', TemplateView.as_view(template_name='sitemap.xml', content_type='text/xml')),
    # course Pages
    path('china/',views.china,name="china"),
    path('kazakhstan/',views.kazakhstan,name="kazakhstan"),
    path('russia/',views.russia,name="russia"),
    path('nepal/',views.nepal,name="nepal"),
    path('bangladesh/',views.bangladesh,name="bangladesh"),
    path('america/',views.america,name="america"),
    path('georgia/',views.georgia,name="georgia"),
    path('kyrgyzstan/',views.kyrgyzstan,name="kyrgyzstan"),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
