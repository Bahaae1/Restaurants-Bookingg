// دا الاليرت
let alertM = document.getElementById('transparent')
let closeAlert = document.getElementById('close-alert')
let alertMsg = document.getElementById('alert-msg')

closeAlert.addEventListener('click', ()=>{
    alertM.style.display = 'none'
})



// اظهار بيانات المطعم
window.onload = function(){
    let dataRest = JSON.parse(localStorage.getItem('clickRest') )
    console.log(dataRest.name)
    let showInfo = `
    <div class="box">
                <h2>
                    <i class="fas fa-info-circle"></i>
                    <span>معلومات عامة</span>
                </h2>
                <div class="content">
                    <div class="location">
                        <p>
                            <i class="fas fa-store"></i>
                            <span>اسم المطعم : ${dataRest.name}</span>
                        </p>
                        <p>
                            <i class="fas fa-map-marker-alt"></i>
                            <span>الموقع : ${dataRest.location}</span>
                        </p>
                        <p>
                            <i class="fas fa-utensils"></i>
                            <span>نوع المطبخ : ${dataRest.type}</span>
                        </p>
                        <p>
                            <i class="fas fa-money-bill-wave"></i>
                            <span> نطاق الاسعار : ${dataRest.price}</span>
                        </p>
                        <p>
                            <i class="fas fa-clock"></i>
                            <span>  اوقات العمل : ${dataRest.time}</span>
                        </p>
                    </div>
                </div>
            </div>
            <div class="box">
                    <h2>
                        <i class="fas fa-phone-alt"></i>
                        <span>معلومات التواصل</span>
                    </h2>
                <div class="content">
                    <div class="contact">
                        <p>
                            <i class="fas fa-phone"></i>
                            <span>الهاتف : ${dataRest.phone}</span>
                        </p>
                        <p>
                            <i class="fas fa-envelope"></i>
                            <span> البريد الإلكتروني : ${dataRest.email}</span>
                        </p>
                        <p>
                            <i class="fas fa-globe"></i>
                            <span>  الموقع الإلكتروني : ${dataRest.website}</span>
                        </p>
                    </div>
                </div>
            </div>
            <div class="box">
                <h2>
                    <i class="fas fa-check-circle"></i>
                    <span>المميزات</span>
                </h2>
                <div class="content">
                    <div class="feature">
                        <span>سرعة الخدمة</span>
                        <span>مقاعد مريحة</span>
                        <span>توصيل</span>
                        <span>مناسب للعائلات</span>
                        <span>وجبات سريعة</span>
                        <span>مكان هادئ</span>
                    </div>
                </div>
            </div>
    `
    document.querySelector('.info-restaurant').innerHTML = showInfo
}


// تجميع بيانات الحجز 
let name = document.getElementById('name');
let phone = document.getElementById('phone');
let email = document.getElementById('email');
let countPeople = document.getElementById('count-people');
let date = document.getElementById('date');
let time = document.getElementById('time');
let nots = document.getElementById('nots');
let check = document.getElementById('check');
let form = document.getElementById('form');

console.log(form)
let dataBookingArr = [];

let bookingNow = [];
// عشان اللوكل استورج بيحذف البيانات فعملت الشرط دا
if(localStorage.dataBookingArr != null){
    dataBookingArr = JSON.parse(localStorage.dataBookingArr)
}else{
    dataBookingArr = []
}
var regExEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
var regExPhone = /^01[0125][0-9]{8}$/;
var regExCount = /^[1-9][0-9]?$/;
var regExNots = /^[a-zA-Z0-9\s.,!?'-]{0,200}$/;
var regExName = /^(?:[A-Za-z]+(?:\s[A-Za-z]+){2}|[ء-ي]+(?:\s[ء-ي]+){2})$/;

var today = new Date().toISOString().split('T')[0];
document.getElementById("date").setAttribute('min', today);


// تحميع بيانات الحجز
form.addEventListener('submit' , function(e){
    e.preventDefault();
    let currentUser = JSON.parse(localStorage.getItem('currentUser') )
    let currentRest = JSON.parse(localStorage.getItem('clickRest') )
    if(regExName.test(name.value) == false || regExPhone.test(phone.value) == false || regExEmail.test(email.value) == false || regExCount.test(countPeople.value) == false || date.value === '' || time.value === ''){
        alertMsg.innerHTML = 'من فضلك ادخل جميع البيانات صحيحة'
        alertM.style.display = 'block'
    }else if(check.checked == false){
        alertMsg.innerHTML = 'من فضلك اوافق على الشروط والاحكام'
        alertM.style.display = 'block'
    }
    else{
        let BookingObj = {
            emailCurrentUser:currentUser.email,
            nameRest:currentRest.name,
            locationRest:currentRest.location,
            typeRest:currentRest.type,
            name:name.value,
            phone:phone.value,
            email:email.value,
            countPeople:countPeople.value,
            date:date.value,
            time:time.value,
            nots:nots.value,
            numBookings:Math.floor(Math.random() * 100000),
        }
        dataBookingArr.push(BookingObj)
        bookingNow.push(BookingObj)
    
    
    
        localStorage.setItem('dataBookingArr' , JSON.stringify(dataBookingArr))
        localStorage.setItem('bookingNow' , JSON.stringify(bookingNow))
    
        location.assign('../HTML/payment.html') 
        removeValue()
    }

})
// دا عشان يحذف البيانات اللي في الاينبوتات
function removeValue(){
    name.value = '';
    phone.value = '';
    email.value = '';
    countPeople.value = '';
    date.value = '';
    time.value = '';
    nots.value = '';
}


var regExEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
var regExPhone = /^01[0125][0-9]{8}$/;
var regExCount = /^[1-9][0-9]?$/;
var regExNots = /^[a-zA-Z0-9\s.,!?'-]{0,200}$/;
var today = new Date().toISOString().split('T')[0];
document.getElementById("date").setAttribute('min', today);

function validateInput(){
    if (regExEmail.test(email.value)) {
        // input.classList.remove('invalid');
        // input.classList.add('valid');
        console.log('mmmmm')
    } else {
        // input.classList.remove('valid');
        // input.classList.add('invalid');
        console.log('hhhhhhh')
    }
}
