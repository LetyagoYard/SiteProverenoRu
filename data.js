// ═══ AUTH GUARD ═══
(function () {
  const pub = ['index.html', 'register.html', ''];
  const pg = location.pathname.split('/').pop();
  if (!pub.includes(pg) && !localStorage.getItem('al_user')) {
    location.href = 'index.html';
  }
})();


// ═══ DEFAULT CARS ═══
const DEFAULT_CARS = [
{
id:1,
brand:"BMW",
model:"3 Series",
body:"Седан",
trans:"Автомат",
fuel:"Бензин",
year:2019,
price:1500000,
mileage:60000,
img:"img/img1.jfif"
},

{
id:2,
brand:"Toyota",
model:"Camry",
body:"Седан",
trans:"Автомат",
fuel:"Бензин",
year:2020,
price:1800000,
mileage:40000,
img:"img/img2.jfif"
},

{
id:3,
brand:"Kia",
model:"Sportage",
body:"Кроссовер",
trans:"Автомат",
fuel:"Бензин",
year:2018,
price:1350000,
mileage:75000,
img:"img/img3.jfif"
},

{
id:4,
brand:"Mercedes",
model:"C200",
body:"Седан",
trans:"Автомат",
fuel:"Бензин",
year:2021,
price:2600000,
mileage:25000,
img:"img/img4.jfif"
},

{
id:5,
brand:"Hyundai",
model:"Solaris",
body:"Седан",
trans:"Механика",
fuel:"Бензин",
year:2017,
price:850000,
mileage:90000,
img:"img/img5.jfif"
}
];


// ═══ CARS STORAGE ═══
function getCars(){

let data = localStorage.getItem("al_cars")

if(!data){
localStorage.setItem("al_cars", JSON.stringify(DEFAULT_CARS))
return DEFAULT_CARS
}

return JSON.parse(data)

}

function saveCars(cars){
localStorage.setItem("al_cars", JSON.stringify(cars))
}


// ═══ ADD CAR ═══
function addCar(car){

const cars = getCars()

car.id = Date.now()

cars.push(car)

saveCars(cars)

}


// ═══ CART ═══
function getCart(){
return JSON.parse(localStorage.getItem('al_cart') || '[]')
}

function saveCart(c){
localStorage.setItem('al_cart', JSON.stringify(c))
}


// ═══ FAVORITES ═══
function getFavs(){
return JSON.parse(localStorage.getItem('al_favs') || '[]')
}

function saveFavs(f){
localStorage.setItem('al_favs', JSON.stringify(f))
}


// ═══ HELPERS ═══
function formatPrice(p){
return p.toLocaleString('ru') + ' ₽'
}

function calcCredit(price, deposit, months, rate){

const sum = price - deposit
const r = rate / 100 / 12
const pay = r ? sum * r / (1 - Math.pow(1 + r, -months)) : sum / months

return Math.round(pay)

}

function showToast(msg){

const t = document.getElementById('toast')
if(!t) return

t.textContent = msg
t.classList.add('show')

setTimeout(()=>{
t.classList.remove('show')
},2500)

}