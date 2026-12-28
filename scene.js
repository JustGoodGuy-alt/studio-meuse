/* Une vraie photo + sa profondeur = un decor dans lequel la camera avance */
window.Scene=(cv,o)=>{const g=cv.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:true});if(!g)return;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,G=[260,174],near=o.near||1,far=o.far||5;
const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x};const P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,`attribute vec2 a;uniform sampler2D d;uniform vec3 c;uniform vec2 pp,k,of;uniform float l,n,f;varying vec2 u;varying float e;
float D(vec2 p){vec3 q=texture2D(d,p).rgb;return l>.5?q.r:q.g;}
void main(){u=a;vec2 s=vec2(1./260.,1./174.);float v=D(a);e=max(max(abs(D(a+vec2(s.x,0.))-v),abs(D(a-vec2(s.x,0.))-v)),max(abs(D(a+vec2(0.,s.y))-v),abs(D(a-vec2(0.,s.y))-v)));
float z=1./mix(1./f,1./n,v);vec2 r=(vec2(a.x,1.-a.y)-pp);vec3 w=vec3(r*z,z)-c;float zz=max(w.z,.02);vec2 q=w.xy/zz+pp;gl_Position=vec4(((q-.5)*2.*k+of)*zz,(zz/(f*1.2)*2.-1.)*zz,zz);}`));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;uniform sampler2D i;uniform float l,op;varying vec2 u;varying float e;void main(){float a=l>.5?1.-smoothstep(.3,.5,e):1.;gl_FragColor=vec4(texture2D(i,u).rgb,1.)*a*op;}`));
g.linkProgram(P);g.useProgram(P);const U=n=>g.getUniformLocation(P,n);
const V=[],I=[];for(let y=0;y<=G[1];y++)for(let x=0;x<=G[0];x++)V.push(x/G[0],y/G[1]);for(let y=0;y<G[1];y++)for(let x=0;x<G[0];x++){const q=y*(G[0]+1)+x;I.push(q,q+1,q+G[0]+1,q+1,q+G[0]+2,q+G[0]+1)}
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,"a");g.linkProgram(P);g.useProgram(P);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);
const load=s=>new Promise((r,j)=>{const m=new Image;m.onload=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);for(const [a,b] of [[10242,33071],[10243,33071],[10241,9729],[10240,9729]])g.texParameteri(g.TEXTURE_2D,a,b);r(t)};m.onerror=j;m.src=s});
Promise.all(["c","b","d"].map(n=>load((o.dir||"")+n+".webp"))).then(([c,b,d])=>{let W,H,mx=0,my=0,x=0,y=0,t0=performance.now(),vis=true;const L={};["c","pp","k","of","l","n","f","op","i","d"].forEach(n=>L[n]=U(n));
const size=()=>{const r=Math.min(devicePixelRatio||1,1.75);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r};size();addEventListener("resize",size);
g.activeTexture(33985);g.bindTexture(3553,d);g.uniform1i(L.d,1);g.uniform1i(L.i,0);g.uniform1f(L.n,near);g.uniform1f(L.f,far);g.uniform1f(L.op,1);g.enable(g.BLEND);g.blendFunc(1,771);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);
if(!still&&matchMedia("(hover:hover)").matches)addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
const draw=now=>{const s=(now-t0)/1000,p=still?1:Math.min(1,s/(o.time||4.6)),e=1-Math.pow(1-p,3.2);x+=(mx-x)*.045;y+=(my-y)*.045;
 const ar=1.5,va=W/H,m=1.07,k=va>ar?[m,m*va/ar]:[m*ar/va,m],fx=W<861?(o.fm||o.pp):(o.fx||[.5,.5]);
 const of=[Math.max(1-k[0],Math.min(k[0]-1,-(fx[0]-.5)*2*k[0])),Math.max(1-k[1],Math.min(k[1]-1,-(.5-fx[1])*2*k[1]))];
 const w=still?0:Math.sin(s*.35)*.012,a=o.amp||.09;
 g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(16640);
 g.uniform3f(L.c,(x+w)*a,-y*a*.6+(still?0:Math.cos(s*.28)*.0012),(o.from||0)+((o.to||.2)-(o.from||0))*e+w*.6);g.uniform2f(L.pp,o.pp[0],1-o.pp[1]);g.uniform2f(L.k,k[0],k[1]);g.uniform2f(L.of,of[0],of[1]);
 for(const [q,t] of [[0,b],[1,c]]){g.activeTexture(33984);g.bindTexture(3553,t);g.uniform1f(L.l,q);g.drawElements(4,I.length,5123,0)}};
let first=1;const loop=n=>{if(vis){draw(n);if(first){first=0;cv.classList.add("on")}}if(!still)requestAnimationFrame(loop)};draw(t0);requestAnimationFrame(loop);if(still)addEventListener("resize",()=>draw(0));
window.__cam=(v,X,Y)=>{t0=performance.now()-v*1000;mx=x=X||0;my=y=Y||0;draw(performance.now())}}).catch(e=>console.warn("scene",e))};
