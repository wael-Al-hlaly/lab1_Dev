document.write("<h2>ثالثاً: مخرجات الأساسيات والمتغيرات</h2>");

var x = 10;
var x = 20;
x = 30;
console.log(x);
document.write(x + "<br>");

let y = 10;
console.log(y);

const z = 200;

if (true) {
    var a = "var يتسرب لخارج الأقواس";
    let b = "let محمي داخل الأقواس";
    const c = "const محمي داخل الأقواس";
    console.log(b);
}
console.log(a);

let score = 100;
let namee = "أحمد";

document.write(".. يتم كتابة النص المراد طباعته هنا");
document.write("<h1> كتابة نص يقع عليه تأثير وسم من أوسمة ال html</h1>");
document.write("<h1 style='color:red'> css طباعة نص يقع عليه تأثير خصائص ال </h1>");

var name = "ali";
document.write("<br>");
document.write("welcome <br>");

let std_namew = window.prompt("أدخل اسمك من فضلك", "اسمك");
alert(" ... أهلا بك في " + std_namew + " في موقعنا");

let city = window.prompt("أدخل اسم مدينتك من فضلك ؟ ");

let con = window.confirm(" هل تريد حفظ البيانات؟");
if (con == true) {
    console.log("true");
} else {
    console.log("false");
}

let numinteger = 25;
let numfloat = 2.4;
let std_name = "Ahmed";
let flag = true;
const dept_num = 20;

std_name = window.prompt("أدخل اسمك من فضلك", "اسمك");
document.write("<b> اسمك هو :" + std_name + "</b><br><hr>");



document.write("<h2>رابعاً: مخرجات الشروط والحلقات</h2>");

let password = "ali_2024";
let password1;
password1 = window.prompt("أدخل كلمة المرور");

if (password1 == password) {
    alert("welcome");
    let country;
    country = window.prompt("أدخل اسم الدولة لتعرف عاصمتها ");

    switch (country) {
        case "اليمن":
            document.writeln("عاصمة دولة اليمن صنعاء ");
            break;
        case "مصر":
            document.writeln("عاصمة دولة مصر القاهرة");
            break;
        case "العراق":
            document.writeln("عاصمة دولة العراق بغداد");
            break;
        case "الأردن":
            document.writeln("عاصمة دولة الأردن عمان ");
            break;
        case "السودان":
            document.writeln("عاصمة دولة السودان الخرطوم ");
            break;
        case "سوريا":
            document.writeln("عاصمة دولة سوريا دمشق");
            break;
        case "فلسطين":
            document.writeln("عاصمة دولة فلسطين القدس");
            break;
        default:
            document.writeln("الدولة التي أدخلتها ليست من ضمن الخيارات المتاحة ");
    }
    document.write("<br>");
} else {
    alert("كلمة المرور غير صحيحة");
}

for (var i = 1; i <= 10; i++) {
    document.write(i + " ");
}
document.write("<br>");

let fact = 1;
let num = prompt("أدخل رقم لمعرفة المضروب ");
for (let i = 1; i <= num; i++) {
    fact *= i;
}
alert("مضروب العدد " + num + " هو :" + fact);

var i = 10;
while (i > 0) {
    document.write(i + " ");
    i--;
}
document.write("<br>");

i = 1;
do {
    document.write("welcome" + " ");
    i++;
} while (i <= 10);
document.write("<br><hr>");



document.write("<h2>خامساً: مخرجات المصفوفات</h2>");

function square() {
    let x = 5;
    let s = gets(x);
    var ee = document.getElementById("btn");
    ee.innerText = s;
    return s;
}

function gets(y) {
    return y * y;
}

function showMenu() {
    let menu = document.getElementById("sweetsContainer");
    menu.style.display = "block";
    menu.style.background = "red";
}
function hideMenu() {
    let menu = document.getElementById("sweetsContainer");
    menu.style.display = "none";
}

function showDate() {
    let date = document.getElementById("btn2");
    let currentDate = new Date();
    date.innerText = currentDate.toString();
}

function addNewElement() {
    let box = document.getElementById("myBox");
    let newP = document.createElement("p");
    let result = square();
    newP.textContent = "مربع العدد هو " + result;
    newP.style.color = "#1a1a1a";
    newP.style.border = "3px solid #ccc";
    newP.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
    box.appendChild(newP);
}

var student = new Array("Ahmed", "khalid", "Mohammed");
for (var k = 0; k < student.length; k++) {
    document.write(student[k] + "<br/>");
}

var info = [1, "Ahmed", 24, "yemen"];
for (let i = 0; i < info.length; i++) {
    document.write(info[i] + " ");
}
document.write("<br/>");

var names = [];
names[0] = "Ahmed";
names[1] = "Saleh";
names[2] = "Khalid";

for (i = 0; i < names.length; i++) {
    document.write(names[i] + " ");
}
document.write("<br/>");

names.pop();
names.push("Sami", "Hassan");
for (i = 0; i < names.length; i++) {
    document.write(names[i] + " ");
}
document.write("<br/>");

names.shift();
names.unshift("Abdullah");
for (i = 0; i < names.length; i++) {
    document.write(names[i] + " ");
}
document.write("<br/>");

names.reverse();
for (i = 0; i < names.length; i++) {
    document.write(names[i] + " ");
}
document.write("<br/><br/>");

let arr = [[1, 3, 5, 7], [9, 11, 13, 15], [17, 19, 21, 23]];
for (i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
        document.write(arr[i][j] + " ");
    }
    document.write("<br/>");
}



const display = document.getElementById('display');

function alettt(d) {
    alert(d);
}

function aaaa() {
    alert("connectted");
}

function promett() {
    const valueprom = window.prompt();
    if (valueprom != null) {
        display.value += valueprom;
    }
}

function appendValue(value) {
    const operators = ['+', '-', '*', '/'];
    if (operators.includes(value)) {
    }
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculateResult() {
    if (!display.value) return;
    const confrimalert = confirm('هل تريد حساب النتيجة؟');
    if (confrimalert) {
        try {
            const result = eval(display.value);
            alert('النتيجة هي: ' + result);
            display.value = result;
        } catch (error) {
            alert('حدث خطأ! المعادلة غير صحيحة.');
            display.value = 'خطأ';
        }
    }
}

function handleKeyPress(event) {
    const key = event.key;

    if (key === 'Enter') {
        event.preventDefault();
        calculateResult();
        return;
    }

    const allowedControls = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
    if (allowedControls.includes(key)) {
        return;
    }

    const operators = ['+', '-', '*', '/'];
    if (operators.includes(key)) {
        event.preventDefault();
        const isConfirmed = confirm('هل تريد إجراء العملية الحسابية؟');
        if (isConfirmed) {
            display.value += key;
        }
        return;
    }

    const allowedNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.'];
    if (!allowedNumbers.includes(key)) {
        event.preventDefault();
    }
}