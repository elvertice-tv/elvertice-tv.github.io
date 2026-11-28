(function(){
  if(sessionStorage.getItem('ev_intro_seen_v2')==='1') return;
  const lock=document.createElement('section');
  lock.className='intro-lock';
  lock.innerHTML='<video class="intro-video" autoplay muted loop playsinline><source src="assets/entradilla-el-vertice.mp4" type="video/mp4"></video><div class="intro-shade"></div><button class="intro-access-trigger" type="button" id="accessTrigger" aria-label="Abrir acceso">↗</button><form class="intro-access" id="introAccess"><label for="introPassword">Contraseña</label><div><input id="introPassword" type="password" autocomplete="current-password" placeholder="••••••••••••••••"><button type="submit">Entrar ↗</button></div><p id="introError"></p></form>';
  document.body.appendChild(lock);
  document.documentElement.classList.add('intro-active');
  const close=()=>{sessionStorage.setItem('ev_intro_seen_v2','1');lock.classList.add('intro-closing');document.documentElement.classList.remove('intro-active');setTimeout(()=>lock.remove(),500)};
  lock.querySelector('#accessTrigger').addEventListener('click',()=>{lock.classList.add('access-open');lock.querySelector('#introPassword').focus()});
  lock.querySelector('#introAccess').addEventListener('submit',e=>{e.preventDefault();const value=lock.querySelector('#introPassword').value.trim().toLowerCase();const valid=['el vertice 2026','el vértice 2026','elvertice2026'];if(valid.includes(value)){close()}else{lock.querySelector('#introError').textContent='Contraseña incorrecta.'}});
  lock.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();
