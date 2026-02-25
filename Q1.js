<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Student Registration Form</title>
    <style>
        body {
            font-family: Arial, sans-serif;
        }
        .error {
            color: red;
            font-size: 14px;
            margin-left: 10px;
        }
        .success {
            color: green;
            font-size: 16px;
            margin-top: 15px;
        }
        label {
            display: inline-block;
            width: 120px;
            margin-top: 10px;
        }
    </style>
</head>
<body>

<h2>Student Registration Form</h2>

<form id="studentForm" onsubmit="return validateForm()">
    <div>
        <label>First Name:</label>
        <input type="text" id="firstName">
        <span class="error" id="firstNameError"></span>
    </div>

    <div>
        <label>Last Name:</label>
        <input type="text" id="lastName">
        <span class="error" id="lastNameError"></span>
    </div>

    <div>
        <label>Age:</label>
        <input type="number" id="age">
        <span class="error" id="ageError"></span>
    </div>

    <div>
        <button type="submit">Register</button>
    </div>

    <div class="success" id="successMessage"></div>
</form>

<script>
function validateForm() {
    // Clear previous messages
    document.getElementById("firstNameError").innerHTML = "";
    document.getElementById("lastNameError").innerHTML = "";
    document.getElementById("ageError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    let isValid = true;

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const age = document.getElementById("age").value.trim();

    const namePattern = /^[A-Za-z]+$/;

    // First Name validation
    if (!namePattern.test(firstName)) {
        document.getElementById("firstNameError").innerHTML =
            "Only alphabets allowed";
        isValid = false;
    }

    // Last Name validation
    if (!namePattern.test(lastName)) {
        document.getElementById("lastNameError").innerHTML =
            "Only alphabets allowed";
        isValid = false;
    }

    // Age validation
    if (age < 18 || age > 50 || age === "") {
        document.getElementById("ageError").innerHTML =
            "Age must be between 18 and 50";
        isValid = false;
    }

    // Success message
    if (isValid) {
        document.getElementById("successMessage").innerHTML =
            "Student registration successful!";
    }

    return false; // Prevent actual form submission
}
</script>

</body>
</html>
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
B
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
B
B
B
B
B
B
B
B
B
B
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A
A

