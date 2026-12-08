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

// For Loop
for (let i = 0; i < students.length; i++) {

  // Creating HTML Element dynamically
  let student = document.createElement("span");
  // Add ID and Class to the HTML Element
  student.id = students[i];
  student.classList.add("name");
  student.textContent = students[i] + " is here. ";

// Start Audio 

// Get the file name of the audio file based on the student's name and create a new Audio object
  let audio = new Audio("audio/" + students[i].toLowerCase() + ".m4a");
  

// Mouse Enter and Mouse Leave Event Listeners
    student.addEventListener("mouseenter", function() {
    audio.play();
    });
    
  student.addEventListener("mouseleave", function() {
    audio.pause();
    audio.currentTime = 0;
  });

  // End Audio

  // Appending HTML Element to the HTML Document
  document.body.appendChild(student);

}


