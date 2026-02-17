const body = document.querySelector("body");
const darkBtn = document.getElementById ("darkBtn")
const img = document.createElement("img");
img.src = "bg.png";
img.id = "darkImg"


darkBtn.onclick = function () {
  if (body.style.backgroundColor === "black") {
    body.style.backgroundColor = "";
    const existingImg = document.getElementById("darkImg");
    if (existingImg) existingImg.remove();
  } else {
    body.style.backgroundColor = "black";
    body.appendChild(img);
  }
};

