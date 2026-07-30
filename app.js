let birthDay = prompt("enter your birthday like that YYYY.MM.DD");
let monthDay = birthDay.split(".")[1];
let day = Number(birthDay.split(".")[2]);
let year = Number(birthDay.split(".")[0]);
let month 
switch(monthDay){
    case "01":
        month = "January";
        break;
    case "02":
        month = "February";
        break;
    case "03":
         month = "March";
         break;
    case "04":
        month = "April";
        break;
    case "05":
        month = "May";
        break;
    case "06":
        month = "June";
        break;
    case "07":
        month = "July";
        break;
    case "08":
        month = "August";
        break;
    case "09":
        month = "September";
        break;
    case "10":
        month = "October";
        break;
    case "11":
        month = "November";
        break;
    case "12":
        month = "December";
        break;
    default:
        month = "there is no this type Month";
        break;
}
if (Number(birthDay.split(".")[2] < 32) &&  month != "there is no this type Month"){
    console.log( day + " " + month + " " + year + "-ci il");

}
else{
    console.log("this birthday Date is not  possible");
}