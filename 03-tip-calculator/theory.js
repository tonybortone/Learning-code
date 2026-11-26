
let billAmountEl = document.getElementById("billAmount")
let tipPercentageEl = document.getElementById("tipPercentage")
let totalAmount
let percentage
 let finalTextEl = document.getElementById("finalText")

function calculateTip() {
      let billAmount = Number(billAmountEl.value)
      let tipPercentage = Number(tipPercentageEl.value)

      percentage = billAmount * (tipPercentage / 100)
      totalAmount = billAmount + percentage

     
      finalTextEl.textContent = "Total: " + totalAmount
      
}

