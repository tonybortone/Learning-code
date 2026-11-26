let list = []
const add = document.getElementById("addBtn")
let itemInputEl = document.getElementById("itemInput")
let quantityEl = document.getElementById("quantity")
let listEl = document.getElementById("list")

function render(){
      let listitem = ""
      for (let i = 0; i<list.length; i++){
            listitem += `
                        <li>
                              ${list[i].name}
                              ${list[i].quantity}
                              <button onclick="removeItem(${i})">Remove</button>
                        </li>
                        `
      }
      listEl.innerHTML = listitem
}

function removeItem(i){
      list.splice(i, 1)
      render()
}

add.addEventListener("click", function(){
    let item = {
      name: itemInputEl.value,
      quantity: Number(quantityEl.value)
      }  

      list.push(item)
      itemInputEl.value = ""
      quantityEl.value = ""

      render()

})

