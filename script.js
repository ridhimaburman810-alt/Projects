function calculate(){

let electricity = Number(document.getElementById("electricity").value);
let car = Number(document.getElementById("car").value);
let flight = Number(document.getElementById("flight").value);
let meat = Number(document.getElementById("meat").value);

if(!electricity && !car && !flight && !meat){
    alert("Please enter at least one value");
    return;
}

let electricityEmission = electricity * 0.85;
let carEmission = car * 0.21;
let flightEmission = flight * 90;
let meatEmission = meat * 7 * 52;

let total = electricityEmission + carEmission + flightEmission + meatEmission;

document.getElementById("result").innerHTML =
"Your Annual Carbon Footprint: " + total.toFixed(2) + " kg CO₂";

let impactText = "";

if(total < 2000){
    impactText = "Impact Level: Low 🌱";
}
else if(total < 6000){
    impactText = "Impact Level: Moderate ⚠";
}
else{
    impactText = "Impact Level: High 🚨";
}

document.getElementById("impact").innerHTML = impactText;

}