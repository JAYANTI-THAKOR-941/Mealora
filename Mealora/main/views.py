from django.shortcuts import render,redirect
from . models import User,Food
from django.contrib import messages
from django.contrib.auth.hashers import make_password,check_password

from django.db.models import Q


# Create your views here.
def index(request):
    return render(request,'main/index.html')

def about(request):
    return render(request,'main/about.html')

def contact(request):
    return render(request,'main/contact.html')

def menu(request):
    return render(request,'main/menu.html')

def register(request):
    if request.method == 'POST':
        name = request.POST.get('name').strip()
        email = request.POST.get('email').strip().lower()
        password = request.POST.get('password').strip()

        if User.objects.filter(email=email).exists():
            messages.error(request, "Email already registered. Please login.")
            return redirect('register')
       
        User.objects.create(
            username = name,
            email = email,
            password = make_password(password)
        )
        messages.success(request,'Register successfully.!')
        return redirect('login')

    return render(request,'main/register.html')

def login(request):
    if request.method == 'POST':
        email = request.POST.get('email').strip().lower()
        password = request.POST.get('password')

        user = User.objects.filter(email = email).first()

        if user and check_password(password,user.password):
            request.session.cycle_key()

            request.session['user_id'] = user.id
            request.session['user_name'] = user.username
            request.session['user_email'] = user.email

            messages.success(request,'Login successfully.!')
            return redirect('/')
        else:
            messages.error(request,'Invalid email and password.!')
            return redirect('login')
        
    return render(request,'main/login.html')

def logout(request):
    if request.method == 'POST':
        request.session.flush()

        messages.success(request, 'Logout successfully')

        return redirect('/')
    else:
        return redirect('login')


def foods(request):

    foods = Food.objects.all()

    search = request.GET.get('search', '').strip()

    sort = request.GET.get('sort', '')

    # Search Food

    if search:

        foods = foods.filter(
            Q(name__icontains=search) |
            Q(category__icontains=search) |
            Q(description__icontains=search)
        )

    # Sorting

    if sort == 'price-low':

        foods = foods.order_by('price', 'id')

    elif sort == 'price-high':

        foods = foods.order_by('-price', 'id')

    elif sort == 'latest':

        foods = foods.order_by('-created_at')

    else:

        foods = foods.order_by('id')

    return render(request, 'main/menu.html', {
        'foods': foods
    })