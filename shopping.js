let cartTotal = Number(prompt("Enter cart total:"));
let membership = prompt("Are you a member? (yes/no)");
let discount = 0;

if ( membership === "yes" && cartTotal >= 200) {
    console.log(" 20% off");
}
else if (membership === "yes" && cartTotal < 200) {
    console.log("10% off");
}
else if (membership === "no" && cartTotal >=200){
    console.log("5% off");
}
else{
    console.log("No discount");
}