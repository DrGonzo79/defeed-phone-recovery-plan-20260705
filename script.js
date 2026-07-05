const urge = document.getElementById('urge');
const urgeValue = document.getElementById('urgeValue');
urge?.addEventListener('input', () => urgeValue.textContent = urge.value);
document.getElementById('relapseBtn')?.addEventListener('click', (event) => {
  event.currentTarget.textContent = 'Relapse logged — facilitator notified';
  event.currentTarget.style.background = '#5cffb1';
});
const canvas = document.getElementById('chart');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const data = [82,76,78,71,84,69,88,80];
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = 'rgba(255,255,255,.16)';
  ctx.lineWidth = 1;
  for(let y=30;y<210;y+=45){ctx.beginPath();ctx.moveTo(30,y);ctx.lineTo(620,y);ctx.stroke();}
  ctx.beginPath();
  data.forEach((v,i)=>{const x=45+i*82;const y=200-(v*1.8); if(i===0)ctx.moveTo(x,y); else ctx.lineTo(x,y);});
  ctx.strokeStyle = '#5cffb1';ctx.lineWidth=5;ctx.stroke();
  data.forEach((v,i)=>{const x=45+i*82;const y=200-(v*1.8);ctx.fillStyle='#73d7ff';ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();ctx.fillStyle='rgba(238,252,246,.85)';ctx.font='13px system-ui';ctx.fillText(v+'%',x-14,y-14);});
  ctx.fillStyle='rgba(166,187,179,.9)';ctx.font='14px system-ui';ctx.fillText('Daily check-in adherence across cohort weeks',32,216);
}
