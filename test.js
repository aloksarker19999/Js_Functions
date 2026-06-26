function sleep(name, time) {
    console.log(name + " is sleeping from " + time);

    return 5; // return is a last statement.
    // It will not execute any statement after return.

}

sleep("Jasim", "10 pm");

console.log(4);




// Return examples
function myFunction(a, b) {
    console.log(hello);
    // return undefined;
}

let x = myFunction(4, 3);
console.log(x);  // undefined



// Convert Fahrenheit To Celsius
function toCelsius(fahrenheit) {
    return (5 / 9) * (fahrenheit - 32);
}
document.getElementById("demo").innerHTML = toCelsius(77);