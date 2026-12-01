/* ===== FONCTION : FAIRE PLEUVOIR DES CHAUVES-SOURIS ===== */
/* n = nombre de chauves-souris (30 par défaut) */
function rain(n){
  for(var i=0;i<(n||30);i++){
    var b=document.createElement('div');            // on crée un élément vide
    b.className='bat';b.textContent='🦇';           // on lui donne la classe .bat et l'emoji
    b.style.left=Math.random()*100+'vw';            // position horizontale au hasard
    b.style.fontSize=(16+Math.random()*26)+'px';    // taille au hasard
    b.style.animationDuration=(2.5+Math.random()*3)+'s'; // vitesse de chute au hasard
    b.style.animationDelay=(Math.random()*1.2)+'s'; // départ décalé pour un effet naturel
    document.body.appendChild(b);                   // on l'ajoute à la page
    setTimeout(function(x){x.remove()},8000,b);     // on la supprime après 8 s (nettoyage)
  }
}

/* ===== BAT-SIGNAL ===== */
var sky=document.getElementById('sky'),sig=document.getElementById('sig');
sig.onclick=function(){
  var on=sky.classList.toggle('on');                // ajoute/enlève la classe "on" (allumé/éteint)
  sig.textContent=on?'Éteindre le Bat-Signal':'Activer le Bat-Signal'; // change le texte du bouton
  if(on)rain(12);                                   // petite pluie quand on l'allume
};

/* ===== BOUGIES ===== */
var cs=document.querySelectorAll('.candle'),msg=document.getElementById('msg');
cs.forEach(function(c){c.onclick=function(){        // pour chaque bougie, au clic :
  c.classList.add('out');                           // elle s'éteint (CSS gère la fumée)
  var left=document.querySelectorAll('.candle:not(.out)').length; // combien restent allumées ?
  if(left===0){                                     // plus aucune : victoire !
    msg.textContent='Mission accomplie. Joyeux anniversaire, Starboy ! Fais un vœu, Gotham veille sur toi.';
    rain(40);
  } else msg.textContent='Encore '+left+' bougie'+(left>1?'s':'')+'…'; // sinon on compte
}});

/* ===== CARTES ===== */
/* Au clic, on ajoute/enlève "flip" : le CSS fait pivoter la carte */
document.querySelectorAll('.card').forEach(function(c){c.onclick=function(){c.classList.toggle('flip')}});

/* ===== BOUTON PLUIE ===== */
document.getElementById('rain').onclick=function(){rain(35)};