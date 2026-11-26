let celsiusEl = document.getElementById("celsius")
let farenaithEl = document.getElementById("farenaith")
let kelvinEl = document.getElementById("kelvin")

function valueChange() {
      let celsius = Number(celsiusEl.value)
      let kelvin = Number(kelvinEl.value)
      let farenaith = Number(farenaithEl.value)

      kelvin = celsius + 273.15
      farenaith = (celsius * 9 / 5) + 32

      farenaithEl.value = farenaith
      kelvinEl.value = kelvin
}
