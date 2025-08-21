// eval - string tipini number tipine cevirir

const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
// let clear = document.getElementById("clear")

let text = "";
// = düyməsi click edildikdən sonra yeni rəqəm yazmağa başlasaq 
// köhnə nəticə silinsin sonra yeni hesablama başlasın:
let result = false;

function updateDisplay() {
    // inputun ici text hissesi bos stringe ve ya sifira beraber olsun
    display.textContent = text || "0";
}

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;
        // yalnız rəqəmlər və nöqtə  daxil edildikdə işləsin:
        if (!isNaN(value) || value === ".") {
            if (result) {
                text = "";
                result = false;
            }
            // expressions, regex:
            // 2noqteni yanasi qoymamaq ucun
            if (value === "." && /\d*\.\d*$/.test(text)) return;
            text += value
            updateDisplay()
        }


        // Duymeler

        // "C" duymesi
        if (btn.id === "clear") {
            // div icindeki metn =text
            text = ""
            updateDisplay()
        }


    // +-*/
        if (btn.classList.contains("operator")) {
            if (result) {
                result = false
            }
            // +-*/ ile bashlamamaq ucun mes: +8     5++3
            if (/[+-x÷]/.test(text)) {
                text = text.slice(0, -1);
            }
            text += value
            updateDisplay()
        }


        // =
        if (btn.classList.contains("equal")) {
            try {
                const evalText = text.replace(/x/g, "*").replace(/÷/g, "/");
                //    let conclusion = (function(){return 7*8-2})()
                let conclusion = Function("return " + evalText)();

                // netice=eded bolunsun 1 qalig sifir deyilse
                if (conclusion % 1 !== 0) {
                    // tam hissesi olan ededi yuvarlaqlasdirmaq ucun
                    conclusion = conclusion.toFixed(2)
                }
                text += "=" + conclusion
                updateDisplay();
                // neticeni ekranda gostersin
                result = true
            } catch (error) {
                text = "Sehvdir";
                updateDisplay();
                result = true;
            }
        }
    })
})
updateDisplay()





// +/-
// if (btn.id === "plusMinus") {
//     let match = text.match(/(-?\d+\.?\d*)$/)
//     if (match) {
//         let number = parseFloat(match[0]);
//         let toggled = -number
//         text = text.slice(0, match.index) + toggled
//         updateDisplay()
//     }
// }


// %
// if (btn.id === "percentage") {
//     let match = text.match(/(-?\d+\.?\d*)$/)
//     if (match) {
//         let number = parseFloat(match[0]);
//         let precent = number / 100;
//         text = text.slice(0, match.index) + precent;
//         updateDisplay();
//     }
// }


// ishlemedi
// function checkInput() {
//     const display = document.getElementById("display")
//     if (!display.textContent.trim()) alert("bosdur")
//     let itemTest = ["+", "-", "*", "/"]
//     let mainValue = display.textContent.split("")
//     let chechResult = mainValue.every((item) => item >= 0)
//     if (!chechResult) {
//         display.textContent = ""
//         return alert("reqem dax et")
//     }
// }