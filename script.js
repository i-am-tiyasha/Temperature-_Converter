function convertTemp() {
   let temp = document.getElementById("tempInput").value;
   let unit = document.getElementById("unit").value;
   let result = "";
 
   if (temp === "") {
     result = "Please enter a value!";
   } else {
     temp = parseFloat(temp);
     switch(unit) {
       case "CtoF":
         result = (temp * 9/5 + 32).toFixed(2) + " °F";
         break;
       case "FtoC":
         result = ((temp - 32) * 5/9).toFixed(2) + " °C";
         break;
       case "CtoK":
         result = (temp + 273.15).toFixed(2) + " K";
         break;
       case "KtoC":
         result = (temp - 273.15).toFixed(2) + " °C";
         break;
       case "FtoK":
         result = (((temp - 32) * 5/9) + 273.15).toFixed(2) + " K";
         break;
       case "KtoF":
         result = ((temp - 273.15) * 9/5 + 32).toFixed(2) + " °F";
         break;
       default:
         result = "Invalid selection";
     }
   }
 
   document.getElementById("result").innerText = result;
 }
 