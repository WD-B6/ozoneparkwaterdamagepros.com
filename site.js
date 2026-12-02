(function(){var mb=document.querySelector('.menubtn'),mm=document.getElementById('mobmenu');
if(mb&&mm){mb.addEventListener('click',function(){var o=mm.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');mb.textContent=o?'Close':'Menu';});}
document.querySelectorAll('.navlinks button.dd').forEach(function(b){b.addEventListener('click',function(e){var li=b.parentNode,o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');e.stopPropagation();});});
document.addEventListener('click',function(){document.querySelectorAll('.navlinks li.open').forEach(function(l){l.classList.remove('open');});});})();
