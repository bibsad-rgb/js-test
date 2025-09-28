let username;
let age;
let school;
let home;
let summary = username + age + school + home;



document.getElementById("mySubmit1").onclick = function() {
    username = document.getElementById("myUsername").value; 
    document.getElementById("myP1").textContent = `Hello ${username}`;
}

document.getElementById("mySubmit2").onclick = function () {
    age = document.getElementById("myAge").value;
    document.getElementById("myP2").textContent = `${age} years old`;
}
document.getElementById("mySubmit3").onlcick = function () {
    school = document.getElementById("mySchool").value;
    document.getElementById("myP3").textContent = `You got to ${school}`;

}
document.getElementById("mySubmit4").onlcick = function () {
    home = document.getElementById("myHome").value;
    document.getElementById("myP4").textContent = `You live in ${home}`
}

document.getElementById("mySummary").value;
