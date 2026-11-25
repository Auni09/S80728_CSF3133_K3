// Error 1 (grade.html, onsubmit): Missing "return" before checkMark(), causing page reload and clearing result.
// Error 2 (grade.html, script src): Referenced "grades.js" instead of "grade.js".
// Error 3 (grade.html, onclick): Called "showtable()" instead of "showTable()".
// Error 4 (grade.js, Line 2): Missing "=" assignment operator when reading name.
// Error 5 (grade.js, Line 3): Missing "=" and used ")" instead of "]" when reading mark.
// Error 6 (grade.js, Line 4): Used single "=" instead of "===" in if (name === "").
// Error 7 (grade.js, Line 7): Used "isNan" instead of "isNaN".
// Error 8 (grade.js, Line 14): Used "&&" instead of "||" for out-of-range mark check.
// Error 9 (grade.js, Line 16): Missing "=" assignment operator for parseInt(mark).
// Error 10 (grade.js, Lines 24 & 26): Missing semicolon after "c" and missing "=" in grade = "F".
// Error 11 (grade.js, Lines 28 & 30): Used "getElementByID" instead of "getElementById" and "style.colour" instead of "style.color".
// Error 12 (grade.js, Lines 38 & 43): Loop started at i = 1 instead of i = 0 (skipping "A"), and used "innerHtml" instead of "innerHTML".

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let markInput = document.forms["gradeForm"]["mark"].value.trim();

  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extension: Check for empty mark field
  if (markInput === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check if input is non-numeric
  if (isNaN(markInput) || Number(markInput) !== Number(markInput)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  let mark = Number(markInput);

  // Check if mark is outside 0-100 range
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;

  // Extension: Colour-code result by grade (A/B -> green, C -> orange, F -> red)
  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  // Extension: Display date and time when checked
  const checkedDateEl = document.getElementById("checkedDate");
  checkedDateEl.innerHTML = "Checked on: " + new Date().toString();
  checkedDateEl.style.color = resultEl.style.color;

  return false; // Prevent form submission so the result stays visible
}

// Extension: Generates a random whole number from 0 to 100 into the mark field
function setRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Displays all four grades (A, B, C, F) and their mark ranges in a table
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><tr><th>Grade</th><th>Mark Range</th></tr>";

  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}