
function checkIf() {

    let age = Number(document.getElementById("age1").value);

    if (age >= 18) {
        document.getElementById("result1").innerHTML = "You are Adult";
    }
}
function checkIfElse() {

    let marks = Number(document.getElementById("marks").value);

    if (marks >= 50) {
        document.getElementById("result2").innerHTML = "Pass";
    }
    else {
        document.getElementById("result2").innerHTML = "Fail";
    }
}
function checkTernary() {

    let age = Number(document.getElementById("age2").value);

    let result = age >= 18 ? "Eligible" : "Not Eligible";

    document.getElementById("result3").innerHTML = result;
}
function checkSwitch() {

    let day = Number(document.getElementById("day").value);
    let result;

    switch (day) {

        case 1:
            result = "Monday";
            break;

        case 2:
            result = "Tuesday";
            break;

        case 3:
            result = "Wednesday";
            break;

        case 4:
            result = "Thursday";
            break;

        case 5:
            result = "Friday";
            break;

        case 6:
            result = "Saturday";
            break;

        case 7:
            result = "Sunday";
            break;

        default:
            result = "Invalid Day";
    }
    document.getElementById("result4").innerHTML = result;
}
function checkBoolean() {

    let student = document.getElementById("student").checked;

    document.getElementById("result5").innerHTML = student;
}
function checkLogical() {

    let age = Number(document.getElementById("age3").value);

    let cnic = document.getElementById("cnic").checked;

    if (age >= 18 && cnic == true) {
        document.getElementById("result6").innerHTML = "You can Apply";
    }
    else {
        document.getElementById("result6").innerHTML = "You cannot Apply";
    }
}
