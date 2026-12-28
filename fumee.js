/* La mer de nuages de Frost Trading : elle s'ecarte au passage du curseur */
window.Fumee=(cv,o)=>{o=o||{};let gl=null;try{gl=cv.getContext("webgl",{antialias:false})}catch(e){}if(!gl)return null;
const N=40;
  const FS=`precision highp float;uniform vec2 R;uniform float T;uniform vec4 P[${N}];uniform float A[${N}];varying vec2 v;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
const mat2 M=mat2(1.6,1.2,-1.2,1.6);
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p=M*p;a*=.5;}return s;}
float fbm4(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=M*p;a*=.5;}return s;}
float cloud(vec2 p,float t){vec2 q=vec2(fbm4(p+vec2(0.,t*.025)),fbm4(p+vec2(5.2,1.3)-vec2(t*.02,0.)));return fbm(p+q*1.7+vec2(t*.035,0.));}
void main(){vec2 uv=v;float ra=R.x/R.y;vec2 p=vec2(uv.x*ra,uv.y);float t=T;
 float tr=0.;vec2 q0=uv*vec2(ra,1.);
 for(int i=0;i<${N}-1;i++){float a=max(A[i],A[i+1]);if(a>=1.)continue;vec2 pa=P[i].xy*vec2(ra,1.),pb=P[i+1].xy*vec2(ra,1.),ba=pb-pa;float hh=clamp(dot(q0-pa,ba)/max(dot(ba,ba),1e-6),0.,1.);float dd=length(q0-pa-ba*hh);
  float k=1.-a;k=k*k*(3.-2.*k);float rad=.05*(.55+.45*k);tr=max(tr,smoothstep(rad,rad*.15,dd)*k);}
 float cover=.46+.05*sin(t*.045);
 vec2 pn=p*1.55+vec2(t*.016,0.);
 float d=smoothstep(cover-.10,cover+.30,cloud(pn,t));
 float dl=smoothstep(cover-.10,cover+.30,cloud(pn+vec2(.06,-.07),t));
 float hole=tr*.5;d*=1.-hole;dl*=1.-hole*.6;
 float lit=clamp(1.05-dl*1.1+(d-dl)*1.6,0.,1.);
 vec2 pf=p*.9+vec2(t*.006,.0);float df=smoothstep(.48,.9,fbm(pf*1.4+vec2(9.,3.)+vec2(0.,t*.004)));
 vec3 sky=mix(vec3(.012,.017,.024),vec3(0.),smoothstep(0.,1.,uv.y));
 float sun=exp(-length((uv-vec2(.80,.10))*vec2(ra,1.))*2.6);
 sky+=vec3(.55,.72,.85)*sun*.16;
 vec3 col=sky+vec3(.16,.2,.24)*df*.35*(.6+sun);
 vec3 cc=mix(vec3(.05,.065,.08),vec3(.86,.93,1.),pow(lit,1.4));
 cc+=vec3(.7,.85,1.)*sun*lit*.55;
 col=mix(col,cc,d*.92);
  col*=1.-.42*dot(uv-vec2(.5,.45),uv-vec2(.5,.45))*1.8;
 col=1.-exp(-col*1.65);
 col+=(h(floor(gl_FragCoord.xy)+fract(t*13.)*91.)-.5)*.022;
 gl_FragColor=vec4(col,1.);}`;
  const VS="attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};const pr=gl.createProgram();gl.attachShader(pr,sh(35633,VS));gl.attachShader(pr,sh(35632,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,35714))return null;
gl.useProgram(pr);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);const l=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,5126,false,0,0);
const U=k=>gl.getUniformLocation(pr,k),uR=U("R"),uT=U("T"),uP=U("P"),uA=U("A"),still=matchMedia("(prefers-reduced-motion:reduce)").matches,pts=[],Pa=new Float32Array(N*4),Aa=new Float32Array(N).fill(1),LIFE=1500;
let t0=performance.now(),last=0,scale=Math.min(1.25,devicePixelRatio||1)*.7,tx=null,ty=0,sx=0,sy=0,act=false,slow=0,on=o.on!==false;
addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;if(!act){sx=tx;sy=ty;act=true}},{passive:true});document.addEventListener("pointerleave",()=>{act=false;tx=null});
const frame=now=>{const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;const w=Math.round(W*scale),h=Math.round(H*scale);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 if(act&&tx!=null){const nx=sx+(tx-sx)*.22,ny=sy+(ty-sy)*.22,mv=Math.hypot(nx-sx,ny-sy);sx=nx;sy=ny;if(mv>.0008){pts.push({x:sx,y:sy,t:now});if(pts.length>N)pts.shift()}}
 while(pts.length&&now-pts[0].t>LIFE)pts.shift();for(let i=0;i<N;i++){const p=pts[i];if(p){Pa.set([p.x,p.y,0,0],i*4);Aa[i]=Math.min(1,(now-p.t)/LIFE)}else Aa[i]=1}
 gl.viewport(0,0,w,h);gl.uniform2f(uR,w,h);gl.uniform4fv(uP,Pa);gl.uniform1fv(uA,Aa);gl.uniform1f(uT,(still?0:(now-t0)/1000)+60);gl.drawArrays(4,0,3)};
frame(performance.now());const loop=now=>{requestAnimationFrame(loop);if(!on||document.hidden||(still&&!act)||now-last<30)return;const gap=now-last;last=now;frame(now);if(gap>70&&gap<900){if(++slow>40&&scale>.4){scale*=.85;slow=0}}else slow=Math.max(0,slow-1)};requestAnimationFrame(loop);
return{actif:v=>{if(v&&!on)last=performance.now()-31;on=v},frame}};
