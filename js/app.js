(function(){
const D=window.SBS,P=window.SBSPictures,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const TOOL={g:'Google Slides',c:'Canva',p:'PowerPoint'},OS={c:'Chromebook',w:'Windows',m:'Mac'},KEY='slideBySlideStudents',ALL=D.paths.flatMap(p=>p.lessons);
/* ---- saved progress (this browser only) ---- */
let S={tool:'g',os:/CrOS/.test(navigator.userAgent)?'c':/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent)?'m':'w',done:{},at:{},text:{},survey:{}};
try{const r=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k of ['done','at','text','survey'])if(r[k]&&typeof r[k]==='object')S[k]=r[k];if(TOOL[r.tool])S.tool=r.tool;if(OS[r.os])S.os=r.os;S.all=!!r.all;if(D.lessons[r.last])S.last=r.last}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const say=t=>{$('#say').textContent='';setTimeout(()=>$('#say').textContent=t,50)};
/* ---- wording for the chosen computer ---- */
const fill=s=>String(s).replace(/\[\[([\s\S]*?)\|\|([\s\S]*?)(?:\|\|([\s\S]*?))?\]\]/g,(_,w,m,c)=>S.os==='m'?m:S.os==='c'?(c??w):w).replace(/\{C\}/g,S.os==='m'?'Command':'Ctrl');
const fillObj=o=>JSON.parse(JSON.stringify(o),(k,v)=>typeof v==='string'?fill(v):v);
const pathOf=id=>D.paths.find(p=>p.lessons.includes(id));
const link=(h,t,c='')=>`<a class="${c}" href="#/${h}">${t}</a>`;
function chooser(osToo=true){const seg=(k,o,l)=>`<div class="seg" role="group" aria-label="${l}">${Object.entries(o).map(([v,t])=>`<button data-set="${k}:${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
 return `<div class="choose">${seg('tool',TOOL,'Which tool are you using?')}${osToo?seg('os',OS,'Which computer are you using?'):''}</div>`}

/* ---- pages ---- */
function home(){
 const last=S.last&&!S.done[S.last]?S.last:null;
 return `<div class="home"><h1>Build slides worth watching</h1>
 <p class="lead">Pick your tool and your computer. Then pick where you want to start.</p>${chooser()}
 ${last?`<div class="resume"><p>You were working on <b>${D.lessons[last].title}</b>.</p>${link('lesson/'+last,'Keep going','btn small')}</div>`:''}
 <ul class="sorter">${D.paths.map(p=>`<li><a class="${p.color}" href="#/path/${p.id}">${P.slide(p.pic,'').replace('role="img" aria-label="Example slide"','aria-hidden="true"')}<h2>${p.name}</h2><p>${p.blurb}</p><span class="go">${p.lessons.some(l=>S.done[l])?'Continue':'Start here'}</span></a></li>`).join('')}</ul>
 <div class="after"><div><h2><label for="q0">Need one quick answer?</label></h2><form class="find" id="find"><input type="search" id="q0" placeholder="Try: crop a picture"><button class="btn small">Search</button></form></div>
 <div><h2>Finished your work early?</h2><p>Open any lesson, in any order. Each one fits in a class period, and you can stop partway and save your place.</p>${link('ideas','Find a project idea')}</div></div></div>`}

function path(id){const p=D.paths.find(x=>x.id===id);if(!p)return home();const n=p.lessons.filter(l=>S.done[l]).length,all=n===p.lessons.length;
 return `<div class="${p.color}">${link('','All paths','back')}<h1>${p.title}</h1><p class="lead">${p.blurb}</p><p style="margin-top:.8em">${p.lessons.length} lessons. Each one is 35 minutes of work and 5 minutes to save and sign out.</p>
 <blockquote class="verse">${p.verse}</blockquote>
 ${!n&&!sv(id).pre?`<div class="resume"><p><b>Take the two-minute survey first.</b> You will answer it again at the end and see what changed.</p>${link('survey/'+id+'/before','Take the survey','btn small')}</div>`:''}
 <ul class="rows">${p.lessons.map((l,i)=>{const L=D.lessons[l];return `<li class="${S.done[l]?'done':''}"><a href="#/lesson/${l}"><span class="dot">${S.done[l]?'<span aria-hidden="true">✓</span><span class="sr">Done</span>':i+1}</span><span><h2>${L.title}</h2><p>${L.goal}</p></span><span class="t">1 class</span></a></li>`}).join('')}</ul>
 ${all?`<p>You finished every lesson in this path.</p><div class="move">${sv(id).post?link('survey/'+id+'/results','See your survey results','btn'):link('survey/'+id+'/after','Take the closing survey','btn')}${link('certificate/'+id,'Get your certificate','btn alt')}</div>`:`<p>${n} of ${p.lessons.length} lessons done. A certificate opens here when you finish them all.</p>`}</div>`}

