let x = document.getElementById('MenuList');
let Menubutton = document.querySelector('.menuButton');

function openMenu(){
   if(x.style.display === 'block'){
   x.style.display = 'none';
   }
   else{
    x.style.display = 'block';
   }
}

window.addEventListener('resize',function(){
   if (window.innerWidth>900){
      x.style.display="";
   }
});
document.addEventListener('click', function(event){
   if(window.innerWidth>900)return;
    const isClickInsideMenu = x.contains(event.target);
    const isClickOnButton = Menubutton.contains(event.target);

    if(!isClickInsideMenu && !isClickOnButton){
        x.style.display = 'none';
    }
});