const icons={"download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>","menu":"<path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/>","arrow-right":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","arrow-left":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","cpu":"<path d=\"M12 20v2\"/><path d=\"M12 2v2\"/><path d=\"M17 20v2\"/><path d=\"M17 2v2\"/><path d=\"M2 12h2\"/><path d=\"M2 17h2\"/><path d=\"M2 7h2\"/><path d=\"M20 12h2\"/><path d=\"M20 17h2\"/><path d=\"M20 7h2\"/><path d=\"M7 20v2\"/><path d=\"M7 2v2\"/><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\"/>","memory-stick":"<path d=\"M12 12v-2\"/><path d=\"M12 18v-2\"/><path d=\"M16 12v-2\"/><path d=\"M16 18v-2\"/><path d=\"M2 11h1.5\"/><path d=\"M20 18v-2\"/><path d=\"M20.5 11H22\"/><path d=\"M4 18v-2\"/><path d=\"M8 12v-2\"/><path d=\"M8 18v-2\"/><rect x=\"2\" y=\"6\" width=\"20\" height=\"10\" rx=\"2\"/>","hard-drive":"<path d=\"M10 16h.01\"/><path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><path d=\"M21.946 12.013H2.054\"/><path d=\"M6 16h.01\"/>","wifi":"<path d=\"M12 20h.01\"/><path d=\"M2 8.82a15 15 0 0 1 20 0\"/><path d=\"M5 12.859a10 10 0 0 1 14 0\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/>","monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>","arrow-down-right":"<path d=\"m7 7 10 10\"/><path d=\"M17 7v10H7\"/>","power":"<path d=\"M12 2v10\"/><path d=\"M18.4 6.6a9 9 0 1 1-12.77.04\"/>","fan":"<path d=\"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618z\"/><path d=\"M12 12v.01\"/>","monitor-down":"<path d=\"M12 13V7\"/><path d=\"m15 10-3 3-3-3\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><path d=\"M12 17v4\"/><path d=\"M8 21h8\"/>","arrow-up-right":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","bluetooth":"<path d=\"m7 7 10 10-5 5V2l5 5L7 17\"/>","activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"}
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
all('i').forEach(el=>{el.outerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[el.textContent]+'</svg>'})
$('#menu').onclick=()=>$('nav').classList.toggle('open')
all('a').forEach(a=>a.onclick=()=>$('nav').classList.remove('open'))
all('.resources a:not([download])').forEach(a=>{a.target='_blank';a.rel='noopener'})
function active(){let nav=all('nav a'),a=nav.filter(a=>$(a.hash).getBoundingClientRect().top<170).pop();nav.forEach(b=>b.classList.toggle('on',a===b))}
addEventListener('scroll',active);active()
const photos=['hero.png',...['3512','3513','3506','3507','5291'].map(n=>'studio-'+n+'.webp')],labels=['Minh họa iGam3 M1 vỏ nhôm CNC','Màn hình trên vỏ nguyên bản','Cổng LAN và nguồn DC','Quạt và cụm tản nhiệt','Khe DDR4 và SSD M.2','Vỏ in 3D với màn hình lật']
let n=0
function show(d){n=(n+d+6)%6;$('#photo img').src=photos[n];$('#photo img').alt=labels[n];$('#number').textContent='0'+(n+1);$('#track b').style.transform='translateX('+100*n+'%)'}
$('#prev').onclick=()=>show(-1);$('#next').onclick=()=>show(1)
let start;$('#photo').ontouchstart=e=>start=e.touches[0].clientX;$('#photo').ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50){e.preventDefault();show(dx<0?1:-1)}}
function zoomPic(src,label){$('dialog img').src=src;$('dialog img').alt=label;$('dialog p').textContent=label;$('dialog').showModal()}
$('#photo').onclick=()=>zoomPic(photos[n],labels[n])
$('dialog').onclick=e=>{if(e.target===$('dialog'))$('dialog').close()}
const rail=$('.slides'),dots=all('.dots button')
let page=0
function mark(k){page=k;dots.forEach((b,j)=>b.setAttribute('aria-current',j===k))}
function jump(k){mark((k+4)%4);rail.scrollTo({left:page*rail.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
dots.forEach((b,i)=>b.onclick=()=>jump(i))
$('.controls>button:first-child').onclick=()=>jump(page-1)
$('.controls>button:last-child').onclick=()=>jump(page+1)
rail.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();jump(page+(e.key==='ArrowRight'?1:-1))}}
let done
rail.onscroll=()=>{clearTimeout(done);done=setTimeout(()=>mark(Math.max(0,Math.min(3,Math.round(rail.scrollLeft/rail.clientWidth)))),100)}
mark(0)
