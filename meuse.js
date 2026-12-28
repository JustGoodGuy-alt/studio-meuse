/* Les lignes du logo, posees sur une vraie eau */
(cv=>{const secours=()=>{const i=cv.previousElementSibling;i.src=innerWidth/innerHeight<.95?"img/eau-tel.webp":"img/eau.webp"};const g=cv.getContext("webgl",{antialias:false});if(!g)return secours();const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,35713))console.warn(g.getShaderInfoLog(x));return x};const P=g.createProgram();
g.attachShader(P,sh(35633,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
g.attachShader(P,sh(35632,`precision highp float;uniform sampler2D i;uniform vec2 r,m;uniform float t,o,ph;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 f=fract(p),q=floor(p);f=f*f*(3.-2.*f);return mix(mix(h(q),h(q+vec2(1,0)),f.x),mix(h(q+vec2(0,1)),h(q+1.),f.x),f.y);}
const float HZ=.563;
float seg(vec2 p,vec2 a,vec2 b,float w){vec2 q=p-a,d=b-a;float k=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*k)-w;}
/* M de 0 a 1 en hauteur, centre en x */
float M(vec2 p){p.x*=1.;float l=max(abs(abs(p.x)-.40)-.115,abs(p.y-.5)-.5);float c=.40-(1.-p.y)*.62;float d=max(abs(abs(p.x)-c)-.125,-min(p.y-.30,1.-p.y));return min(l,d);}
/* couleur (rgb) et opacite (a) des lames en p */
vec4 L(vec2 p,float px,float g0){const float K=23.;p.x*=1.14;float w=.018*sin(p.x*2.1+t*.55)+.007*sin(p.x*5.3-t*.8+p.y*3.);
 float b=exp(-6.*dot(p-m,p-m));w+=b*.035;float y=(p.y-w)*K,id=floor(y),fy=y-id-.5;if(id<0.||id>22.)return vec4(0.);
 float yc=(id+.5)/K,d=M(vec2(p.x,yc));float f=smoothstep(.10,-.05,d);float gr=o*1.35-abs(p.x)*.25-(1.-yc)*.18;f*=smoothstep(0.,.5,gr);
 float th=mix(.030,.365,f*f*(3.-2.*f)),e=px*K;float a=smoothstep(th+e,th-e,abs(fy));
 vec3 c=mix(mix(vec3(1.,.33,.30),vec3(1.,.74,.50),smoothstep(0.,.5,yc)),vec3(1.,.86,.66),smoothstep(.45,1.,yc));float s=clamp(fy/max(th,.05),-1.,1.);
 float sm=n(vec2(p.x*2.6-t*.22+id*1.7,id*.63+t*.10));c*=mix(1.,.80+.26*smoothstep(-1.,1.,s),f);c=mix(c,vec3(1.,.97,.90),f*smoothstep(.52,1.,sm)*.62*smoothstep(-.9,.8,s));c*=.90+.18*sm;
 float far=smoothstep(g0,.55,abs(p.x));return vec4(c,a*mix(far*.85,1.,f)*smoothstep(0.,.25,gr+.2));}
void main(){vec2 u=gl_FragCoord.xy/r;u.y=1.-u.y;float va=r.x/r.y,ia=1920./992.;
 vec2 q=u;if(va>ia){q.y=(u.y-HZ)*ia/va+HZ;}else{q.x=(u.x-.5)*va/ia+mix(.5,.72,ph);q.x=clamp(q.x,0.,1.);}
 float hz=HZ,dp=max(q.y-hz,0.);vec2 s=q;
 if(dp>0.){float z=1./(dp+.02);vec2 w=vec2((q.x-.5)*z*2.2,z*.9);float a=n(w*vec2(1.,3.2)+vec2(t*.10,t*.42))+.5*n(w*vec2(2.1,7.)-vec2(t*.13,-t*.7));s.x+=(a-.75)*.007*smoothstep(.10,.32,dp);s.y+=(a-.75)*.013*smoothstep(.10,.34,dp);s.y=max(s.y,hz+.001);}
 vec3 c=texture2D(i,s).rgb;c=mix(c,c*c*1.05,.35);
 /* cadre du M : hauteur en part d'ecran */
 float H=mix(.60,.36,ph),base=mix(.80,.90,ph);vec2 ce=vec2(mix(.735,.5,ph),base);float as=va;
 vec2 p=vec2((u.x-ce.x)*as/H,(ce.y-u.y)/H);float px=1.2/(H*r.y);
 float fd=mix(2.2,1.6,ph);vec4 l=vec4(0.);{vec2 k=(p-vec2(0.,.52))/vec2(.80,.74);float gl=exp(-dot(k,k)*1.25)*o;c=mix(c,c*vec3(.50,.40,.56),gl*.62);}
 if(p.y>=0.){l=L(p,px,fd);}
 else{float dpt=-p.y;float z=1./(dpt+.12);float a=n(vec2(p.x*3.*1.6,z*5.+t*.7))+.5*n(vec2(p.x*9.,z*11.-t*1.1));vec2 v=vec2(p.x+(a-.75)*(.05+.16*dpt),dpt*1.12+(a-.75)*.10*dpt);
  l=L(v,px*3.,fd);l.a*=.62*exp(-dpt*2.3)*(.55+.6*smoothstep(.35,1.05,a));l.rgb*=vec3(.95,.72,.78);}
 c=mix(c,l.rgb,clamp(l.a,0.,1.));
 float sh=ph>.5?smoothstep(.62,.0,u.y)*.55:smoothstep(.62,.0,u.x)*.62;c=mix(c,vec3(.075,.035,.15),sh);c=mix(c,vec3(.09,.05,.22),smoothstep(.93,1.02,u.y)*.75);
 c+=(h(gl_FragCoord.xy+t)-.5)*.018;gl_FragColor=vec4(c,1.);}`));
g.bindAttribLocation(P,0,"a");g.linkProgram(P);if(!g.getProgramParameter(P,35714))return secours();g.useProgram(P);g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
const U=n=>g.getUniformLocation(P,n),ur=U("r"),um=U("m"),ut=U("t"),uo=U("o"),up=U("ph");
const im=new Image;im.onload=()=>{g.bindTexture(3553,g.createTexture());g.texImage2D(3553,0,6407,6407,5121,im);for(const [a,b] of [[10242,33071],[10243,33071],[10241,9729],[10240,9729]])g.texParameteri(3553,a,b);
let W,H,ph,q=Math.min(devicePixelRatio||1,1.5),mx=9,my=9,x=9,y=9,vis=true,t0=performance.now(),slow=0,last=0;
const size=()=>{W=cv.clientWidth;H=cv.clientHeight;ph=W/H<.95?1:0;cv.width=W*q;cv.height=H*q;g.viewport(0,0,cv.width,cv.height)};size();addEventListener("resize",size);
if(!still&&matchMedia("(hover:hover)").matches)cv.parentNode.addEventListener("pointermove",e=>{const b=cv.getBoundingClientRect(),h=ph?.36:.60;mx=((e.clientX-b.left)/W-(ph?.5:.735))*W/H/h;my=((ph?.90:.80)-(e.clientY-b.top)/H)/h;if(x>8){x=mx;y=my}});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
const draw=(s,o)=>{x+=(mx-x)*.06;y+=(my-y)*.06;g.uniform2f(ur,cv.width,cv.height);g.uniform2f(um,x,y);g.uniform1f(ut,s);g.uniform1f(uo,o);g.uniform1f(up,ph);g.drawArrays(4,0,3)};
const ez=v=>{v=Math.min(1,v);return 1-Math.pow(1-v,3)};
const loop=n=>{const s=(n-t0)/1000;if(vis){draw(s+4,ez((s-.15)/2.6));/* machine lente : on baisse la finesse */if(last&&n-last>34&&++slow==40&&q>.6){q*=.65;slow=0;size()}}last=n;requestAnimationFrame(loop)};
draw(4,still?1:0);cv.classList.add("on");if(still)addEventListener("resize",()=>draw(4,1));else requestAnimationFrame(loop);
window.__meuse=(s,o,X,Y)=>{mx=x=X==null?9:X;my=y=Y==null?9:Y;draw(s,o)}};im.src="img/meuse.webp"})(document.getElementById("eau"));
