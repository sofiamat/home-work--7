const numbers = [32, 54, 98, 9, 12];
let max = numbers[0];

for (let number of numbers) {
  if (number > max) {
    max = number;
  }
}
alert(max);