const pick=(st,k)=>{const o=st[S.tool+k]||st['b'+k];return o?P.picture(S.tool,fillObj(o)):''};
function stepBody(st){const see=st.see||st['see'+S.tool],tip=st.tip||st['tip'+S.tool];const stuck=[st.stuck,st['stuck'+S.tool],S.os==='m'?st.stuckMac:'',S.os==='c'?st.stuckCb:''].filter(Boolean);
 return `${st.b?fill(st.b):''}${st[S.tool]?fill(st[S.tool]):''}${st.a?fill(st.a):''}${st.widget?`<div class="widget" data-w="${st.widget}"></div>`:''}${st.pic?P.slide(st.pic):''}${pick(st,'p')}${see?`<p class="see">${fill(see)}</p>`:''}${tip?`<div class="tip">${fill(tip)}</div>`:''}${st.src?`<p>Source: <a href="${st.src[1]}" target="_blank" rel="noopener">${st.src[0]}</a>. Checked ${D.checked}.</p>`:''}${stuck.length?`<details><summary>Not working?</summary><div><p>${stuck.map(fill).join('</p><p>')}</p></div></details>`:''}`}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function checkBody(id,L){const p=pathOf(id),i=p.lessons.indexOf(id),nx=p.lessons[i+1];
 return `<p>Look at your own deck. If one of these is not true yet, go back to that step.</p>${L.check.map((c,j)=>`<label class="tick"><input type="checkbox" data-tick="${id}:${j}" ${S.text['t_'+id+j]?'checked':''}><span>${c}</span></label>`).join('')}
 <h3 style="margin-top:1.4em">${fill(L.quiz.q)}</h3><div class="opts">${shuffle([0,1,2]).map(j=>`<button data-quiz="${id}:${j}">${fill(L.quiz.a[j])}</button>`).join('')}</div><p class="fb" role="status"></p>
 <div class="move"><button class="btn" data-finish="${id}">Mark done and save my place</button></div>`}
function lesson(id,n){const L=D.lessons[id];if(!L)return home();const p=pathOf(id),T=L.steps.length;n=n===undefined?Math.min(S.done[id]?0:S.at[id]||0,T):Math.max(0,Math.min(T,(parseInt(n)||1)-1));
 S.at[id]=n;S.last=id;save();
 const tabs=[...L.steps.map(s=>s.t),'Check your work'];
 return `<div class="${p.color}">${link('path/'+p.id,'Back to “'+p.title+'”','back')}<div class="lhead"><div><h1>${L.title}</h1><p>${L.goal}</p></div>${L.same?'':chooser()}</div>${L.pcb&&S.tool==='p'&&S.os==='c'?`<div class="tip">${L.pcb}</div>`:''}
 <div class="lesson"><ol class="film" aria-label="Steps in this lesson">${S.all?'':tabs.map((t,i)=>`<li class="${i<n||S.done[id]?'done':''}"><button data-step="${i+1}" ${i===n?'aria-current="step"':''}><span class="dot">${i+1}</span><span>${t}</span></button></li>`).join('')}</ol>
 <div class="stage">${S.all?L.steps.map((s,i)=>`<section class="step" style="margin:0"><h2>${i+1}. ${s.t}</h2>${stepBody(s)}</section>`).join('')+`<section class="step" style="margin:0"><h2>Check your work</h2>${checkBody(id,L)}</section>`:
  `<p class="count">Step ${n+1} of ${T+1}</p><h2 tabindex="-1">${tabs[n]}</h2>${n<T?stepBody(L.steps[n]):checkBody(id,L)}
  <div class="move">${n?`<button class="btn alt" data-step="${n}">Back</button>`:''}${n<T?`<button class="btn" data-step="${n+2}">${n===T-1?'Check my work':'Next step'}</button>`:''}</div>`}
 <p class="noprint">${link('save','Class ending? Save my place','savelink')} &nbsp; <button class="linkish" data-all>${S.all?'Show one step at a time':'Show all steps on one page'}</button>${S.all?' &nbsp; <button class="linkish" data-print>Print this lesson</button>':''}</p></div></div></div>`}

function help(q=''){return `<h1>Quick help</h1><p class="lead">Find one answer and get back to your deck.</p><div style="margin:24px 0">${chooser()}</div><label for="q" style="font-weight:700">What are you trying to do?</label><input type="search" id="q" value="${esc(q)}" placeholder="Try: link, notes, video, share" style="max-width:560px;display:block;margin:6px 0 20px"><div id="hits"></div>`}
function hits(){const q=$('#q').value.toLowerCase().split(/\s+/).filter(w=>w.length>1&&!['the','my','to','how','do','an','in','on','of'].includes(w));
 const f=D.help.filter(h=>q.every(w=>h.join(' ').toLowerCase().includes(w.replace(/(ing|s)$/,''))));
 $('#hits').innerHTML=f.map(h=>`<details ${q.length&&f.length<4?'open':''}><summary>${h[0]}</summary><div><p>${fill(h[{p:2,g:3,c:4}[S.tool]])}</p></div></details>`).join('')||'<p>No match. Try one word, such as “picture” or “share.”</p>'}

function compare(){return `<div class="magenta"><h1>Which tool should I use?</h1><p class="lead">You can do almost everything on this site in all three. These are the differences that matter.</p>
 <section style="margin-top:28px"><table><tr><th>Job</th><th>Better fit</th><th>Why</th></tr>${D.compare.map(c=>`<tr><td>${c[0]}</td><td><b>${c[1]}</b></td><td>${c[2]}</td></tr>`).join('')}</table></section>
 <section><h2>Features worth knowing</h2><table><tr><th>Feature</th><th>Where you will find it</th></tr>${D.older.map(o=>`<tr><td>${link('lesson/'+o[2],o[0])}</td><td>${o[1]}</td></tr>`).join('')}</table></section></div>`}

