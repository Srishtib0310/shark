from django.shortcuts import render,redirect


import hashlib
import uuid
import boto3
from boto3.dynamodb.conditions import Attr, Key
from decimal import Decimal
from django.core.files.storage import FileSystemStorage
# from .models import DocumentsUpload




# For Email
from django.http import HttpResponse, JsonResponse
import json
from email.mime.text import MIMEText
import smtplib



# DynamoDB cursor
db = boto3.resource(service_name = 'dynamodb',region_name = 'us-east-1',
        aws_access_key_id = 'AKIA6EW7VDYXWB6QY3W3',
        aws_secret_access_key = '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')



def header(request):
    return render(request,'partials/header.html')
def footer(request):
    return render(request,'partials/footer.html')
def home(request):
    
    return render(request,'index.html')
def about(request):
    return render(request,'About.html')

def addUniversityInfo(request):
    return render(request,'addUniversity.html')

def saveUniversityInfo(request):
    receivedData = request.POST.dict()
    del receivedData['csrfmiddlewaretoken']
    receivedData['docId'] = uuid.uuid4().hex
    # universityimage image upload
    receivedFile = request.FILES.get("universityimage")
    if receivedFile != None:
        fs = FileSystemStorage()
        fs.save(receivedFile.name,receivedFile)
        receivedData['universityimage'] = str(receivedFile.name)

    db.Table('universityInfo').put_item(Item=receivedData)
    return render(request,'addUniversity.html')

def course(request,country):

    country = country.split('-')[-1]
    
    # data={
    #     'country':country
    # }
    if country in ['china','russia','kazakhstan','nepal','bangladesh','america','kyrgyzstan','georgia']:
        return render(request, f'{country}.html')
    else:
        return redirect('/')

def mbbs(request,country):
    universityQuery = db.Table('universityInfo').scan()
    universityData = universityQuery['Items']
    # print(universityData)



    while 'LastEvaluatedKey' in universityQuery:
        universityQuery = db.Table('universityInfo').scan(
            ExclusiveStartKey=universityQuery['LastEvaluatedKey']
        )
        universityData.extend(universityQuery['Items'])
    universityQuery = db.Table('universityInfo').scan()

    data={
        'country':country,
        'universityData':universityData,
        'mbbs': True,
    }
    return render(request,'mbbs.html',data) 

def addAboutUnInfo(request):
    return render(request,'addAboutUniversityInfo.html')

def saveAboutUnInfo(request):
    return render(request,'addAboutUniversityInfo.html')

def contact(request):
    return render(request,'contact.html')



