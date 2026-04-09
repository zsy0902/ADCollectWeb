from django.db import models
from pymysql import NULL

class Admin(models.Model):
    id = models.CharField(max_length=25, unique=True,primary_key=True)
    password = models.CharField(max_length=25)

class User(models.Model):
    id = models.CharField(max_length=55, unique=True,primary_key=True)
    password = models.CharField(max_length=25)
    name=models.CharField(max_length=80,default=id)
    gender=models.CharField(max_length=15,blank=True, null=True)
    age=models.CharField(max_length=20,blank=True, null=True)
    phonenumber=models.CharField(max_length=11,blank=True, null=True)
    education=models.CharField(max_length=80,blank=True, null=True)
    workout=models.CharField(max_length=20,blank=True, null=True)
    readnwrite=models.CharField(max_length=20,blank=True, null=True)
    sleeping=models.CharField(max_length=30,blank=True, null=True)
    smoking=models.CharField(max_length=6,blank=True, null=True)
    diet=models.CharField(max_length=26,blank=True, null=True)
    # pollution=models.CharField(max_length=28,blank=True, null=True)
    environment=models.CharField(max_length=28,blank=True, null=True)
    ADhistory=models.CharField(max_length=6,blank=True, null=True)
    disease=models.CharField(max_length=6,blank=True, null=True)
    TBI=models.CharField(max_length=6,blank=True, null=True)

    quitsmoke=models.CharField(max_length=6,blank=True,null=True)
    smokedeep=models.CharField(max_length=15,blank=True,null=True)
    salary=models.CharField(max_length=15,blank=True,null=True)


class PicTest(models.Model):
    record_id = models.AutoField(primary_key=True)  # 新的自动生成的主键字段
    testId = models.CharField(max_length=55, unique=False,default=-1)
    testDate = models.CharField(max_length=20, blank=True, null=True, default='0000-00-00')
    startTime = models.CharField(max_length=40, blank=True, null=True, default='0000-00-00')

    # audio = models.BinaryField(blank=True, null=True)  # 用于存储二进制数据，如音频文件
    audio = models.FileField(upload_to='picTest/audio/', blank=True, null=True)  

# class PicTest2(models.Model):
#     record_id = models.AutoField(primary_key=True)  # 新的自动生成的主键字段
#     testId = models.CharField(max_length=55, unique=False,default=-1)
#     testDate = models.CharField(max_length=20, blank=True, null=True, default='0000-00-00')
#     startTime = models.CharField(max_length=40, blank=True, null=True, default='0000-00-00')

#     # audio = models.BinaryField(blank=True, null=True)  # 用于存储二进制数据，如音频文件
#     audio = models.FileField(upload_to='picTest2/audio/', blank=True, null=True)  


class QuestionTest(models.Model):
    record_id = models.AutoField(primary_key=True)  # 新的自动生成的主键字段
    testId = models.CharField(max_length=55, unique=False,default=-1)
    testDate = models.CharField(max_length=20, blank=True, null=True, default='0000-00-00')
    startTime = models.CharField(max_length=40, blank=True, null=True, default='0000-00-00')
    # canvas1 = models.ImageField(upload_to='mmse/canvas1/', blank=True, null=True)
    # canvas2 = models.ImageField(upload_to='mmse/canvas2/', blank=True, null=True)
   
    totalScore=models.CharField(max_length=5,blank=True,null=True)
    # readingScore=models.CharField(max_length=5,blank=True,null=True)
    audio = models.FileField(upload_to='mmse/audio/', blank=True, null=True)  
    
    
class MoCATest(models.Model):
    record_id = models.AutoField(primary_key=True)  # 新的自动生成的主键字段
    testId = models.CharField(max_length=55, unique=False,default=-1)
    testDate = models.CharField(max_length=20, blank=True, null=True, default='0000-00-00')
    startTime = models.CharField(max_length=40, blank=True, null=True, default='0000-00-00')
    # canvas = models.ImageField(upload_to='moca/canvas/', blank=True, null=True)
    totalScore=models.CharField(max_length=5,blank=True,null=True)
    # readingScore=models.CharField(max_length=5,blank=True,null=True)
    audio = models.FileField(upload_to='moca/audio/', blank=True, null=True) 
    
