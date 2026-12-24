(()=>{
const notes={
rhythm:{label:'field note / 01',title:'a pattern worth keeping',copy:'participants described stimming as calming or pleasurable, particularly in stressful or overstimulating situations. repetition was not a glitch to fix; it could be a source of comfort.',heights:[20,55,20,55,20,55,20]},
environment:{label:'field note / 02',title:'the world is already making music',copy:'examples of compelling everyday sounds included construction, traffic signals, birds, buggy wheels and water taps. the environment offered a rich, often overlooked library of textures.',heights:[42,72,30,90,45,65,25]},
music:{label:'field note / 03',title:'listening as a place to land',copy:'participants described music and listening as emotionally supportive. reported active listening ranged from three to eight hours; the median reported duration was three and a half hours.',heights:[65,38,85,45,70,30,55]},
friction:{label:'field note / 04',title:'the tool can get in the way',copy:'motor coordination, information overload, cost and limited creative control were among the barriers participants described when using music-making tools.',heights:[25,80,40,62,28,88,35]}
};
const bars=[...document.querySelectorAll('#note-bars rect')];
document.querySelectorAll('[data-note]').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('[data-note]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));
 const n=notes[b.dataset.note];document.getElementById('note-label').textContent=n.label;document.getElementById('note-title').textContent=n.title;document.getElementById('note-copy').textContent=n.copy;
 bars.forEach((r,i)=>{r.setAttribute('y',105-n.heights[i]);r.setAttribute('height',n.heights[i]);r.setAttribute('fill',b.dataset.note==='friction'?'#ff4fa3':'#2948e8')});
}));
const range=document.getElementById('texture'),wave=document.getElementById('live-wave'),value=document.getElementById('texture-value'),readout=document.getElementById('texture-readout');
function draw(){const v=Number(range.value),amp=5+v*.48,freq=1+Math.round(v/12),parts=[];for(let x=10;x<=430;x+=5){const y=95+Math.sin((x-10)/420*Math.PI*2*freq)*amp*(.65+.35*Math.sin((x-10)/420*Math.PI*4));parts.push((x===10?'M':'L')+x.toFixed(1)+' '+y.toFixed(1))}wave.setAttribute('d',parts.join(' '));value.textContent=v+'%';readout.textContent=v<25?'a soft, rounded waveform. a sound can keep its rhythm while its texture changes.':v<65?'more movement appears in the signal; the source begins to feel more textured.':'a busy, bright waveform. complexity has increased, but complexity is not automatically better.'}
range.addEventListener('input',draw);draw();
const access={
control:'participants wanted more control over the result, including volume adjustment and the ability to work with synthesiser sounds.',
clarity:'some found code-heavy notebooks and information-dense interfaces difficult to navigate. a simpler interface could reduce friction without removing creative depth.',
access:'suggestions included a mobile application, more accessible interaction, and less dependence on navigating code or hosted notebooks.',
agency:'participants expressed both excitement about creative ai and concern about harm, exploitation and complexity. trust and user agency belong in the design, not in a footnote.'
};
document.querySelectorAll('[data-access]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-access]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.getElementById('access-readout').textContent=access[b.dataset.access]}));
})();
