let btn = document.querySelector('#btn');



function c2k(temp){
    let c2k = temp +273.15 ;
    return c2k;
}

function c2f(temp){
    let c2f = (temp * (9/5)) + 32 ;
    return c2f;
}

function k2c(temp){
    let k2c = temp - 273.15;
    return k2c;
}

function k2f(temp){
    let k2f = ((temp - 273.15) * (9/5)) + 32;
    return k2f;
}

function f2k(temp){
    let f2k = ((temp - 32) * (5/9)) + 273.15;
    return f2k;
}
function f2c(temp){
    let f2c = (temp - 32) * (5/9);
    return f2c;
}


btn.addEventListener("click",(event)=>{
    console.log('ok')

    event.preventDefault();

    let u1 = document.querySelector('#UNIT1');
    let u2 = document.querySelector('#UNIT2');
    let temp = document.querySelector('#temp');
    let result = document.querySelector('#result');

    let val1 = u1.value;   
    let val2 = u2.value;



  if(val1 == "Celsius" && val2 == "Kelvin"){
    // console.log(c2k(Number(temp.value)));

    result.innerText = c2k(Number(temp.value));
  }
  else if(val1 == "Celsius" && val2 == "Fahrenheit"){
    console.log(c2f(Number(temp.value)));
    result.innerText = c2f(Number(temp.value));
  }
  else if(val1 == "Kelvin" && val2 == "Celsius"){
    console.log(k2c(Number(temp.value)));
    result.innerText = k2c(Number(temp.value));
  }
   else if(val1 == "Kelvin" && val2 == "Fahrenheit"){
    console.log(k2f(Number(temp.value)));
    result.innerText = k2f(Number(temp.value));
  }
   else if(val1 == "Fahrenheit" && val2 == "Kelvin"){
    console.log(f2k(Number(temp.value)));
    result.innerText = f2k(Number(temp.value));
  }
   else if(val1 == "Fahrenheit" && val2 == "Celsius"){
    console.log(f2c(Number(temp.value)));
    result.innerText = f2c(Number(temp.value));
  }
  else{
    console.log(temp.value);
    result.innerText = (Number(temp.value));
  }
});


let drop1 = document.querySelector('#UNIT1');
let dropu1 = document.querySelector('.unit')
dropu1.textContent = "°C"
drop1.addEventListener("change",function(){
  let u1 = drop1.value;
  
  if(u1 == "Celsius"){
    dropu1.textContent = "°C"
  }
  else if(u1 == "Kelvin"){
    dropu1.textContent = "K"
  }
   else if(u1 == "Fahrenheit"){
    dropu1.textContent = "°F"
  }
});

let drop2 = document.querySelector('#UNIT2');
let dropu2 = document.querySelector('#unit2')
dropu2.textContent = "°C"
drop2.addEventListener("change",function(){
  let u2 = drop2.value;
  
  if(u2 == "Celsius"){
    dropu2.textContent = "°C"
  }
  else if(u2 == "Kelvin"){
    dropu2.textContent = "K"
  }
   else if(u2 == "Fahrenheit"){
    dropu2.textContent = "°F"
  }
});