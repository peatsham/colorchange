function toggleColor() {
  const div = document.getElementById("myDIV");
  if (div.style.backgroundColor === "lightblue") {
    div.style.backgroundColor = "tomato";
  } else {
    div.style.backgroundColor = "lightblue";
  }
  checkSameColor();
}
function toggleColor1() {
  const div = document.getElementById("myDIV1");
  if (div.style.backgroundColor === "lightblue") {
    div.style.backgroundColor = "green";
  } else {
    div.style.backgroundColor = "lightblue";
  }
  checkSameColor();
}
function checkSameColor() {
  const div1 = document.getElementById("myDIV");
  const div2 = document.getElementById("myDIV1");
debugger
  if (div1.style.backgroundColor === div2.style.backgroundColor) {
    div1.style.backgroundColor = "white";
    div2.style.backgroundColor = "white";
  }
}
// function compareColors(myDIV, myDIV1) {
//     const el1 = document.getElementById(myDIV);
//     const el2 = document.getElementById(myDIV1);

//     const color1 = getComputedStyle(el1).backgroundColor;
//     const color2 = getComputedStyle(el2).backgroundColor;

//     if (color1 === color2) {
//       console.log(`${id1} and ${id2} have the SAME color: ${color1}`);
      
//       // Change both divs to a new color (e.g., yellow)
//       el1.style.backgroundColor = "yellow";
//       el2.style.backgroundColor = "yellow";
//     } else {
//       console.log(`${id1} and ${id2} have DIFFERENT colors.`); 
//     }}