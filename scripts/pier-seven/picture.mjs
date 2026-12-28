// Original vector artwork for Pier Seven. One continuous source with seven cuts.
// Stream straight to ffmpeg so that a replay doesn't need a stack of PNGs.
import { createRequire } from 'node:module';
import { once } from 'node:events';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Show the actual voice envelopes for cues 5 and 6, on their six-second clock.
const envelopes = ['en','es','zh'].map(lang => {
  const path=fileURLToPath(new URL('./'+lang+'.flac',import.meta.url));
  const buf=execFileSync('ffmpeg',['-v','error','-ss','20','-t','10','-i',path,'-f','s16le','-']);
  return [0,1].map(cue=>Array.from({length:124},(_,i)=>{
    const start=Math.floor((6*i/124-.5)*24000);
    if(start<0 || start>=120000) return 1;
    let energy=0;
    for(let n=start;n<Math.min(start+1161,120000);n++) energy+=buf.readInt16LE((cue*120000+n)*2)**2;
    return 1+Math.min(36,Math.sqrt(energy/1161)/195);
  }));
});
const { createCanvas } = createRequire(new URL('./runtime/package.json', import.meta.url))('@napi-rs/canvas');
const canvas = createCanvas(1280, 720);
const c = canvas.getContext('2d');
const ink = '#0A2132', paper = '#FFF4D7', mint = '#74E1CF', amber = '#FFBD46', coral = '#FF765C';
const sin = Math.sin, cos = Math.cos, tau = Math.PI * 2;
const rect = (x,y,w,h,color) => { c.fillStyle=color; c.fillRect(x,y,w,h); };
function dot(x,y,r,color) {
  c.fillStyle=color; c.beginPath(); c.arc(x,y,r,0,tau); c.fill();
}
function poly(points,color) {
  c.beginPath();
  for (let i=0; i<points.length; i+=2) c.lineTo(points[i],points[i+1]);
  c.closePath(); c.fillStyle=color; c.fill();
}
function line(x,y,u,v,width,color) {
  c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); c.strokeStyle=color; c.lineWidth=width; c.stroke();
}
function drawAt(x,y,scale,fn,angle=0) {
  c.save(); c.translate(x,y); c.scale(scale,scale); c.rotate(angle); fn(); c.restore();
}
function label(text,x,y,px,color=paper,weight=700,align='left',max=1200) {
  c.textAlign=align; c.fillStyle=color;
  c.font=weight+' '+px+'px "Arial", "Liberation Sans", "DejaVu Sans", sans-serif';
  c.fillText(text,x,y,max);
}
function tag(text,x,y,color=amber) {
  label(text,x,y,22,color,700,'left',520);
}
function gradient(y,y2,first,second) {
  const g=c.createLinearGradient(0,y,0,y2);
  g.addColorStop(0,first); g.addColorStop(1,second); return g;
}
function gull(x,y,a,s) {
  c.beginPath(); c.moveTo(x-19*s,y+7*a*s);
  c.quadraticCurveTo(x-7*s,y-7*s,x,y+5*s);
  c.quadraticCurveTo(x+7*s,y-6*s,x+19*s,y+7*a*s);
  c.strokeStyle=paper; c.lineWidth=2.6*s; c.stroke();
}
function lighthouse(t) {
  // A rotating beacon sweeps the clouds.
  const dx = 970*cos(t*1.35);
  const beam = c.createLinearGradient(0,0,dx,0);
  beam.addColorStop(0,'#FFF7BBc9'); beam.addColorStop(1,'#FFF7BB00');
  poly([0,0,dx,-147+50*sin(t),dx,54+50*sin(t)],beam);
  poly([-39,12,-62,254,63,254,39,12],paper);
  poly([15,12,39,12,63,254,23,254],'#BDC0AB');
  for (const y of [61,160]) {
    const w=39+y*.09;
    poly([-w,y,w,y,w+5,y+47,-w-5,y+47],'#D95039');
    rect(-11,y+9,16,27,ink);
  }
  rect(-56,8,112,14,ink); rect(-32,-26,64,36,ink); rect(-25,-22,50,30,'#FFCB52');
  dot(0,-6,11,paper); rect(-41,-29,82,7,ink);
  poly([-40,-29,0,-55,40,-29],ink); line(0,-49,0,-76,4,ink); dot(0,-76,5,ink);
  line(-51,-9,51,-9,3,ink);
  for(let x=-50;x<=50;x+=20) line(x,9,x,-9,3,ink);
  rect(56,211,100,48,'#E8C693'); poly([42,211,74,185,134,185,169,211],ink);
  rect(100,215,16,25,amber); rect(121,215,16,25,amber);
}
function sea(t) {
  rect(0,0,1280,466,gradient(0,468,'#163F55','#F59662'));
  dot(827,300,126,'#FFD383');
  for(let i=0;i<7;i++){
    const x=(i*313+12*t)%1600-300, y=116+(i*113)%239;
    poly([x,y,x+50,y-6,x+93,y-6,x+132,y-17,x+172,y-17,x+230,y], '#FFE7C040');
  }
  for(let i=0;i<5;i++) gull(466+55*i+8*t,143+41*sin(i*3.5+t*.7),sin(3*t+i*2),.64+i*.12);
  poly([0,390,140,289,231,315,340,266,571,391,670,405,893,347,1003,414,1280,366,1280,494,0,492],'#4F5664');
  poly([0,373,191,341,310,394,515,419,697,447,1202,405,1280,406,1280,510,0,502],'#264558');
  rect(0,448,1280,272,gradient(448,720,'#19747B','#0D3148'));
  for(let i=0;i<63;i++) {
    const y=452+((i*29)%234), x=827+cos(i*2+t)*(.62*(y-430)+18);
    rect(x-26,y,28+32*sin(i+4),2.6,'#FFDC8782');
  }
  for(let i=0;i<110;i++) {
    const x=((i*193+18*t)%1480)-150, y=461+((i*97)%235);
    rect(x,y+2*sin(t+i),12+24*(1+sin(i)),2,i%4?'#97EEE13B':'#07283660');
  }
  drawAt(1088,191,1,()=>lighthouse(t));
  poly([883,467,923,424,980,414,1015,388,1091,411,1179,397,1280,385,1280,519,952,487],ink);
  // Small cutter, rocking against the fixed horizon.
  drawAt(650+9*t,502+4*sin(2*t),.84,()=>{
    poly([-75,0,88,0,51,33,-49,33],ink);
    rect(-41,-40,65,40,paper); rect(-30,-32,20,16,ink); rect(-2,-32,17,16,ink);
    rect(-46,-45,76,8,coral); line(2,-45,2,-106,4,ink); poly([2,-106,2,-84,48,-96],coral);
    line(2,-95,-61,-3,1.5,ink); rect(-71,4,141,5,amber);
  },.045*sin(2*t));
}
function letter(open=false) {
  if(open) poly([-95,-55,0,-126,95,-55],'#F5C085');
  rect(-95,-55,190,113,'#F5C98C');
  poly([-95,58,0,-4,95,58],paper);
  if(!open) {
    poly([-95,-55,95,-55,0,14],'#FFEDBA');
    dot(0,9,21,'#AC332A'); dot(0,6,18,'#DC5036'); dot(0,6,12,'#B73527');
    label('7',0,13,19,paper,700,'center');
  } else rect(-84,-84,168,42,paper);
}
function courier(t,wrong) {
  const suit=wrong?'#F15A45':amber;
  const shadow=wrong?'#A13735':'#D17922';
  // Rain cape, hood, scarf, glove and letter.
  dot(-4,-98,79,suit);
  poly([-76,-123,-100,8,84,36,65,-137],suit);
  dot(15,-89,58,ink);
  poly([-54,-112,-20,-142,85,-120,94,-105],shadow);
  rect(38,-95,6,13,paper);
  poly([-46,-35,56,-30,126,157,-159,157,-120,36],suit);
  poly([-95,-45,66,-41,74,-12,-60,8],mint);
  poly([-48,-31,-149,2,-180,32+5*sin(4*t),-108,21,-32,-16],'#38AFA9');
  poly([-132,157,-91,45,-52,157],shadow);
  line(26,6,39,147,6,shadow);
  for(let j=0;j<3;j++) dot(6+j*4,25+38*j,5,ink);
  drawAt(125,67+5*sin(2*t),.92,()=>letter(wrong),-.17+.025*cos(t));
  dot(52,112+5*sin(2*t),26,ink);
  poly([-108,107,35,89,44,147,-65,154],shadow);
}
function panel(t) {
  rect(0,0,1280,720,ink);
  c.save(); c.beginPath(); c.rect(650,108,570,432); c.clip();
  drawAt(192,88,.83,()=>sea(t));
  c.restore();
}
function headings(step,top,bottom) {
  const names=['Dramake','CutBridge','RevCut','HotClip','ScreenForge'];
  tag('0'+step+'   /   '+names[step-1].toUpperCase(),66,180);
  label(top,62,271,72,paper,760,'left',555);
  label(bottom,62,350,72,paper,760,'left',555);
}
function status(text,ok=true) {
  const hue=ok?mint:coral;
  dot(82,465,16,hue);
  if(ok) {line(74,464,80,470,4,ink);line(80,470,90,458,4,ink);}
  else {line(76,459,88,471,4,ink);line(76,471,88,459,4,ink);}
  label(text,114,476,31,hue,650,'left',498);
}
function opening(t) {
  sea(t);
  const shade=c.createLinearGradient(0,0,865,0);
  shade.addColorStop(0,'#062033EC'); shade.addColorStop(1,'#06203300'); rect(0,0,865,720,shade);
  drawAt(71,202,1,()=>{
    label('PIER',-6,77,131,paper,800); label('SEVEN',-6,193,131,paper,800);
    rect(0,230,72,5,amber); label('A film in five steps',0,294,37,paper,600);
  });
  drawAt(925,466,1.16,()=>courier(t,false));
}
function continuity(t) {
  panel(t);
  const wrong=t>=6 && t<10;
  drawAt(904,365,1.1,()=>courier(t,wrong));
  headings(1,wrong?'Wrong coat.':'Yellow coat.',wrong?'Broken seal.':'Sealed letter.');
  status(wrong?'2 continuity errors':t<6?'Episode 1   /   Departure':'Episode 2   /   Corrected',!wrong);
}
function timeline(t) {
  rect(0,0,1280,720,ink);
  tag('02   /   CUTBRIDGE',66,163);
  label(t<18?'Seven shots. Ten lines.':'One line crosses the cut.',64,242,65,paper);
  const x=66,w=1148;
  const split=x+w*.75;
  for(let i=0;i<2;i++) {
    const a=i?split+3:x, b=i?x+w:split-3;
    c.save(); c.beginPath(); c.rect(a,294,b-a,135); c.clip();
    drawAt(a-4,205,.73,()=>sea(t));
    if (!i) drawAt(a+700,359,.75,()=>letter(),-.14);
    if(i) drawAt(a+195,394,.63,()=>courier(t,false));
    c.restore();
  }
  // The screen shows seconds 12–24. Draw the cue to scale on that same clock.
  const pos=second=>x+w*(second-12)/12;
  const from=pos(18.5), to=pos(23.5), play=pos(t);
  rect(x,442,w,66,'#183F51'); rect(from,442,to-from,66,mint);
  label('DIALOGUE     /     pier.04',x+24,485,26,paper,700);
  label('18.5 s   –   23.5 s',(from+to)/2,486,29,ink,700,'center');
  line(split,285,split,443,4,amber);
  label('21 s',split,271,23,amber,700,'center');
  line(play,295,play,428,4,paper);
  poly([play-11,281,play+11,281,play,295],paper);
  poly([play-11,521,play+11,521,play,508],paper);
}
function mix(t) {
  rect(0,0,1280,720,ink);
  headings(3,t<30?'Three voices.':'Check the',t<30?'One tide.':'sixth line.');
  status(t>=30 && t<33?'Spanish take pending':'Surf during speech   −12 dB',!(t>=30 && t<33));
  for(let j=0;j<4;j++){
    const y=175+104*j, active=j===1 && t>=30 && t<33;
    label(['EN','ES','ZH','FX'][j],644,y+10,23,active?coral:paper);
    const play=((t-24)%6)/6;
    for(let i=0;i<124;i++) {
      const h=j===3 ? (i<10||i>113?26:6.53)*(1+.22*sin(i*1.8)) : envelopes[j][t<30?0:1][i];
      rect(710+i*4,y-h,2.7,h*2,active?coral:j===3?amber:i<124*play?mint:'#367781');
    }
    line(710+play*496,y-42,710+play*496,y+42,2,paper);
  }
}
function review(t) {
  panel(t); const old=t<42;
  headings(4,'Pier '+(old?'Four?':'Seven.'),'Same cut.');
  status(old?'Check the caption':'Old approval rejected',old);
  drawAt(920,347,1,()=>{
    rect(-208,-118,416,231,ink); rect(-200,-110,400,215,paper); rect(-191,-101,382,197,'#145265');
    label('PIER',0,-44,41,paper,750,'center'); label('07',0,72,133,amber,750,'center');
  });
}
function redact(t) {
  rect(0,0,1280,720,ink); c.save(); c.translate(32,18); c.scale(.95,.95);
  panel(t); headings(5,'Mask first.','Then zoom.');
  status(t<54?'Source coordinates':'Keep the source private');
  drawAt(926,346,1.75,()=>letter(),-.12+.02*sin(2*t)); c.restore();
}
function frame(t) {
  if(t<3) opening(t);
  else if(t<12) continuity(t);
  else if(t<24) timeline(t);
  else if(t<36) mix(t);
  else if(t<48) review(t);
  else redact(t);
  {
    const g=gradient(523,650,'#0A213200',ink); rect(0,523,1280,127,g); rect(0,650,1280,70,ink);
  }
  rect(0,0,1280,96,ink);
  // A bright synthetic test token. It must never survive the final source mask.
  label('PIN',1014,67,20,paper,600,'right');
  rect(1030,38,148,36,'#FF00FF'); label('T E S T   7',1104,64,23,ink,700,'center');
  line(82,92,1198,92,1,'#517080');
  for(let k=0;k<5;k++){
    const fraction=Math.min(1,Math.max(0,t/12-k));
    rect(82+k*226,561,212,4,'#335564');
    if(fraction) rect(82+k*226,561,212*fraction,4,amber);
  }
}
if (process.argv[2]) {
  frame(Number(process.argv[2]));
  process.stdout.write(canvas.toBuffer('image/png'));
} else {
  for(let i=0;i<60*24;i++) {
    frame(i/24);
    if(!process.stdout.write(canvas.data())) await once(process.stdout,'drain');
  }
}
