let text = "Education is awesome"
text=text.toLowerCase();
let hasA = text.includes("a");
let hasE = text.includes("e");
let hasI = text.includes("i");
let hasO = text.includes("o");
let hasU = text.includes("u");
if(hasA && hasE && hasI && hasO && hasU){
    console.log ("The string contains all vowels!")
} 
else{
    console.log("The string does NOT contain all vowels.")
}
