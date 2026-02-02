function calculate () {
const num1=number (document.getElementById("num1").value);
const num2=number (document.getElementById("num2").value);
const operator =(document.getAnimations("operator").value);
let result;

if (operator === "+"){
 result = num1 + num2;
} else if (operator === "-"){
 result = num1 - num2;
} else if (operator === "/")if(num2 === 0){
  result = num1 / num2;
} else if (operator === "*"){
  result = num1 * num2;
}

  document.getElementById("result").textContent = "result:" + result;

}