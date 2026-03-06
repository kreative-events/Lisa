
async function loadEvents(){

let res = await fetch("data/events.json")
let events = await res.json()

let grid = document.getElementById("calendarGrid")

events.forEach(e=>{

let free = e.max - e.booked

let div = document.createElement("div")
div.className="eventCard"

div.innerHTML = `
<h3>${e.workshop}</h3>
<p><b>Datum:</b> ${e.date}</p>
<p><b>Ort:</b> ${e.location}</p>
<p><b>Teilnehmer:</b> ${e.booked} / ${e.max}</p>
<p><b>Freie Plätze:</b> ${free}</p>
<p><b>Essen:</b> ${e.food.join(", ")}</p>
`

grid.appendChild(div)

})

}

async function loadLocations(){

let res = await fetch("data/locations.json")
let locations = await res.json()

let select = document.getElementById("locationSelect")
let list = document.getElementById("locationList")

locations.forEach(l=>{

let opt = document.createElement("option")
opt.textContent = l.name
select.appendChild(opt)

let li = document.createElement("li")
li.textContent = l.name + " – " + l.address
list.appendChild(li)

})

}

loadEvents()
loadLocations()