const files=[['Game_Pitch_Template.pptx','Game pitch template','Five slides with blanks to fill in and buttons that work.'],['Game_Finished.pptx','Finished game','The fox game with all seven buttons, to compare with yours.'],['Game_First_Three_Slides.pptx','First three game slides','A starting point if you skip the first path.'],['../assets/Fox_Illustration.jpg','Fox picture','For the first lesson.'],['Student_Packet_Google_Slides.pdf','Google Slides packet','Printed steps for the first path and the game lesson.'],['Student_Packet_Canva.pdf','Canva packet','The same packet for Canva.'],['Student_Packet_PowerPoint.pdf','PowerPoint packet','The same packet for PowerPoint.']];
function downloads(){return `<h1>Downloads</h1><p class="lead">The .pptx files open in Google Slides, Canva and PowerPoint. Your lesson tells you when you need one.</p><div style="margin-top:26px">${files.map(f=>`<div class="dl"><div><h2 style="font-size:1.2rem">${f[1]}</h2><p>${f[2]}</p></div><a class="btn small" href="downloads/${f[0]}" download aria-label="Download ${f[1]}">Download</a></div>`).join('')}</div>
 <section><h2>Looking for a project idea?</h2><p>Browse 24 projects for middle and high school.</p>${link('ideas','Browse project ideas','btn alt')}</section>`}

function ideas(){return `${link('downloads','Downloads','back')}<h1>Project ideas</h1><p class="lead">Pick one and build it with what you learned.</p><div class="pickers"><div><label for="sub">Class</label><select id="sub"><option value="">All classes</option>${[...new Set(D.ideas.map(x=>x[0]))].map(x=>`<option>${x}</option>`).join('')}</select></div><div><label for="gr">Grade band</label><select id="gr"><option value="">All grades</option><option value="1">Middle school</option><option value="2">High school</option></select></div></div><div id="ideaList" class="newsgrid"></div>`}
function ideaList(){const s=$('#sub').value,g=$('#gr').value,B=['','Middle school','High school'];$('#ideaList').innerHTML=D.ideas.map((x,i)=>s&&s!==x[0]?'':[1,2].filter(b=>!g||+g===b).map(b=>{const[t,d]=x[b].split('|');return `<article class="news"><p class="meta">${x[0]}, ${B[b].toLowerCase()}</p><h2>${t}</h2><p>${d}</p></article>`}).join('')).join('')}

function certificate(id){const p=D.paths.find(x=>x.id===id);if(!p)return home();if(!p.lessons.every(l=>S.done[l]))return `<h1>Your certificate is not ready yet</h1><p class="lead">Finish the remaining lessons in this path to open it.</p><p style="margin-top:1.4em">${link('path/'+id,'Back to the path','btn')}</p>`;
 const when=S.text['date_'+id]||(S.text['date_'+id]=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}));save();const m=p.lessons.length*40;
 return `<div class="${p.color}"><style>@page{size:11in 8.5in;margin:.4in}</style><div class="noprint">${link('path/'+id,'Back to “'+p.title+'”','back')}<h1>Your certificate</h1><p style="margin-top:1em"><label for="nm"><b>Your name</b></label></p><input type="text" id="nm" value="${esc(S.text.name)}" autocomplete="name" maxlength="45" style="max-width:420px"><div class="move"><button class="btn" data-print>Print or save as PDF</button></div><p>Use your first name and last initial. The study time is 40 minutes for each lesson. The site does not time you.</p></div>
 <div class="certwrap"><div class="cert"><img src="assets/Fox_Illustration.jpg" alt=""><div class="cbody">
 <h2>Certificate of completion</h2><p class="cs">This certifies that</p><div class="nm" id="nmOut">${esc(S.text.name)}</div><p class="cs">completed all ${p.lessons.length} lessons in</p><h3>${p.title}</h3>
 <ul>${p.lessons.map(l=>`<li>${D.lessons[l].title}</li>`).join('')}</ul>
 <p class="cv">“Let no man despise thy youth; but be thou an example of the believers.” <span>1 Timothy 4:12, KJV</span></p>
 <div class="csign"><div><b>${when}</b><span>Date completed</span></div><div><b>About ${m} minutes</b><span>Estimated study time</span></div><div><b>&nbsp;</b><span>Teacher signature</span></div></div>
 <p class="cf">Slide by Slide, ${D.school}. Completion is self-reported.</p></div></div></div></div>`}

/* ---- save my place: a link that carries progress to another computer ---- */
const TK='gcp',OK='cwm';
function code(){let n=1n;const put=(v,b)=>{n=(n<<BigInt(b))|BigInt(v)};ALL.forEach(l=>put(S.done[l]?1:0,1));const i=Math.max(0,ALL.indexOf(S.last));put(i,5);put(Math.min(15,S.at[ALL[i]]||0),4);put(TK.indexOf(S.tool),2);put(OK.indexOf(S.os),2);
 D.paths.forEach(p=>['pre','post'].forEach(w=>{const r=sv(p.id)[w];put(r?1:0,1);for(let k=0;k<5;k++)put(r?r.c[k]-1:0,2);for(let k=0;k<3;k++)put(r?r.k[k]:0,2)}));put(Number(n%61n),6);return n.toString(36)}
