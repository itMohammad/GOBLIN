let menu=document.querySelector('#box-menue')
let navlist=document.querySelector('.navlist')
menu.onclick=()=>{
    menu.classList.toggle('box-x')
    navlist.classList.toggle('open')

}