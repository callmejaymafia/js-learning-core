/*Age Counter*/

let thisYear = prompt("What year are we now?");
let bornYear = prompt("When were you born?");
let currentAge =  thisYear - bornYear;
document.getElementById("ageNow").innerHTML = ("Your're currently " + currentAge + " Years old!");

/*Conunter*/

let count = 0;

document.getElementById("decreaseBtn").onclick = function(){
  count -=1;
  document.getElementById("countLabel").innerHTML = count;
}

document.getElementById("resetBtn").onclick = function(){
  count = 0
  document.getElementById("countLabel").innerHTML = count;
}

document.getElementById("increaseBtn").onclick = function(){
  count +=1;
  document.getElementById("countLabel").innerHTML = count;
}

/*Random Number Generator*/

let x;
let y;
let z;

document.getElementById("shuffleBtn").onclick = function(){
  x = Math.floor(Math.random() *6) +1;
  y = Math.floor(Math.random() *6) +1;
  z = Math.floor(Math.random() *6) +1;

  document.getElementById("xLabel").innerHTML = x;
  document.getElementById("yLabel").innerHTML = y;
  document.getElementById("zLabel").innerHTML = z;
}

document.getElementById("resetBtn1").onclick = function(){
  x = 0;
  y = 0;
  z = 0;

  document.getElementById("xLabel").innerHTML = x;
  document.getElementById("yLabel").innerHTML = y;
  document.getElementById("zLabel").innerHTML = z;
}