function decode(t){if(!/^[0-9a-z]{5,60}$/.test(t))return null;let n=0n;for(const c of t)n=n*36n+BigInt(parseInt(c,36));const chk=Number(n&63n);n>>=6n;if(Number(n%61n)!==chk)return null;
 const total=ALL.length+13+D.paths.length*34;if(n>>BigInt(total)!==1n)return null;let pos=total;const get=b=>{pos-=b;return Number((n>>BigInt(pos))&((1n<<BigInt(b))-1n))};
 const r={done:{},at:{},survey:{}};ALL.forEach(l=>{if(get(1))r.done[l]=1});const i=get(5),a=get(4);r.last=ALL[i]||ALL[0];r.at[r.last]=a;r.tool=TK[get(2)]||'g';r.os=OK[get(2)]||'c';
 D.paths.forEach(p=>['pre','post'].forEach(w=>{const on=get(1),c=[],k=[];for(let j=0;j<5;j++)c.push(get(2)+1);for(let j=0;j<3;j++)k.push(get(2));if(on)(r.survey[p.id]=r.survey[p.id]||{})[w]={c,k}}));return r}
const resumeURL=()=>location.href.split('#')[0]+'#/resume/'+code();
function savePage(id){const L=id&&D.lessons[id],p=L&&pathOf(id),nx=p&&p.lessons[p.lessons.indexOf(id)+1],fin=p&&p.lessons.every(l=>S.done[l]);
 const work={g:'Google Slides saves by itself. Check that the top of your deck says it is saved to Drive.',c:'Canva saves by itself. Look for the cloud with a check mark at the top of your design.',p:'Press '+fill('{C}')+' + S. Check that your deck is in OneDrive and not on the desktop.'}[S.tool];
 const out={c:'Click the clock in the bottom corner, then <b>Sign out</b>.',w:'Close your Chrome windows. Sign out of anything you signed in to by hand.',m:'Close your Chrome windows. Sign out of anything you signed in to by hand.'}[S.os];
 return `<div class="${p?p.color:''}"><h1>${L?'Lesson done. Save and sign out.':'Save your place'}</h1><p class="lead">Five minutes before class ends is a good time to do this.</p>
 <ol class="saver"><li><h2>Save your work</h2><p>${work} If you recorded or downloaded anything, move it to Google Drive.</p></li>
 <li><h2>Keep your place</h2><p><b>Same computer next time?</b> You are done. This site remembers you when you sign in to your own account.</p><p><b>Might get a different computer?</b> Copy your link and paste it at the top of a Google Doc named “Slide by Slide.” Open it next time to pick up where you stopped.</p><button class="btn alt small" data-resume>Copy my link</button></li>
 <li><h2>Sign out</h2><p>${out} The next person should not see your account.</p></li></ol>
 <div class="move">${fin?(sv(p.id).post?link('certificate/'+p.id,'Get your certificate','btn'):link('survey/'+p.id+'/after','I have time. Take the closing survey','btn')):nx?link('lesson/'+nx+'/1','I have time. Start the next lesson','btn'):!L&&S.last?link('lesson/'+S.last+'/'+((S.at[S.last]||0)+1),'Back to my lesson','btn'):''}${p?link('path/'+p.id,'See all lessons'):link('','See all paths')}</div></div>`}
function resumePage(t){const r=decode(t||'');if(!r)return `<h1>This link is not complete</h1><p class="lead" style="margin-bottom:1.4em">Go back to where you saved it and copy the whole link again.</p>${link('','Start from the lessons','btn')}`;
 const n=Object.keys(r.done).length,mine=Object.keys(S.done).length;return `<h1>Pick up where you stopped</h1><p class="lead">${n} of ${ALL.length} lessons done. You were on step ${(r.at[r.last]||0)+1} of “${D.lessons[r.last].title}.”</p>${mine?`<p style="margin-top:1em"><b>This browser already has ${mine} lesson${mine>1?'s':''} saved.</b> Opening your link replaces that. If it belongs to someone else, sign in to your own account first.</p>`:''}<div class="move"><button class="btn" data-load="${esc(t)}">Open my place</button>${link('','No, go to the lessons')}</div>`}

