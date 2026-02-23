console.log('#3. JavaScript homework example file')

/*
 * #1
 * Створіть об'єкт userObj, що описує людину.
 */

const userObj = {
  firstName: 'John',
  lastName: 'Smith',
  age: 25,

  /*
   * #2
   * Метод fullName(), що повертає повне ім'я.
   */
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};

// console.log(userObj)
// console.log(userObj.fullName()) // John Smith

/*
 * #3
 * defUpperStr('My text') -> 'MY TEXT'
 * defUpperStr() -> 'DEFAULT TEXT'
 * Без if, використати ||
 */

function defUpperStr(str) {
  return (str || 'default text').toUpperCase();
}

// console.log(defUpperStr('My text')) // MY TEXT
// console.log(defUpperStr())          // DEFAULT TEXT

/*
 * #4
 * evenFn(n): повертає масив парних чисел 2..n (включно), без 0
 * Тільки for
 */

function evenFn(n) {
  const res = [];
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) res.push(i);
  }
  return res;
}

// console.log(evenFn(10))
// console.log(evenFn(15))
// console.log(evenFn(20))

/*
 * #5
 * weekFn(n): 1..7 -> назва дня
 * все інше (рядок, дробове, поза 1..7) -> null
 * Обов'язково switch/case/default
 */

function weekFn(n) {
  if (typeof n !== 'number' || !Number.isInteger(n)) return null;

  switch (n) {
    case 1: return 'Понеділок';
    case 2: return 'Вівторок';
    case 3: return 'Середа';
    case 4: return 'Четвер';
    case 5: return "П'ятниця";
    case 6: return 'Субота';
    case 7: return 'Неділя';
    default: return null;
  }
}

// console.log(weekFn(1))
// console.log(weekFn(3))
// console.log(weekFn(7))
// console.log(weekFn(9))
// console.log(weekFn(1.5))
// console.log(weekFn('2'))

/*
 * #6
 * ageClassification(n): тільки тернарний оператор ?:
 * if/switch заборонено
 */

function ageClassification(n) {
  return (typeof n !== 'number' || Number.isNaN(n)) ? null
    : (n < 0) ? null
    : (n <= 24) ? 'Дитинство'
    : (n <= 44) ? 'Молодість'
    : (n <= 65) ? 'Зрілість'
    : (n <= 75) ? 'Старість'
    : (n <= 90) ? 'Довголіття'
    : (n <= 122) ? 'Рекорд'
    : null;
}

// console.log('    -1 :', ageClassification(-1))
// console.log('     0 :', ageClassification(0))
// console.log('     1 :', ageClassification(1))
// console.log('    24 :', ageClassification(24))
// console.log(' 24.01 :', ageClassification(24.01))
// console.log('    44 :', ageClassification(44))
// console.log(' 44.01 :', ageClassification(44.01))
// console.log('    65 :', ageClassification(65))
// console.log('  65.1 :', ageClassification(65.1))
// console.log('    75 :', ageClassification(75))
// console.log(' 75.01 :', ageClassification(75.01))
// console.log('    90 :', ageClassification(90))
// console.log(' 90.01 :', ageClassification(90.01))
// console.log('   122 :', ageClassification(122))
// console.log('122.01 :', ageClassification(122.01))
// console.log('   150 :', ageClassification(150))

/*
 * #7
 * oddFn(n): повертає масив непарних чисел 1..n (включно), без 0
 * Тільки while
 */

function oddFn(n) {
  const res = [];
  let i = 1;
  while (i <= n) {
    if (i % 2 !== 0) res.push(i);
    i++;
  }
  return res;
}

// console.log(oddFn(10))
// console.log(oddFn(15))
// console.log(oddFn(20))

/*
 * #8
 * mainFunc(a, b, callback)
 * якщо callback не функція -> false
 */

function mainFunc(a, b, cb) {
  return (typeof cb === 'function') ? cb(a, b) : false;
}

// cbRandom(min, max): випадкове ціле число min..max включно
function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// cbPow(num, pow): num^pow
function cbPow(num, pow) {
  return Math.pow(num, pow);
}

// cbAdd(a, b): a + b
function cbAdd(a, b) {
  return a + b;
}

// console.log(mainFunc(2, 5, cbRandom)) // випадково 2..5
// console.log(mainFunc(10, 30, cbRandom)) // випадково 10..30
// console.log(mainFunc(2, 5, cbPow)) // 32
// console.log(mainFunc(2, 5, cbAdd)) // 7
// console.log(mainFunc(2, 5, 'not a func')) // false