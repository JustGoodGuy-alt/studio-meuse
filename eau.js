/* Les lignes du logo, posees sur une vraie eau */
(cv=>{const secours=()=>{const i=document.getElementById('eaui');i.src=innerWidth/innerHeight<.95?"img/eau-tel.webp":"img/eau.webp"};const g=cv.getContext("webgl",{antialias:false});if(!g)return secours();const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,35713))console.warn(g.getShaderInfoLog(x));return x};const P=g.createProgram();
g.attachShader(P,sh(35633,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
g.attachShader(P,sh(35632,`precision highp float;uniform sampler2D i;uniform vec2 r,m;uniform float t,o,ph;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 f=fract(p),q=floor(p);f=f*f*(3.-2.*f);return mix(mix(h(q),h(q+vec2(1,0)),f.x),mix(h(q+vec2(0,1)),h(q+1.),f.x),f.y);}
const float HZ=.563;
uniform sampler2D mk;uniform float ma,K,he,nu,la;uniform vec3 bx;
float W1(vec2 p){vec2 q=vec2(p.x/ma+.5,1.-p.y);return q.x<0.||q.x>1.?0.:texture2D(mk,q).r;}
float M(vec2 p){float e=1.35/K,s=0.;for(int i=-2;i<=2;i++)s+=W1(p+vec2(float(i)*.5*e,0.));return s/5.;}
/* couleur (rgb) et opacite (a) des lames en p */
vec4 L(vec2 p,float px,float g0){float w=.018*sin(p.x*2.1+t*.55)+.007*sin(p.x*5.3-t*.8+p.y*3.);
 float b=exp(-6.*dot(p-m,p-m));w+=b*.035;float y=(p.y-w)*K,id=floor(y),fy=y-id-.5;if(id<0.||id>K-1.)return vec4(0.);
 float yc=(id+.5)/K,f=smoothstep(.12,.88,M(vec2(p.x,yc)));float gr=o*1.35-abs(p.x)/max(ma,1.)*.25-(1.-yc)*.18;f*=smoothstep(0.,.5,gr);
 float th=mix(.030,.365,f*f*(3.-2.*f)),e=px*K;float a=smoothstep(th+e,th-e,abs(fy));
 vec3 c=mix(mix(vec3(1.,.33,.30),vec3(1.,.74,.50),smoothstep(0.,.5,yc)),vec3(1.,.86,.66),smoothstep(.45,1.,yc));float s=clamp(fy/max(th,.05),-1.,1.);
 float sm=n(vec2(p.x*2.6-t*.22+id*1.7,id*.63+t*.10));c*=mix(1.,.80+.26*smoothstep(-1.,1.,s),f);c=mix(c,vec3(1.,.97,.90),f*smoothstep(.52,1.,sm)*.62*smoothstep(-.9,.8,s));c*=.90+.18*sm;
 float far=smoothstep(g0,ma*.5,abs(p.x));return vec4(c,a*mix(far*la,1.,f));}
void main(){vec2 u=gl_FragCoord.xy/r;u.y=1.-u.y;float va=r.x/r.y,ia=1920./992.;
 vec2 q=u;if(va>ia){q.y=(u.y-HZ)*ia/va+HZ;}else{q.x=(u.x-.5)*va/ia+mix(.5,.72,ph);q.x=clamp(q.x,0.,1.);}
 float hz=HZ,dp=max(q.y-hz,0.);vec2 s=q;
 if(dp>0.){float z=1./(dp+.02);vec2 w=vec2((q.x-.5)*z*2.2,z*.9);float a=n(w*vec2(1.,3.2)+vec2(t*.10,t*.42))+.5*n(w*vec2(2.1,7.)-vec2(t*.13,-t*.7));s.x+=(a-.75)*.007*smoothstep(.10,.32,dp);s.y+=(a-.75)*.013*smoothstep(.10,.34,dp);s.y=max(s.y,hz+.001);}
 vec3 c=texture2D(i,s).rgb;c=mix(c,c*c*1.05,.35);{float g=dot(c,vec3(.3,.5,.2));vec3 z=mix(vec3(.020,.016,.075),vec3(.36,.34,.72),g*g*1.15)+vec3(.55,.18,.10)*pow(max(c.r-c.b,0.),2.)*.55;c=mix(c,z,nu);}
 /* cadre du M : hauteur en part d'ecran */
 float H=bx.z;vec2 ce=bx.xy;float as=va;
 vec2 p=vec2((u.x-ce.x)*as/H,(ce.y-u.y)/H);float px=1.2/(H*r.y);
 float fd=max(2.2,ma*.5+1.2);vec4 l=vec4(0.);{vec2 k=(p-vec2(0.,.52))/vec2(ma*.5+.3,.74);float gl=exp(-dot(k,k)*1.25)*o;c=mix(c,c*vec3(.50,.40,.56),gl*.62);}
 if(p.y>=0.){l=L(p,px,fd);}
 else{float dpt=-p.y;float z=1./(dpt+.12);float a=n(vec2(p.x*3.*1.6,z*5.+t*.7))+.5*n(vec2(p.x*9.,z*11.-t*1.1));vec2 v=vec2(p.x+(a-.75)*(.05+.16*dpt),dpt*1.12+(a-.75)*.10*dpt);
  l=L(v,px*3.,fd);l.a*=.62*exp(-dpt*2.3)*(.55+.6*smoothstep(.35,1.05,a));l.rgb*=vec3(.95,.72,.78);}
 c=mix(c,l.rgb,clamp(l.a,0.,1.));
 float sh=he*(ph>.5?smoothstep(.62,.0,u.y)*.55:smoothstep(.62,.0,u.x)*.62);c=mix(c,vec3(.075,.035,.15),sh);
 c+=(h(gl_FragCoord.xy+t)-.5)*.018;gl_FragColor=vec4(c,1.);}`));
g.bindAttribLocation(P,0,"a");g.linkProgram(P);if(!g.getProgramParameter(P,35714))return secours();g.useProgram(P);g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);
const U=n=>g.getUniformLocation(P,n),ur=U("r"),um=U("m"),ut=U("t"),uo=U("o"),up=U("ph");
const T=(m,u)=>{g.activeTexture(33984+u);const x=g.createTexture();g.bindTexture(3553,x);g.texImage2D(3553,0,6407,6407,5121,m);for(const [a,b] of [[10242,33071],[10243,33071],[10241,9729],[10240,9729]])g.texParameteri(3553,a,b);return x};
const c2=document.createElement("canvas"),x2=c2.getContext("2d");let ma=1,mt=null,mot=null;
const masque=w=>{if(w===mot)return;mot=w;const h=360;if(w==="M"){c2.width=460;c2.height=h;x2.fillStyle="#fff";x2.translate(230,0);const S=h/1.14;for(const e of [-1,1]){x2.fillRect(e*.40*S-.115*S,0,.23*S,h);x2.beginPath();x2.moveTo(e*(.40-.125)*S,0);x2.lineTo(e*(.40+.125)*S,0);const c=-.034;x2.lineTo(e*(c+.125)*S,.7*h);x2.lineTo(e*(c-.125)*S,.7*h);x2.fill()}}
 else{const f="800 300px SG,Arial,sans-serif";x2.font=f;let m=x2.measureText(w),a=m.actualBoundingBoxAscent||230,d=Math.max(0,m.actualBoundingBoxDescent||0),q=Math.min(1,1900/(m.width+60));c2.width=Math.ceil((m.width+60)*q);c2.height=Math.ceil((a+d+4)*q);x2.scale(q,q);x2.font=f;x2.fillStyle="#fff";x2.fillText(w,30,a+2)}
 ma=c2.width/c2.height;if(mt)g.deleteTexture(mt);mt=T(c2,1)};
const im=new Image;im.onload=()=>{T(im,0);g.uniform1i(U("i"),0);g.uniform1i(U("mk"),1);masque("M");
const uma=U("ma"),uK=U("K"),uh=U("he"),un=U("nu"),ul=U("la"),ub=U("bx");
let W,H,ph,q=Math.min(devicePixelRatio||1,1.5),mx=9,my=9,x=9,y=9,t0=performance.now(),slow=0,last=0,pop=1;const E={o:0,he:1,nu:0,la:.85,vu:true},C={o:0,he:1,nu:0,la:.85};
const size=()=>{W=cv.clientWidth;H=cv.clientHeight;ph=W/H<.95?1:0;cv.width=W*q;cv.height=H*q;g.viewport(0,0,cv.width,cv.height)};size();addEventListener("resize",()=>{size();if(still)draw(4)});
const box=()=>{if(mot==="M")return ph?[.5,.90,.36,23]:[.735,.80,.60,23];const v=W/H,h=Math.min(ph?.20:.40,.86*v/ma);return[.5,(ph?.47:.60)+Math.min(0,h*.5-.1),h,Math.max(12,Math.min(23,Math.round(h*H/13)))]};
const draw=s=>{const b=box();x+=(mx-x)*.08;y+=(my-y)*.08;g.uniform2f(ur,cv.width,cv.height);g.uniform2f(um,x,y);g.uniform1f(ut,s);g.uniform1f(uo,C.o*(.45+.55*pop));g.uniform1f(up,ph);g.uniform3f(ub,b[0],b[1],b[2]);g.uniform1f(uK,b[3]);g.uniform1f(uma,ma);g.uniform1f(uh,C.he);g.uniform1f(un,C.nu);g.uniform1f(ul,C.la);g.drawArrays(4,0,3)};
if(!still&&matchMedia("(hover:hover)").matches)addEventListener("pointermove",e=>{const b=box();mx=(e.clientX/W-b[0])*W/H/b[2];my=(b[1]-e.clientY/H)/b[2];if(x>8){x=mx;y=my}},{passive:true});
const loop=n=>{const dt=Math.min(60,n-last);if(E.vu){for(const k of ["o","he","nu","la"])C[k]+=(E[k]-C[k])*(1-Math.exp(-dt/(k==="o"?420:260)));pop+=(1-pop)*(1-Math.exp(-dt/240));draw((n-t0)/1000+4);if(last&&n-last>36&&n-last<400&&++slow==40&&q>.6){q*=.7;slow=0;size()}}last=n;requestAnimationFrame(loop)};
const api={set:v=>{const m=v.mot;delete v.mot;Object.assign(E,v);if(m!=null&&m!==mot){masque(m);pop=0}if(still){Object.assign(C,E);pop=1;draw(4)}},fige:(v,s)=>{if(v.mot!=null)masque(v.mot);Object.assign(C,E,v);pop=1;draw(s||7)}};
draw(4);cv.classList.add("on");if(!still)requestAnimationFrame(loop);window.Eau=api;dispatchEvent(new Event("eau"))};im.src="img/meuse.webp"})(document.getElementById("eau"));
