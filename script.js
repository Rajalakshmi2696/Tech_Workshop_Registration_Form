document
  .getElementById("registrationForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let phone = document.getElementById("phone").value;

    let eventName = document.getElementById("event").value;

    let mode = document.querySelector('input[name="mode"]:checked');
    if (mode) {
      mode = mode.value;
    } else {
      mode = "Not Selected";
    }

    let table = document.getElementById("participantTable");

    let newRow = table.insertRow();

    newRow.insertCell(0).innerText = name;

    newRow.insertCell(1).innerText = email;

    newRow.insertCell(2).innerText = phone;

    newRow.insertCell(3).innerText = event;

    newRow.insertCell(4).innerText = mode;
    document.getElementById("registrationForm").reset();
  });
