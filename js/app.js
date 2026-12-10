document.addEventListener('DOMContentLoaded',()=>{
 const user=currentUser();const name=document.getElementById('userName');if(name&&user)name.textContent=user.name||'Community member';
 const logoutBtn=document.getElementById('logoutBtn');if(logoutBtn)logoutBtn.addEventListener('click',logout);
 initMap();renderReports();
 document.getElementById('searchBtn').addEventListener('click',searchMap);
 document.getElementById('locationSearch').addEventListener('keydown',e=>{if(e.key==='Enter')searchMap()});
 document.getElementById('nearbyBtn').addEventListener('click',()=>{document.getElementById('locationSearch').value='police station';searchMap();document.getElementById('map-section').scrollIntoView({behavior:'smooth'})});
 document.getElementById('clearReportsBtn').addEventListener('click',()=>{
  if(confirm('Delete all reports saved in this browser for this demo?')){localStorage.removeItem(REPORTS_KEY);clearReportMarkers();renderReports()}
 });
});
