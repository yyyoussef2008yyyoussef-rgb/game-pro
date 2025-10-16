//// robot /////
let room = document.getElementById('room');
let paper = document.getElementById('paper');
let scissors = document.getElementById('scissors');
let arrChose = [room, paper, scissors];
/////// store ///// 
let A1 = document.getElementById('A1');
let A2 = document.getElementById('A2');
let A3 = document.getElementById('A3');


A1.onclick = function () {
    if (cant >= 40) {
        paper1.src = 'img/paperSK1.png';
        A1.style.boxShadow = '7px 7px 7px 7px green';
        alert('👍🏻');

        localStorage.setItem('SK', '1');
    } else if (cant < 40) {
        alert('👎🏻');
    }
};

A2.onclick = function () {
    if (cant >= 40) {
        room1.src = 'img/roomSK1.png';
    }
}
A3.onclick = function () {
    if (cant >= 40) {
        scissors1.src = 'img/scissorsSK1.png';
    }
}

////// user /////
let room1 = document.getElementById('room1');
let paper1 = document.getElementById('paper1');
let scissors1 = document.getElementById('scissors1');
let cn = document.getElementById('cantent');
let h1 = document.getElementById('h1');
let span = document.getElementById('span');
//////////// button user /////
let btnChose = document.getElementById('btnChose');
let btnRoom = document.getElementById('btn-room');
let btnPaper = document.getElementById('btn-paper');
let btnScissors = document.getElementById('btn-scissors');
////////// loclal Storage /////
let cant = 0;
if (localStorage.data != null) {
    cant = JSON.parse(localStorage.getItem('data')) || 0;
} else {
    cant = 0;
}

/// 
let result = '';
let resulRobot = '';

///
let spn = document.getElementById('spn');
function chose() {
    let arrResult = arrChose[Math.floor(Math.random() * arrChose.length)];

    if (arrResult == room) {
        room.classList.remove('hide');
        paper.classList.add('hide');
        scissors.classList.add('hide');
        resulRobot = 'rm'
    } else if (arrResult == paper) {
        paper.classList.remove('hide');
        room.classList.add('hide');
        scissors.classList.add('hide');
        resulRobot = 'pr'
    } else if (arrResult == scissors) {
        scissors.classList.remove('hide');
        room.classList.add('hide');
        paper.classList.add('hide');
        resulRobot = 'sc'
    }
}

setTimeout(() => {
    btnChose.classList.remove('hide');
    cn.classList.remove('hide');
}, 6800)

btnPaper.onclick = function () {
    paper1.classList.remove('hide');
    room1.classList.add('hide');
    scissors1.classList.add('hide');
    result = 'pr';
    chose()
    d()
}
btnRoom.onclick = function () {
    room1.classList.remove('hide');
    paper1.classList.add('hide');
    scissors1.classList.add('hide');
    result = 'rm';
    chose()
    d()
}
btnScissors.onclick = function () {
    scissors1.classList.remove('hide');
    paper1.classList.add('hide');
    room1.classList.add('hide');
    result = 'sc'
    chose()
    d()
}

function d() {
    if (resulRobot === result) {
        console.log('&pn-8e%');
        h1.innerText = 'draw';
        h1.classList.remove('hide');
        return;
    } else if (
        (resulRobot === 'rm' && result === 'sc') ||
        (resulRobot === 'sc' && result === 'pr') ||
        (resulRobot === 'pr' && result === 'rm')
    ) {
        console.log("الروبوت فاز");
        cant--;
        span.innerText = cant;
        h1.classList.remove('hide');
        h1.innerText = 'You lost'
    } else {
        console.log("المستخدم فاز");
        cant++;
        span.innerText = cant;
        h1.classList.remove('hide');
        h1.innerText = 'You win'
    }
    localStorage.setItem('data', JSON.stringify(cant));
};
////////
spn.innerText = cant;
////////// store /////// 


