let lm = document.getElementById('lumora');
let interface = document.getElementById('interface');
let lumora = document.getElementById('lumora');
let h4 = document.getElementById('h4');
let setting = document.getElementById('setting');
////////////////

lm.style.transition = '5s';
lm.style.scale = '1.2';
setTimeout(()=>{
    lumora.classList.add('hide');
    h4.style.transition = '2s';
    h4.style.scale = '0';
    interface.style.background = '#5E429C';
    setTimeout(()=>{
        setting.classList.remove('hide');
    },1600)
},4500);