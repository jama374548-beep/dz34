function doubleArray(arr) {
    return arr.map(item => item * 2);
}


function removeEverySecond(arr) {
    return arr.filter((_, index) => index % 2 === 0);
}


function invertArray(arr) {
    return arr.map(num => -num);
}


function take(arr, n) {
    return arr.slice(0, n);
}


function divisibleByIndex(arr) {
    return arr.filter((num, index) => index !== 0 && num % index === 0);
}


function replaceStrings(arr) {
    return arr.map(item => typeof item === "string" ? null : item);
}




console.log(doubleArray([1, 2, 3])); 

console.log(removeEverySecond(['Привет', 'Пока', 'Снова привет']));

console.log(invertArray([1, -2, 3, -4, 5]));


console.log(take([0, 1, 2, 3, 5, 8, 13], 3));


console.log(divisibleByIndex([22, -6, 32, 82, 9, 25]));


console.log(replaceStrings([4, 6, 'Ivan', 5, 'Denis']));
