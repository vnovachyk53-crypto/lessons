"use strict"

let someVar = 0;
++someVar;

if (someVar) {
	console.log(someVar)
}

if (2 * 20 <= 10 || 30 / 2 < 5 && 10 <= "10" || 20 === "20") {
	console.log('000');
}

for (let t = 1; t <= 10; ++t) {
	console.log(`Пункт ${t}`);
}

let numFirst = +prompt(`Введіть перше число`)
let numSecond = +prompt(`Введіть друге число`)

function division(numFirst, numSecond) {
	if (isNaN(numFirst) || isNaN(numSecond)) {
		return "Введіть числа в не це"
	}

	if (numSecond === 0) {
		return "Введіть число більше нуля замість другого числа"
	}

	return "Тут вишло " + (numFirst / numSecond)
}

console.log(division(numFirst, numSecond))

let someArray = [7, "Привіт", 10, "поставте гарну оцінку", 2]

someArray.forEach((item) => {
	if (item === 10) {
		console.log(item)
	}
})