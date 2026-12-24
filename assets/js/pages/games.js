(function(){
  const root=document.getElementById('sonic-herbarium');
  if(!root)return;
  const buttons=[...root.querySelectorAll('.sonic-leaf')];
  const sequenceBox=root.querySelector('#sonic-sequence');
  const countBox=root.querySelector('#sonic-count');
  const playButton=root.querySelector('#sonic-play');
  const clearButton=root.querySelector('#sonic-clear');
  const labels=['root','sprout','bloom','tendril','canopy','seed'];
  const semitones=[0,2,4,7,9,12];
  let sequence=[];
  let audioContext=null;
  function getContext(){
    const Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx)return Promise.reject(new Error('web audio is not supported in this browser'));
    if(!audioContext)audioContext=new Ctx();
    return audioContext.state==='suspended'?audioContext.resume().then(()=>audioContext):Promise.resolve(audioContext);
  }
  function tone(ctx,semitone){
    const now=ctx.currentTime;
    const osc=ctx.createOscillator();
    const gain=ctx.createGain();
    const filter=ctx.createBiquadFilter();
    const frequency=196*Math.pow(2,semitone/12);
    osc.type='sine';osc.frequency.setValueAtTime(frequency,now);
    filter.type='lowpass';filter.frequency.setValueAtTime(1800,now);
    gain.gain.setValueAtTime(0.0001,now);
    gain.gain.exponentialRampToValueAtTime(0.18,now+0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001,now+0.75);
    osc.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
    osc.start(now);osc.stop(now+0.8);
  }
  function playNote(semitone){
    return getContext().then(ctx=>tone(ctx,semitone)).catch(error=>{
      sequenceBox.textContent=error.message||'could not start audio; try another browser.';
    });
  }
  function update(){
    sequenceBox.textContent=sequence.length?sequence.map(i=>labels[semitones.indexOf(i)]).join('  ·  '):'your melody will appear here…';
    countBox.textContent=sequence.length+' note'+(sequence.length===1?'':'s')+' collected';
  }
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const semitone=Number(button.dataset.note);
    sequence.push(semitone);button.classList.add('played');playNote(semitone);update();
  }));
  playButton.addEventListener('click',()=>{
    if(!sequence.length){sequenceBox.textContent='plant a few notes first.';return;}
    getContext().then(ctx=>{
      sequence.forEach((note,i)=>setTimeout(()=>tone(ctx,note),i*420));
    }).catch(error=>{sequenceBox.textContent=error.message||'could not start audio; try another browser.';});
  });
  clearButton.addEventListener('click',()=>{
    sequence=[];buttons.forEach(button=>button.classList.remove('played'));update();
  });
})();
