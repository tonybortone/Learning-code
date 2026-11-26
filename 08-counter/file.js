
let txtEl = document.getElementById("Txt")
let count = 0

function remove(){
      count -= 1
      txtEl.textContent = count
}

function reset(){
      count = 0
      txtEl.textContent = count
}

function add(){
      count += 1
      txtEl.textContent = count
}