/* On traverse les exemples : la camera avance dans une vraie photo, le fond s'ouvre, et l'accueil suivant est derriere */
window.Voyage=(cv,S)=>{const g=cv.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:true});if(!g)return null;const G=[260,174];
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,35713))console.warn(g.getShaderInfoLog(x));return x};const P=g.createProgram();
g.attachShader(P,sh(35633,`attribute vec2 a;uniform sampler2D d;uniform vec3 c;uniform vec2 pp,k,of;uniform float l,n,f;varying vec2 u;varying float v,e;
float D(vec2 p){vec3 q=texture2D(d,p).rgb;return l>.5?q.r:q.g;}
void main(){u=a;vec2 s=vec2(1./260.,1./174.);v=D(a);e=max(max(abs(D(a+vec2(s.x,0.))-v),abs(D(a-vec2(s.x,0.))-v)),max(abs(D(a+vec2(0.,s.y))-v),abs(D(a-vec2(0.,s.y))-v)));
float z=1./mix(1./f,1./n,v);vec3 w=vec3((vec2(a.x,1.-a.y)-pp)*z,z)-c;float zz=max(w.z,.02);vec2 q=w.xy/zz+pp;gl_Position=vec4(((q-.5)*2.*k+of)*zz,(zz/(f*1.2)*2.-1.)*zz,zz);}`));
g.attachShader(P,sh(35632,`precision highp float;uniform sampler2D i;uniform float l,q,en;uniform vec2 pp,r;varying vec2 u;varying float v,e;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 f=fract(p),b=floor(p);f=f*f*(3.-2.*f);return mix(mix(h(b),h(b+vec2(1,0)),f.x),mix(h(b+vec2(0,1)),h(b+1.),f.x),f.y);}
void main(){vec3 c=texture2D(i,u).rgb;float a=l>.5?1.-smoothstep(.3,.5,e):1.;
float ky=.55*v+.40*min(1.,length((u-vec2(pp.x,1.-pp.y))*vec2(1.5,1.))*1.05)+.10*n2(u*vec2(21.,14.));
float w=smoothstep(q-.02,q+.10,ky);
if(en<1.){vec2 s=gl_FragCoord.xy/r;s.x*=r.x/r.y;float m=.5*n2(s*2.2+3.)+.3*n2(s*4.7)+.2*n2(s*9.6+7.);w=smoothstep(1.-en*1.25,1.28-en*1.25,m*.9+.05);}
c+=vec3(1.,.62,.34)*w*(1.-w)*step(en,.999)*0.+vec3(1.,.66,.40)*w*(1.-w)*1.3*step(.999,en);
gl_FragColor=vec4(c,1.)*a*w;}`));
g.bindAttribLocation(P,0,"a");g.linkProgram(P);if(!g.getProgramParameter(P,35714))return null;g.useProgram(P);
const V=[],I=[];for(let y=0;y<=G[1];y++)for(let x=0;x<=G[0];x++)V.push(x/G[0],y/G[1]);for(let y=0;y<G[1];y++)for(let x=0;x<G[0];x++){const q=y*(G[0]+1)+x;I.push(q,q+1,q+G[0]+1,q+1,q+G[0]+2,q+G[0]+1)}
g.bindBuffer(34962,g.createBuffer());g.bufferData(34962,new Float32Array(V),35044);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,5126,false,0,0);g.bindBuffer(34963,g.createBuffer());g.bufferData(34963,new Uint16Array(I),35044);
const L={};["c","pp","k","of","l","n","f","q","en","r","i","d"].forEach(n=>L[n]=g.getUniformLocation(P,n));g.uniform1i(L.i,0);g.uniform1i(L.d,1);g.enable(3042);g.blendFunc(1,771);g.enable(2929);g.depthFunc(515);
const tex=s=>new Promise((r,j)=>{const m=new Image;m.onload=()=>{const t=g.createTexture();g.activeTexture(33984);g.bindTexture(3553,t);g.texImage2D(3553,0,6408,6408,5121,m);for(const [a,b] of [[10242,33071],[10243,33071],[10241,9729],[10240,9729]])g.texParameteri(3553,a,b);r(t)};m.onerror=j;m.src=s});
const load=i=>{const s=S[i];if(!s||!s.dir||s.go)return;s.go=1;Promise.all(["c","b","d"].map(n=>tex(s.dir+n+".webp"))).then(t=>{s.t=t;api.sale=true}).catch(()=>{})};
let W,H;const size=()=>{const q=Math.min(devicePixelRatio||1,1.6);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*q;cv.height=H*q;api.sale=true};
const scene=(s,z,q,en,x,y)=>{if(!s.t)return false;g.clear(256);const va=W/H,pt=W<861,m=pt?1.06:(s.m||1.06),k=va>1.5?[m,m*va/1.5]:[m*1.5/va,m],fx=pt?s.fm:s.fx;
 g.uniform3f(L.c,x*.07,-y*.045,z);g.uniform2f(L.pp,s.pp[0],1-s.pp[1]);g.uniform2f(L.k,k[0],k[1]);g.uniform2f(L.of,Math.max(1-k[0],Math.min(k[0]-1,-(fx[0]-.5)*2*k[0])),Math.max(1-k[1],Math.min(k[1]-1,-(.5-fx[1])*2*k[1])));g.uniform1f(L.n,1);g.uniform1f(L.f,s.f||5);g.uniform1f(L.q,q);g.uniform1f(L.en,en);g.uniform2f(L.r,cv.width,cv.height);
 g.activeTexture(33985);g.bindTexture(3553,s.t[2]);for(const [l,t] of [[0,1],[1,0]]){g.activeTexture(33984);g.bindTexture(3553,s.t[t]);g.uniform1f(L.l,l);g.drawElements(4,I.length,5123,0)}return true};
const A=.68;/* a partir d'ici, la scene s'ouvre */
const z=(s,t)=>{const a=Math.max(0,Math.min(1,(t+.32)/1.32));return (s.z||.3)*(a*a*(3-2*a)*.55+a*a*.45)};
const api={sale:true,load,size,pret:i=>!!S[i].t,draw:(p,x,y)=>{const i=Math.min(S.length-1,Math.floor(p)),t=p-i,s=S[i],n=S[i+1];load(i);load(i+1);if(t>.4)load(i+2);
 g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(16640);const o=Math.max(0,(t-A)/(1-A));
 if(s.dir){if(o>0&&n&&n.dir)scene(n,z(n,t-1),-1,1,x,y);scene(s,z(s,t),o>0?-.12+o*1.24:-1,1,x,y)}
 else if(o>0&&n&&n.dir)scene(n,z(n,t-1),-1,o>=1?1:Math.min(.998,o),x,y);
 api.sale=false}};size();addEventListener("resize",size);return api};
