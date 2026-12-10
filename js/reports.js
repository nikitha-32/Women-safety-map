const REPORTS_KEY='sheguard_reports';
function getReports(){try{return JSON.parse(localStorage.getItem(REPORTS_KEY)||'[]')}catch{return []}}
function saveReports(reports){localStorage.setItem(REPORTS_KEY,JSON.stringify(reports))}
function categoryLabel(category){return ({positive:'Positive experience',caution:'Caution',concern:'Safety concern'})[category]||'Report'}
function renderReports(){
 const reports=getReports();const body=document.getElementById('reportsTable');
 if(body){body.innerHTML=reports.length?reports.slice().reverse().map(r=>`<tr><td>${escapeHtml(r.place)}</td><td><span class="tag ${r.category}">${categoryLabel(r.category)}</span></td><td>${escapeHtml(r.description)}</td><td>${new Date(r.date).toLocaleDateString()}</td></tr>`).join(''):'<tr><td colspan="4" class="empty-state">No reports submitted yet.</td></tr>'}
 const count=c=>reports.filter(r=>r.category===c).length;
 const total=document.getElementById('totalReports');if(total)total.textContent=reports.length;
 const pos=document.getElementById('positiveReports');if(pos)pos.textContent=count('positive');
 const cau=document.getElementById('cautionReports');if(cau)cau.textContent=count('caution');
 const con=document.getElementById('concernReports');if(con)con.textContent=count('concern');
}
function categoryLabelSafe(c){return categoryLabel(c)}
const reportForm=document.getElementById('reportForm');
if(reportForm)reportForm.addEventListener('submit',e=>{
 e.preventDefault();
 const report={id:Date.now(),category:document.getElementById('category').value,place:document.getElementById('placeName').value.trim(),description:document.getElementById('description').value.trim(),lat:Number(document.getElementById('latitude').value),lng:Number(document.getElementById('longitude').value),date:new Date().toISOString()};
 if(!Number.isFinite(report.lat)||!Number.isFinite(report.lng)||report.lat < -90||report.lat>90||report.lng < -180||report.lng>180){document.getElementById('formMessage').textContent='Enter valid latitude and longitude values.';return}
 const reports=getReports();reports.push(report);saveReports(reports);addMarker(report);renderReports();reportForm.reset();document.getElementById('formMessage').textContent='Your demo report was added to the map and list.';
});
