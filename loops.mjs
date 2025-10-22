
// Given the list of numbers return average USING a for loop

let numbers = [42, 56, 38, 44, 2.3];

function average (list){
    let sum = 0;
    for (let i = 0; i< list.length; i++){
        sum += list[i];
    }
    return sum/list.length;
}
console.log(average(numbers));