def applicationForm(request):
    receivedData = json.loads(str(request.body, encoding='utf-8'))
    print(receivedData)

    
    userEmail=receivedData.get('email')

    server = smtplib.SMTP_SSL('smtp.zoho.in', 465)
    server.login('shivam@bluflares.com', 'vVG8jN64PgDZ')
    
    if receivedData['status']=='onlyEmail':
        data = f'<div style="text-align:center;max-width:1600px;width:100%;margin:0 auto"><h1>Enquiry Message</h1><p>User Email : {userEmail}</p></div>'      
    elif receivedData['status']=='contactUs':
        userName=receivedData['name']
        userPhone=receivedData['phone']
        userState=receivedData['state']
        data = f'<div style="text-align:center;max-width:1600px;width:100%;margin:0 auto"><h1>Enquiry Message</h1> <p>User Name : {userName}</p><p>User Email : {userEmail}</p><p>User Phone number : {userPhone}</p><p>User State : {userState}</p></div>'
    elif receivedData['status']=='freeCounsellingbtn':
        userName=receivedData['name']
        userPhone=receivedData['phone']
        userEmail=receivedData['email']
        userCourse=receivedData['course']
        data = f'<div style="text-align:center;max-width:1600px;width:100%;margin:0 auto"><h1>Enquiry Message</h1> <p>User Name : {userName}</p><p>User Email : {userEmail}</p><p>User Phone number : {userPhone}</p><p>Course : {userCourse}</p></div>'
    elif receivedData['status']=='stickyFormright':
        userName=receivedData['name']
        userPhone=receivedData['phone']
        userEmail=receivedData['email']
        userCourse=receivedData['course']
        data = f'<div style="text-align:center;max-width:1600px;width:100%;margin:0 auto"><h1>Enquiry Message</h1> <p>User Name : {userName}</p><p>User Email : {userEmail}</p><p>User Phone number : {userPhone}</p><p>Course : {userCourse}</p></div>'
    elif receivedData['status']=='mbbsPage':
        userName=receivedData['name']
        userPhone=receivedData['phone']
        userCourse=receivedData['course']

        universityName=receivedData['universityName']
        universityCourse=receivedData['universityCourse']
        universityCountry=receivedData['universityCountry']
        universityDegree=receivedData['universityDegree']
        universityType=receivedData['universityType']
        universityEstdYear=receivedData['universityEstdYear']
        universityEcfmgStatus=receivedData['universityEcfmgStatus']
        universityGrade=receivedData['universityGrade']
        universityFee=receivedData['universityFee']
        universityMediumofCourse=receivedData['universityMediumofCourse']
        universityWorldRank=receivedData['universityWorldRank']
        universityAvailableIntake=receivedData['universityAvailableIntake']
        universityCourseDuration=receivedData['universityCourseDuration']
        universitySpecilizarion=receivedData['universitySpecilizarion']

        data = f'<div style="text-align:left;max-width:1600px;width:100%;margin:0 auto"><h1>Enquiry Message</h1> <p>User Name : {userName}</p><p>User Email : {userEmail}</p><p>User Phone number : {userPhone}</p><p>User Course : {userCourse}</p><p>University Name : {universityName}</p><p>Course : {universityCourse}</p><p>Country : {universityCountry}</p><p>Degree : {universityDegree}</p><p>University Type : {universityType}</p><p>Estd. Year : {universityEstdYear}</p><p>ECFMG Status : {universityEcfmgStatus}</p><p>University Grade : {universityGrade}</p><p>Course Fee : ₹ {universityFee} Lacs</p><p>Medium of Course : {universityMediumofCourse}</p><p>World Rank : {universityWorldRank}</p><p>Available Intake : {universityAvailableIntake}</p><p>Course Duration : {universityCourseDuration}</p><p>Specialization : {universitySpecilizarion}</p></div>'
    elif receivedData['status']=='CoursePageNumber':
        userPhone=receivedData['phone']
        data = f'<div style="text-align:center;max-width:1600px;width:100%;margin:0 auto"><h2>User Requested a Call Back</h2> <p>User Phone number : {userPhone}</p></div>'
    else:
        userName=receivedData['name']
        userPhone=receivedData['phone']
        userCourse=receivedData['course']
        data = f'<div style="text-align:center;max-width:1600px;width:100%;margin:0 auto"><h1>Enquiry Message</h1> <p>User Name : {userName}</p><p>User Email : {userEmail}</p><p>User Phone number : {userPhone}</p><p>User Course : {userCourse}</p></div>'

    

    msg = MIMEText(str(data), 'html')
    print(msg)
    # recipients = ['ashwanisingh2813@gmail.com']
    recipients = ['sharkoverseasoffical@gmail.com']
    msg['Subject'] = "Enquiry Message"
    msg['From'] = "shivam@bluflares.com"
    msg['To'] = ", ".join(recipients)
    server.sendmail("sharkoverseasoffical@gmail.com", recipients, msg.as_string())
    # server.sendmail("ashwanisingh2813@gmail.com", recipients, msg.as_string())
    server.close()

    print('done')
    return JsonResponse({'status':'success'})

def privacyPolicy(request):
    return render(request, 'privacyPolicy.html')

# SEO Pages




## Country Pages 

def china(request):
    return render(request,'china.html')
def russia(request):
    return render(request,'russia.html')
def kazakhstan(request):
    return render(request,'kazakhstan.html')
def nepal(request):
    return render(request,'nepal.html')
def bangladesh(request):
    return render(request,'bangladesh.html')
def america(request):
    return render(request,'america.html')
def georgia(request):
    return render(request,'georgia.html')
def kyrgyzstan(request):
    return render(request,'kyrgyzstan.html')