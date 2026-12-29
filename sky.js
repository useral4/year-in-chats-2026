const sky=document.querySelector('canvas'),ctx=sky.getContext('2d');
const W=1440,H=900;sky.width=W;sky.height=H;
const back=sky.cloneNode(),second=back.getContext('2d');
sky.after(back);back.className='violet';
function paint(){let t=0.8,c=ctx;c.globalCompositeOperation='lighter';
for(let side of [-1,1]){
c=side===1?second:ctx;c.save();if(side==1){c.translate(W,0);c.scale(-1,1)}
let g=c.createLinearGradient(0,0,W*.78,0);g.addColorStop(0,side==1?'#704aff':'#0055ff');g.addColorStop(.24,side==1?'#406aff':'#008aff');g.addColorStop(.6,'#253fff66');g.addColorStop(1,'#18045300');c.strokeStyle=g;
for(let i=0;i<145;i++){
let a=i/144;c.beginPath();c.globalAlpha=.034+.06*Math.pow(Math.sin(a*9+t),6);c.lineWidth=.55+1.4*a;
for(let j=0;j<=110;j++){let x=j/140,y=.66+.16*Math.sin(x*6-1.6+side*.6+t*.47)+.08*Math.sin(10*x+side+t*.72)+(.32*(a-.5))*Math.cos(6*x+t*.54+side)+.042*Math.sin(14*x+a*5+t+side);c.lineTo(x*W,y*H)}
c.stroke()}c.restore();c.globalCompositeOperation="source-over"}
c.globalAlpha=1;c.globalCompositeOperation='source-over'}
paint();
function orb(){
let b=document.createElement('canvas');b.width=b.height=480;let c=b.getContext('2d'),p=c.createImageData(480,480);
for(let i=0;i<480**2;i++){let x=i%480/239.5-1,y=Math.floor(i/480)/239.5-1,r=x*x+y*y;if(r>1)continue;
let z=Math.sqrt(1-r),q=x*.6+y*.8+.23*Math.sin(x*4-z*3)+.09*Math.sin(7*y+z*4),k=Math.exp(-((q+.39)**2)*7),v=Math.exp(-((q-.08)**2)*15),rim=r**9,n=(Math.random()-.5)*12;
p.data.set([10+192*k+34*v+110*rim+n,42+189*k+95*v+100*rim+n,147+108*k+118*v+90*rim+n,255],i*4)}c.putImageData(p,0,0);return b}
const sphere=orb();sphere.className='ball';sphere.setAttribute('aria-hidden','true');
