console.log("1.Типи даних");

const dogAgeYear = 4;
const dogBreed = "Scottish terrier";
const isVaccinated = true;
const color = ["Чорний", "Тигровий", "Пшеничний"];
const dogProfile = {
    nickname: "Астерікс",
    breed: "Scottish terrier",
    age: 4,
    color: "Чорний",
}

console.log("Вік:", dogAgeYear, typeof dogAgeYear);
console.log("Порода:", dogBreed, typeof dogBreed);
console.log("Щеплення:", isVaccinated, typeof isVaccinated);
console.log("Картка собаки:", dogProfile, typeof dogProfile);
console.log("Колір:", color, Array.isArray(color));

console.log("2.Присвоєння та мутація");
const kennelInfo = {
  city: "Запоріжжя",
  country: "Ukraine"
};
console.log("Дані про розташування:", kennelInfo);
kennelInfo.city = "Одеса";
console.log("Дані про ПІСЛЯ мутації поля city:", kennelInfo);
kennelInfo.country = "Poland";
console.log("Дані про ПІСЛЯ мутації поля country:", kennelInfo);
let walkTime = 30;
console.log(walkTime);
walkTime = 50;
console.log(walkTime);

console.log("3.Форматування числа у рядок через toFixed(2)");
const dogWeight = 10.546;
const formatWeight = dogWeight.toFixed(2);
console.log(formatWeight, typeof formatWeight);

console.log("4.Граничні випадки чисел");

const dogWeightInput = "520гр";
const inforWeight = Number(dogWeightInput);
console.log(inforWeight);
console.log(Number.isNaN(inforWeight));

const bigValue = 100n;
const numberValue = 20;
try {
  const sum = bigValue + numberValue;
  console.log("Результат:", sum);
} catch (error) {
  console.log(error.name);
}
// Оператор "+" не може автоматично об'єднати звичайне число (Number) і велике
// ціле число (BigInt), щоб не виникло втрати точності під час неявного перетворення
// типів. Якщо виконати такий вираз, JavaScript викине TypeError.

console.log("5. Операції з BigInt");

const dogFood = 123n;
const dogFoodMonth = 123n + 1n;
console.log(dogFoodMonth);
console.log(typeof dogFoodMonth);