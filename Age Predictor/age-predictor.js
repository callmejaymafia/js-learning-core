document.getElementById("checkBtn").onclick = function(){
  currentyear = document.getElementById("currentYear").value;
  bornyear = document.getElementById("bornYear").value;
  resultage = currentyear - bornyear;
  document.getElementById("result").innerHTML = resultage + " Years Old!";
}