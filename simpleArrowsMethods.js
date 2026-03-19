const square = x => x * x;

const multiply = (a, b) => a * b;

const getRandomNumber = () => Math.random();

const isAdult = (age) => 
{
    let minAge = 18;
    return age >= minAge;
}

let userNames = ["oleg", "anna", "vlad"];
let upperNames = userNames.map(name => name.toUpperCase());

// funnction for start the program
function main()
{
    console.log(square(2));

    console.log(multiply(2,3));

    console.log(getRandomNumber());

    console.log(isAdult(17));

    console.log(upperNames);
}

main();