/* ---- before and after surveys ---- */
const sv=id=>(S.survey[id]&&typeof S.survey[id]==='object')?S.survey[id]:{};
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length,right=a=>a.filter(x=>x===0).length;
function survey(id,w){const p=D.paths.find(x=>x.id===id),V=D.survey[id];if(!p||!V)return home();const r=sv(id),post=w==='after',back=link('path/'+id,'Back to “'+p.title+'”','back');
 const stop=(h,t,b)=>`<div class="${p.color}">${back}<h1>${h}</h1><p class="lead" style="margin-bottom:1.4em">${t}</p>${b}</div>`;
 if(w==='results')return r.post?results(p,V,r):stop('No results yet','Finish the lessons and take the closing survey to see what changed.',link('path/'+id,'Back to the lessons','btn'));
 if(post&&!p.lessons.every(l=>S.done[l]))return stop('Finish the lessons first','The closing survey opens when every lesson in this path is done.',link('path/'+id,'Back to the lessons','btn'));
 if(post&&r.post)return results(p,V,r);
 if(!post&&(r.pre||p.lessons.some(l=>S.done[l])))return stop(r.pre?'You already took this survey':'The opening survey is closed',r.pre?'You will see it again after the last lesson.':'It only works before the first lesson. You can still take the closing survey.',link('path/'+id,'Go to the lessons','btn'));
 return `<div class="${p.color}">${back}<h1>${post?'What can you do now?':'Where are you starting?'}</h1><p class="lead">${post?'The same questions as before, plus a few about the lessons. About four minutes.':'Five ratings and three questions. About two minutes. This is not a test or a grade, and low ratings are normal here.'}</p>
 <form class="sv" data-survey="${id}:${post?'post':'pre'}" novalidate><h2>How confident are you?</h2><ol class="scale">${D.survey.scale.map(x=>`<li>${x}</li>`).join('')}</ol>
 ${V.skills.map((k,i)=>`<fieldset class="rate"><legend>${k}</legend><div>${D.survey.scale.map((x,n)=>`<label><input type="radio" name="c${i}" value="${n+1}" aria-label="${n+1}, ${x}"><span aria-hidden="true">${n+1}</span></label>`).join('')}</div></fieldset>`).join('')}
 <h2>What would you do?</h2>${V.know.map((q,i)=>`<fieldset class="know"><legend>${q.q}</legend>${[...shuffle([0,1,2]),3].map(j=>`<label class="tick"><input type="radio" name="k${i}" value="${j}"><span>${j===3?'I am not sure':q.a[j]}</span></label>`).join('')}</fieldset>`).join('')}
 ${post?`<h2>About the lessons</h2><p>These are optional.</p><label for="sHelp">Which lesson helped most?</label><select id="sHelp"><option value="">Choose one</option>${p.lessons.map(l=>`<option>${D.lessons[l].title}</option>`).join('')}</select>
 <label for="sUn">What was confusing?</label><textarea id="sUn" rows="3" maxlength="500"></textarea><label for="sNext">What will you make next with what you learned?</label><textarea id="sNext" rows="3" maxlength="500"></textarea>
 <label for="sFol">What would help you next?</label><select id="sFol"><option value="">Choose one</option>${D.survey.followUp.map(x=>`<option>${x}</option>`).join('')}</select>`:''}
 <p class="fb" role="alert"></p><div class="move"><button class="btn">${post?'See what changed':'Save and start the lessons'}</button>${post?link('certificate/'+id,'Skip to my certificate'):link('path/'+id,'Skip the survey')}</div></form></div>`}
function saveSurvey(f){const[id,w]=f.dataset.survey.split(':'),get=n=>{const x=f.querySelector(`[name=${n}]:checked`);return x?+x.value:null},V=D.survey[id];
 const names=[...V.skills.map((_,i)=>'c'+i),...V.know.map((_,i)=>'k'+i)],miss=names.filter(n=>get(n)===null);
 $$('fieldset',f).forEach(x=>x.classList.remove('miss'));
 if(miss.length){miss.forEach(n=>f.querySelector(`[name=${n}]`).closest('fieldset').classList.add('miss'));$('.fb',f).textContent=miss.length===1?'One question still needs an answer. It is marked in orange.':miss.length+' questions still need an answer. They are marked in orange.';f.querySelector(`[name=${miss[0]}]`).focus();return}
 const r={c:V.skills.map((_,i)=>get('c'+i)),k:V.know.map((_,i)=>get('k'+i))};
 if(w==='post')Object.assign(r,{help:$('#sHelp').value,unclear:$('#sUn').value.trim(),next:$('#sNext').value.trim(),follow:$('#sFol').value});
 S.survey[id]={...sv(id),[w]:r};save();location.hash=w==='post'?'#/survey/'+id+'/results':'#/lesson/'+D.paths.find(p=>p.id===id).lessons[0]+'/1'}
