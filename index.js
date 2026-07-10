
let homeCount = document.getElementById("home-count")

let guestCount = document.getElementById("guest-count")

// home
let hCount = 0

function add1home() {
  hCount += 1
  homeCount.textContent = hCount
}

function add2home() {
  hCount += 2
  homeCount.textContent = hCount
}

function add3home() {
  hCount += 3
  homeCount.textContent = hCount
}

// guest
let gCount = 0

function add1Guest() {
  gCount += 1
  guestCount.textContent = gCount
}

function add2Guest() {
  gCount += 2
  guestCount.textContent = gCount
}

function add3Guest() {
  gCount += 3
  guestCount.textContent = gCount
}