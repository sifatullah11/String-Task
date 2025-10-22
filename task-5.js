let mySalf= "my name is sifat ullah"
let split = mySalf.split(" ")
// console.log(bag)
for(let i = 0; i<split.length;i++){
    let firstLetter = split[i].charAt(0).toUpperCase()
    // console.log(firstLetter)
    let add = split[i].slice(1);
    split[i]=firstLetter+add
}
let output = split.join(" ")
console.log(output)