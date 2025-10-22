let str = "Example text with X and x";

if(str.includes("x")){
    str = str.replace(/x/g, "y"); 
}

if(str.includes("X")){
    str = str.replace(/X/g, "Y"); 
}

console.log(str);
