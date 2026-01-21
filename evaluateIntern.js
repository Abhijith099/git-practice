console.log("Evaluate Intern script loaded.");
function evaluation() {
    let internName = document.getElementById("internName").value;
    let hours = Number(document.getElementById("hoursWorked").value);

    let status;

    if (hours >= 55) {
        status = "Eligible for Internship";
    } else {
        status = "Not Eligible for Internship";
    }

    document.getElementById("result").innerHTML =
        "Name: " + internName + "<br>" +
        "Internship Status: " + status;
}
