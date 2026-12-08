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



// Defining Function
function displayName(name) {
  mainContent.textContent = name + " is here";
}

// Running/Calling Function (if not randomizing)
// displayName(students[0])

// Randomization
 var randomStudentIndex = Math.floor(Math.random() * students.length)
 var randomStudent = students[randomStudentIndex]

// Calling Function    
displayName(randomStudent)



