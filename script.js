let boxes = Array.from(document.getElementsByClassName("container"));

for (let i = 0; i < boxes.length; i++) {
  if (i == 0) {
    boxes[i].style.backgroundColor = "blue";
  } 

  else if (i == 16) {
    boxes[i].style.backgroundColor = "palevioletred";
  } 

  else if (i == 8) {
    boxes[i].style.backgroundColor = "green";
  } 

  else if (i % 2 == 1) {
    boxes[i].style.backgroundColor = "lime";
  }
}

// another method's to manuplate
// let firstChild = document.querySelector(".container").style.backgroundColor = "blue";
// console.log(firstChild);

// let boxes = document.querySelectorAll(".container");
// boxes[boxes.length-1].style.backgroundColor = "palevioletred";

// boxes[boxes.length-9].style.backgroundColor = "blue";

// let evenBoxes = document.querySelectorAll(".container:nth-child(even");

// evenBoxes.forEach(box => {
//     box.style.backgroundColor = "lime";
// })
