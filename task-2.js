const mySelf = "My name is Sifat Ullah and i Am 20 years old";
let count = 0;

for (let i = 0; i < mySelf.length; i++) {
    if (mySelf[i].toLowerCase() === "a"){ 
        count++;
    }
}

console.log("Number of 'a' or 'A':", count);
