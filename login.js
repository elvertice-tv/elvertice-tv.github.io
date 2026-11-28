const EDITOR_USER='redaccion';
const EDITOR_PASSWORD='elvertice2026';
if(sessionStorage.getItem('ev_editor_session')==='active')location.replace('admin.html');
document.querySelector('#loginForm').addEventListener('submit',e=>{e.preventDefault();const user=document.querySelector('#loginUser').value.trim();const password=document.querySelector('#loginPassword').value;const error=document.querySelector('#loginError');if(user===EDITOR_USER&&password===EDITOR_PASSWORD){sessionStorage.setItem('ev_editor_session','active');location.href='admin.html'}else{error.textContent='Usuario o contraseña incorrectos.'}});