function skillLines(V,r){return V.skills.map((k,i)=>k+': '+(r.pre?r.pre.c[i]+' to ':'')+r.post.c[i])}
function results(p,V,r){const a=r.pre?avg(r.pre.c).toFixed(1):null,b=avg(r.post.c).toFixed(1),L=window.SBS_SURVEY_LINK;
 const dots=(x,c)=>[1,2,3,4].map(n=>`<i class="${n<=x?c:''}"></i>`).join('');
 return `<div class="${p.color}">${link('path/'+p.id,'Back to “'+p.title+'”','back')}<h1>What changed</h1>
 <p class="lead">${a===null?`Your average confidence is ${b} out of 4. You skipped the opening survey, so there is nothing to compare it with.`:+b>+a?`Your average confidence went from ${a} to ${b} out of 4.`:+b===+a?`Your average confidence stayed at ${b} out of 4.`:`Your average confidence went from ${a} to ${b} out of 4. That can happen when a lesson shows you how much there is to a skill.`} ${r.pre?`You answered ${right(r.pre.k)} of 3 questions correctly before and ${right(r.post.k)} of 3 after.`:`You answered ${right(r.post.k)} of 3 questions correctly.`}</p>
 <table class="grow"><tr><th>Skill</th>${r.pre?'<th>Before</th>':''}<th>After</th></tr>${V.skills.map((k,i)=>`<tr><td>${k}</td>${r.pre?`<td><span class="dots" aria-hidden="true">${dots(r.pre.c[i],'b')}</span> ${r.pre.c[i]}</td>`:''}<td><span class="dots" aria-hidden="true">${dots(r.post.c[i],'a')}</span> ${r.post.c[i]}</td></tr>`).join('')}</table>
 <h2>The three questions</h2>${V.know.map((q,i)=>`<div class="ans"><p><b>${q.q}</b></p><p>${r.post.k[i]===0?'You chose the best answer: ':'Best answer: '}<b>${q.a[0]}.</b> ${q.why}</p></div>`).join('')}
 <div class="noprint">${L?`<h2>Share your results</h2><p>This opens a form with your results filled in. Nothing is sent until you click Submit there.</p><label for="nm2"><b>First name and last initial (optional)</b></label><input type="text" id="nm2" maxlength="45" style="max-width:420px;display:block;margin-top:4px">`:''}
 <div class="move">${L?`<button class="btn" data-send="${p.id}">Open the form</button>`:''}${link('certificate/'+p.id,'Get your certificate',L?'btn alt':'btn')}<button class="linkish" data-copyres="${p.id}">Copy my results</button><button class="linkish" data-print>Print</button></div></div></div>`}
function resultFields(id,name){const p=D.paths.find(x=>x.id===id),V=D.survey[id],r=sv(id);return {PATH:p.title,TOOL:TOOL[S.tool],CB:r.pre?avg(r.pre.c).toFixed(1):'',CA:avg(r.post.c).toFixed(1),KB:r.pre?right(r.pre.k):'',KA:right(r.post.k),SKILLS:skillLines(V,r).join('\n'),HELPED:r.post.help,UNCLEAR:r.post.unclear,NEXT:r.post.next,FOLLOW:r.post.follow,NAME:name||''}}
function formURL(id,name){const v=resultFields(id,name);return String(window.SBS_SURVEY_LINK).trim().replace(/ZZ([A-Z]+)ZZ/g,(_,k)=>encodeURIComponent(v[k]??''))}

