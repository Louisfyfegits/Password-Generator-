//Const = Final variable, cannot be reassigned
const chars = [
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "0","1","2","3","4","5","6","7","8","9",
  "!","@","#","$","%","^","&","*","(",")","_","+","-","=","{","}","[","]","|",":",";","\"","'","<",">",",",".","?","/","~","`"
];

let passwordLength = 12;


let passwordEl = document.getElementById("password")
let generateButton = document.getElementById("generateButton")
let lengthSlider = document.getElementById("lengthSlider")
let lengthValue = document.getElementById("lengthValue")
    

generateButton.addEventListener("click", generatePassword)  //generatepassword() could be used to automatically generate a password, but will only generate it once, as it will then become "undefined" due to there being no return type of the method"
lengthSlider.addEventListener("input", changelength)

function changelength(){
lengthValue.textContent = lengthSlider.value;
passwordLength = lengthSlider.value;
}

function generatePassword(){
 let password = ""
 for (let i = 0; i < passwordLength; i++){
    password += chars[randomNumber()] //parentheses are used here because we want the return type, no brackets would be a method reference.
   
}
passwordEl.textContent = password;
}

function randomNumber(){
 return Math.floor(Math.random() * chars.length)
}




