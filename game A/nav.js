let nav = document.getElementById('setting');
let sett = document.getElementById('sett');
let oiption = document.getElementById('chose');
let storeSK = document.getElementById('storeSK');
let hie = false;

sett.onclick = function () {
    if (hie === false) {
        nav.style.transition = '1.2s';
        nav.style.height = '50%';
        hie = true;
        setTimeout(() => {
            oiption.classList.remove('hide');
        }, 900);
    } else {
        nav.style.height = '70px';
        hie = false;
        oiption.classList.add('hide');
        storeSK.classList.add('hide');
    }
};

/////////////////////////////////////// 

let store = document.getElementById('store');
let son = document.getElementById('son');

store.onclick = function(){
    nav.style.height = '100%';
    oiption.classList.add('hide');
    storeSK.classList.remove('hide');
}