/* ---- practice widgets ---- */
const W={
 makeover(el){const on=S._mk=S._mk||{};const draw=()=>{const c=on.cut;el.innerHTML=`<div class="mk ${on.big?'big':''} ${on.con?'con':''} ${on.cut?'cut':''}"><b>${c?'You have 60 seconds to reach the gate. Watch the lights.':'Level Three Information'}</b>${c?'':'<span>In this level of the game the player is going to have to get from the starting point all the way to the gate, and there is a time limit of 60 seconds. There are also guards with flashlights, and if the light touches the player then the level starts over, so be careful.</span>'}</div><div class="btns">${[['cut','Cut the words'],['big','Enlarge the text'],['con','Fix the contrast']].map(([k,t])=>`<button class="btn small ${on[k]?'':'alt'}" aria-pressed="${!!on[k]}" data-k="${k}">${t}</button>`).join('')}</div><p class="fb" role="status" style="margin:14px 0 0">${on.cut&&on.big&&on.con?'All three fixed. The main idea is now the slide, and the rest belongs in your notes.':on.cut?'Now you see what matters first.':on.big?'Bigger helps, but there are still too many words.':on.con?'Now you can read it. Can you find the main idea?':''}</p>`;$$('[data-k]',el).forEach(b=>b.onclick=()=>{const k=b.dataset.k;on[k]=!on[k];draw();$(`[data-k=${k}]`,el).focus()})};draw()},
 contrast(el){el.innerHTML=`<div class="colors"><div><label for="fg">Text</label><input type="color" id="fg" value="#7a8fa6"></div><div><label for="bg">Background</label><input type="color" id="bg" value="#ffffff"></div></div><p class="sample">Press the lever to open the gate.</p><p class="fb" role="status"></p>`;
  const lum=h=>h.slice(1).match(/../g).reduce((r,x,i)=>{x=parseInt(x,16)/255;return r+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)},0),go=()=>{const f=$('#fg',el).value,b=$('#bg',el).value,a=lum(f),c=lum(b),r=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);Object.assign($('.sample',el).style,{color:f,background:b});$('.fb',el).textContent=(Math.floor(r*10)/10).toFixed(1)+' to 1. '+(r>=4.5?'This passes.':r>=3?'This passes only for very large text. Darken one color or lighten the other.':'Too faint. Darken one color or lighten the other.')};$$('input',el).forEach(i=>i.oninput=go);go()},
 fox(el){let n=1;const H={1:[['Start',2,27,285,110,40]],2:[['Next',3,46,290,110,40]],3:[['Go to the bridge',4,46,290,170,40]],4:[['Wait for fog',5,43,215,240,62],['Run across',3,317,215,240,62]],5:[['Read the clue again',3,46,290,180,40],['Play again',1,242,290,115,40]]},A=['','Title: Can you deliver the last letter?','The goal: Cross the forest and deliver the letter before midnight.','The challenge: Owls hunt by sight. Fog rolls in after dark. How could you use that?','An owl guards the bridge. What do you do?','You slipped past the owl. The fog hid you. Design level two. What blocks the player?'];
  const draw=f=>{el.innerHTML=`<div class="play">${P.slide(n<4?'fox'+n+'b':'fox'+n,A[n])}${H[n].map(h=>`<button class="hot" aria-label="${h[0]}" data-to="${h[1]}" style="left:${h[2]/6.4}%;top:${h[3]/3.6}%;width:${h[4]/6.4}%;height:${h[5]/3.6}%"></button>`).join('')}</div><p class="fb" role="status" style="margin:12px 0 0">Slide ${n} of 5</p>`;$$('.hot',el).forEach(b=>b.onclick=()=>{n=+b.dataset.to;draw(1)});if(f)$('.hot',el).focus()};draw()},
 morph(el){el.innerHTML='<div class="morph" role="img" aria-label="A circle labeled You that travels from the start of a map to the gate"><b>Gate</b><i>You</i></div><div class="btns"><button class="btn small">Go to the next slide</button></div>';const m=$('.morph',el),b=$('button',el);b.onclick=()=>{m.classList.toggle('on');b.textContent=m.classList.contains('on')?'Go back a slide':'Go to the next slide'}},
 judge(el){const Q=[['A photo I took of my own robot.',1,'You made it, so you may use it. Ask before you show other people’s faces.'],['A picture from a Google search. I do not know who made it.',0,'Somebody owns it. Open its page and find the rules, or pick another picture.'],['Fifteen seconds of a song from the radio. It is under 30 seconds, so it is free.',0,'There is no 30-second rule. That is a common myth. Use music from your slide tool’s library or make your own.'],['A Creative Commons photo with the maker’s name under it.',1,'That is what the license asks for: use it and give credit. Read the license, since some have extra rules.'],['A character from a game I love, as the hero of my own game.',0,'The company owns that character. Invent your own hero. It will also make your pitch stronger.']];
  el.innerHTML=Q.map((q,i)=>`<div style="border-bottom:1px solid var(--line);padding:10px 0"><p style="margin:0 0 8px"><b>“${q[0]}”</b></p><div class="btns" style="margin:0"><button class="btn alt small" data-j="${i}:1">Yes, use it</button><button class="btn alt small" data-j="${i}:0">No, not yet</button></div><p class="fb" role="status" style="margin:8px 0 0"></p></div>`).join('');
  $$('[data-j]',el).forEach(b=>b.onclick=()=>{const[i,v]=b.dataset.j.split(':').map(Number),box=b.closest('div').parentNode;$$('button',box).forEach(x=>{x.classList.toggle('alt',x!==b);x.setAttribute('aria-pressed',x===b)});$('.fb',box).textContent=(v===Q[i][1]?'Right. ':'Look again. ')+Q[i][2]})},
 faith(el){const F=[['fc','Creation: What good thing did God design here?','God made people able to be trusted with important things.'],['ff','Fall: How do we see it broken or misused?','We take shortcuts, make excuses or quit when nobody is watching.'],['fr','Redemption: How does Christ speak to that?','Jesus finished the work he was given, even when it cost him. He forgives us and helps us start again.'],['fs','Restoration: What can I do about it now?','Finish one small job well this week, even if nobody checks (Luke 16:10).']];
  el.innerHTML=F.map(f=>`<label for="${f[0]}">${f[1]}</label><textarea id="${f[0]}" rows="2">${esc(S.text[f[0]])}</textarea>`).join('')+'<div class="btns"><button class="btn small" data-c>Copy my notes</button><button class="btn alt small" data-e>Show the fox example</button></div><div class="ex" role="status"></div>';
  $$('textarea',el).forEach(t=>t.oninput=()=>{S.text[t.id]=t.value;save()});$('[data-c]',el).onclick=e=>copy(F.map(f=>f[1]+'\n'+(S.text[f[0]]||'')).join('\n\n'),e.target);
  $('[data-e]',el).onclick=()=>{$('.ex',el).innerHTML=`<div class="tip">${F.map(f=>`<p><b>${f[1].split(':')[0]}:</b> ${f[2]}</p>`).join('')}</div>`}}
};
async function copy(t,b){const o=b.textContent;let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(x){ok=false}a.remove()}b.textContent=ok?'Copied':'Select the text and copy it';say(b.textContent);setTimeout(()=>b.textContent=o,2000)}

