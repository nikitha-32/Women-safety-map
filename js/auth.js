// Demo-only authentication. Local Storage is not secure for real credentials.
const USERS_KEY = 'sheguard_users';
const SESSION_KEY = 'sheguard_session';
function getUsers(){ try{return JSON.parse(localStorage.getItem(USERS_KEY)||'[]')}catch{return []} }
function setMessage(text){const el=document.getElementById('authMessage');if(el)el.textContent=text}
const registerForm=document.getElementById('registerForm');
if(registerForm) registerForm.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('registerName').value.trim();
  const email=document.getElementById('registerEmail').value.trim().toLowerCase();
  const password=document.getElementById('registerPassword').value;
  const users=getUsers();
  if(users.some(u=>u.email===email)){setMessage('An account with this email already exists.');return}
  users.push({name,email,password});
  localStorage.setItem(USERS_KEY,JSON.stringify(users));
  localStorage.setItem(SESSION_KEY,JSON.stringify({name,email}));
  location.href='index.html';
});
const loginForm=document.getElementById('loginForm');
if(loginForm) loginForm.addEventListener('submit',e=>{
  e.preventDefault();
  const email=document.getElementById('loginEmail').value.trim().toLowerCase();
  const password=document.getElementById('loginPassword').value;
  const user=getUsers().find(u=>u.email===email&&u.password===password);
  if(!user){setMessage('Email or password is incorrect.');return}
  localStorage.setItem(SESSION_KEY,JSON.stringify({name:user.name,email:user.email}));
  location.href='index.html';
});
function currentUser(){try{return JSON.parse(localStorage.getItem(SESSION_KEY)||'null')}catch{return null}}
function logout(){localStorage.removeItem(SESSION_KEY);location.href='login.html'}
if(location.pathname.endsWith('index.html')||location.pathname==='/' ){
  if(!currentUser()) location.href='login.html';
}
