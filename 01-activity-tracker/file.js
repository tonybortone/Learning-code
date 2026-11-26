let activityLine = []

function saveActivity(event)
{
      event.preventDefault()
      let activityNameEl = document.getElementById("activityName")      

      if (activityNameEl.value == "") {
            return
      }
      else
      {            
            activityLine.push(activityNameEl.value)      
            console.log(activityLine)
            activityNameEl.value = "" 
      }

      let activityDurationEl = document.getElementById("activityDuration")      

      if (activityDurationEl.value == "") {
            return
      }
      else
      {            
            activityLine.push(activityDurationEl.value)      
            console.log(activityLine)
            activityDurationEl.value = "" 
      }
}

function drawTheList ()
{
     const list = document.getElementById("list-activity")
     const li = document.createElement("li");
     li.textContent = word 
     list.appendChild(li)
      
}