/* ---- routing ---- */
const NAV=[['','Lessons'],['help','Quick help'],['compare','Compare tools'],['downloads','Downloads']];
function show(focus){let[r,a,b]=location.hash.replace(/^#\/?/,'').split('/').map(x=>{try{return decodeURIComponent(x)}catch(e){return ''}});
 const M=$('#main'),pages={path:()=>path(a),lesson:()=>lesson(a,b),help:()=>help(a),compare,save:()=>savePage(a),resume:()=>resumePage(a),downloads,ideas,certificate:()=>certificate(a),survey:()=>survey(a,b)};
 M.innerHTML=(pages[r]||home)();
 const cur=['help','compare'].includes(r)?r:['downloads','ideas'].includes(r)?'downloads':'';
 $('#nav').innerHTML=NAV.map(n=>`<a href="#/${n[0]}" ${n[0]===cur?'aria-current="page"':''}>${n[1]}</a>`).join('');
 $$('[data-w]',M).forEach(e=>W[e.dataset.w](e));
 $$('.copy',M).forEach(e=>{const x=document.createElement('button');x.className='btn alt small';x.textContent='Copy';x.onclick=()=>copy(e.textContent,x);e.after(x);x.style.marginBottom='1em'});
 if($('#q')){hits();$('#q').oninput=hits}
 if($('#ideaList')){ideaList();$$('.pickers select').forEach(s=>s.onchange=ideaList)}
 if($('#find'))$('#find').onsubmit=e=>{e.preventDefault();location.hash='#/help/'+encodeURIComponent($('#q0').value)};
 if($('#nm'))$('#nm').oninput=e=>{S.text.name=e.target.value;$('#nmOut').textContent=e.target.value;save()};
 const h=$('h1',M);document.title=(r?h.textContent+' | ':'')+'Slide by Slide';
 if(focus){if(r==='lesson'&&b&&!S.all){const t=$('.stage h2');t.focus({preventScroll:true});if(t.getBoundingClientRect().top<0||t.getBoundingClientRect().top>innerHeight*.6)$('.stage').scrollIntoView()}else{scrollTo(0,0);M.focus({preventScroll:true})}}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.set){const[k,v]=d.set.split(':');S[k]=v;save();const y=scrollY;const q=$('#q')&&$('#q').value;show();if(q){$('#q').value=q;hits()}scrollTo(0,y);const n=$(`[data-set="${d.set}"]`);if(n)n.focus({preventScroll:true});say('Showing '+TOOL[S.tool]+' on '+OS[S.os])}
 if(d.step){const id=location.hash.split('/')[2],t='#/lesson/'+id+'/'+d.step;if(location.hash===t)return;const inStage=b.closest('.move');location.hash=t;if(inStage)setTimeout(()=>{if($('.lesson').getBoundingClientRect().top<0)$('.lesson').scrollIntoView()},30)}
 if('all' in d){S.all=!S.all;save();show(1)}
 if('print' in d)print();
 if(d.quiz){const[id,j]=d.quiz.split(':'),q=D.lessons[id].quiz,ok=j==='0',box=b.parentNode;$$('button',box).forEach(x=>x.className='');b.className=ok?'right':'wrong';box.nextElementSibling.textContent=ok?'Correct. '+fill(q.why):(j==='1'?fill(q.m)+' ':'Not that one. ')+'Try again.'}
 if(d.finish){const id=d.finish,p=pathOf(id),nx=p.lessons[p.lessons.indexOf(id)+1];S.done[id]=1;S.at[id]=0;if(nx)S.last=nx;save();S.justDone=id;location.hash='#/save/'+id}
 if('resume' in d)copy(resumeURL(),b);
 if(d.load){const r=decode(d.load);if(r){Object.assign(S,{done:r.done,at:r.at,survey:r.survey,tool:r.tool,os:S.os,last:r.last});save();location.hash='#/lesson/'+r.last+'/'+((r.at[r.last]||0)+1)}}
 if(d.send){const u=formURL(d.send,$('#nm2').value.trim());if(/^https:\/\/docs\.google\.com\/forms\//.test(u))window.open(u,'_blank','noopener');else{b.textContent='The survey link needs fixing. Copy your results instead.'}}
 if(d.copyres){const v=resultFields(d.copyres);copy(`Slide by Slide: ${v.PATH} (${v.TOOL})\nAverage confidence, 1 to 4: ${v.CB?v.CB+' before, ':''}${v.CA} after\nQuestions right, out of 3: ${v.CB?v.KB+' before, ':''}${v.KA} after\n\n${v.SKILLS}\n\nHelped most: ${v.HELPED||'(blank)'}\nConfusing: ${v.UNCLEAR||'(blank)'}\nNext: ${v.NEXT||'(blank)'}\nWould help: ${v.FOLLOW||'(blank)'}`,b)}
 if('reset' in d&&confirm('Clear your progress, notes and name from this browser?')){try{localStorage.removeItem(KEY)}catch(x){}S.done={};S.at={};S.text={};S.survey={};S.last=null;S.all=false;save();location.hash='#/';show(1)}
});
document.addEventListener('submit',e=>{if(e.target.dataset.survey){e.preventDefault();saveSurvey(e.target)}});
document.addEventListener('change',e=>{const t=e.target.dataset.tick;if(t){const[i,j]=t.split(':');S.text['t_'+i+j]=e.target.checked?1:0;save()}});
$('#skip').onclick=e=>{e.preventDefault();$('#main').focus()};
$('#foot').innerHTML=`<span>${D.school}</span><span>Your progress stays in this browser. ${window.SBS_SURVEY_LINK?'Nothing is sent unless you choose to submit your survey.':'Nothing you type is sent anywhere.'}</span><button class="linkish" data-reset style="padding:0">Clear my progress</button>`;
addEventListener('hashchange',()=>show(1));show();
})();
