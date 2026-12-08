var students = 
["Eden",
"Ryn",
"Jade",
"Elaine",
"Linda",
"Miso",
"Sally",
"Rin",
"Anaya",
"Aadya",
"Tess",
"Annie"]

// Selecting HTML Element
var mainContent = document.querySelector("main")
var changeButton = document.querySelector("#change")


// Defining Function
function displayName() {
  // Randomization INSIDE the function
   var randomStudentIndex = Math.floor(Math.random() * students.length)
   var randomStudent = students[randomStudentIndex]
  mainContent.textContent = randomStudent + " is here";
}

// Call Function for the First Time
displayName()

// Event Listener
changeButton.addEventListener("click", displayName)