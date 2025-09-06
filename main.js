let mod = "x";
let title = document.querySelector(".title");
let read = [];
function end(num1, num2, num3) {
  title.innerHTML = `${read[num1]}  WIN `;
  document.getElementById("item" + num1).style.background = "#000";
  document.getElementById("item" + num2).style.background = "#000";
  document.getElementById("item" + num3).style.background = "#000";
  setInterval(function () {
    title.innerHTML += '.';
  }, 1000);
  setTimeout(() => {
    location.reload();
  }, 4000);
}
function oncl(id) {

  let e = document.getElementById(id);
  if (mod === "x" && e.innerHTML === "") {
    e.innerHTML = "x";
    title.innerHTML = "O";
    mod = "o";
  } else if (mod === "o" && e.innerHTML === "") {
    e.innerHTML = "o";
    title.innerHTML = "x";
    mod = "x";
  }
  chik();
}

function chik() {
  for (let i = 1; i < 10; i++) {
    read[i] = document.getElementById("item" + i).innerHTML;
  }
  if (read[1] === read[2] && read[2] === read[3] && read[2] != "") {
    end(1, 2, 3);
  } else if (read[4] === read[5] && read[5] === read[6] && read[5] != "") {
    end(4, 5, 6);
  } else if (read[7] === read[8] && read[8] === read[9] && read[8] != "") {
    end(7, 8, 9);
  } else if (read[1] === read[4] && read[4] === read[7] && read[4] != "") {
    end(1, 4, 7);
  } else if (read[2] === read[5] && read[5] === read[8] && read[5] != "") {
    end(2, 5, 8);
  } else if (read[3] === read[6] && read[6] === read[9] && read[6] != "") {
    end(3, 6, 9);
  } else if (read[1] === read[5] && read[5] === read[9] && read[5] != "") {
    end(1, 5, 9);
  } else if (read[3] === read[5] && read[5] === read[7] && read[5] != "") {
    end(3, 5, 7);
  }
}