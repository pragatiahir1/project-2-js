//  Enter electricity unit and calculate amount to pay
// For first 50 units, Rs: 1/unit
// For next 100 units, 2/unit
// For next 100 units, 3/ units
// For units above 250, 4/units      
// For all bills above 150 units additional surcharge of 20%  of total bill amount is added.

document.write("<h2>Q1.units</h2>")
let units=275;
let amount=0;

if(units<=50){
    amount=units*1;
}else if(units<=150){
    amount=(50*1)+(units-150)*2;
}
else if(units<=250){
    amount=(50*1)+(100*2)+(units-150)*3;
}else{
    amount=(50*1)+(100*2)+(100*3)+(units-250)*4;
}
if(amount>150){
    amount+=amount*0.2;
}


console.log("q.1 units consume"+units);
console.log("q.1 total amount to pay:rs."+amount);

document.write("1.unit consumed:="+units);
document.write("1.total amount to pay:="+amount+"</br>");



//Write a JAVASCRIPT Program to print season according user input using switch case. (e.g. 1 to 4 for "Winter", 5 to 8 for "Summer", 9 to 12 "Monsoon" then add any number print "Invalid season" etc.)//

document.write("<h2>Q2.season</h2>")
let month =12;

switch(true){
    case (month>=1 && month<=4):
    console.log("winter");
    document.write("winter");
    break;

    case (month>=5 && month<=8):
    console.log("summer");
    document.write("summer");
    break;

    case (month>=9 && month<=12):
    console.log("mansoon");
    document.write("mansoon");
    break;
    default:
        console.log("invalid season");
        document.write("invalid season"+"</br>");
        break;
    };

    document.write("</br>");
    

//Write a JAVASCRIPT Program to find rate based on year and calculate total interest using nested if. (I = PRN/100) Principal Amount (P)
//Interest Rate 
//No. of Years (N)
//(if 3>N<=5 then R is 3 | if 5>N<=8 then R is 5 | if 8>N<=12 then R is 12 | else R is 15)


document.write("<h2>Q3.Interest</h2>")
let p=20000;
let n=5;
let r=0;

if(n>3 && n<=5){
    r=3;
}else if(n>5 && n<8){
    r=5;
}else if(n>8 && n<=12){
    r=12
}else{
    r=15;
}
let interest=(p*r*n)/100;
console.log("total interest to pay:"+interest);
document.write("total interest to pay"+interest+"</br>");



//Write a JAVASCRIPT Program to check Voting Eligibility.

document.write("<h2>Q4.voting</h2>")
let age=34;
if(age>=18){
    console.log("you are eligible for vote=18");
    document.write("you are eligible for vote=18");
}else{
    console.log("you are not eligible for vote=18");
    document.write("you are not eligible for vote=18");

}
document.write("</br>");

//Write a JAVASCRIPT Program to Classify Age Group.

document.write("<h2>Q5.age group</h2>")
let ages=19;

if(ages<13){
    console.log("age group:child");
    document.write("age group:child");
}else if(ages<20){
    console.log("age group:teenager");
    document.write("age group:teenager");
}else if(ages<35){
    console.log("age group:young adult");
    document.write("age group:young adult");
}else if(ages<60){
    console.log("age group:adult");
    document.write("age group:adult");
}else{
    console.log("age group:Seniour citizen");
    document.write("age group: seniour citizen");
}

