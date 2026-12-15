(() => {
const lite=innerWidth<760||matchMedia('(pointer: coarse)').matches;
const vertex = `#version 300 es
precision highp float;
#define AO_STEP ${lite?2:1}
#define AO_GAIN ${lite?'.86':'.43'}
in vec2 uv;
uniform vec3 angles;
uniform float time;
uniform vec4 sphere;
uniform vec3 blend;
uniform vec3 centers[32];
out vec3 position;
out vec3 normal;
out float ao;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 path(float t){
  vec3 knot=vec3(sin(t)+2.*sin(2.*t),cos(t)-2.*cos(2.*t),-1.09*sin(3.*t));
  vec3 bloom=vec3(vec2(sin(t),cos(t))*(2.18+.45*cos(5.*t)),.42*sin(5.*t));
  vec3 wave=vec3(2.42*sin(t),2.42*cos(t),.77*sin(3.*t));
  return blend.x*knot+blend.y*bloom+blend.z*wave;
}
vec3 shape(float t,float v){
  vec3 p=path(t);
  vec3 T=normalize(path(t+.01)-path(t-.01));
  vec3 N=normalize(cross(T,vec3(0,0,1)));
  vec3 B=cross(T,N);
  float q=t*2.+time*.27;
  float r=.72+.155*cos(3.*t+1.4)+.086*sin(t*4.-time*.23);
  float a=v+q;
  r*=1.+.178*sin(a*2.)+.062*cos(a*3.+t);
  float petals=1.+.22*cos(5.*t)+.07*sin(2.*v+3.*t+time*.32);
  float flute=.97+.1*cos(2.*v-5.*t+time*.38)+.083*sin(44.*t+v-time*.38);
  r=dot(blend,vec3(r,petals,flute));
  return p+r*(cos(v)*N+sin(v)*B);
}
vec3 orient(vec3 p){
  p.xy=rot(angles.z)*p.xy;
  p.yz=rot(angles.x)*p.yz;
  p.xz=rot(angles.y)*p.xz;
  return p;
}
void main(){
  float t=uv.x*6.2831853;
  float v=uv.y*6.2831853;
  if(sphere.w>0.){
    float phi=v*.5;
    normal=vec3(cos(t)*sin(phi),sin(t)*sin(phi),cos(phi));
    position=sphere.xyz+normal*sphere.w;
    ao=1.;
  }else{
    vec3 p=shape(t,v);
    vec3 n=normalize(cross(shape(t,v+.002)-shape(t,v-.002),shape(t+.002,v)-shape(t-.002,v)));
    normal=orient(n);
    position=orient(p);
    float occlusion=0.;
    for(int i=0;i<32;i+=AO_STEP){
      vec3 delta=centers[i]-p;
      float d=length(delta);
      occlusion+=max(0.,dot(n,delta)/d+.1)/(d*d+.06);
    }
    ao=exp(-occlusion*AO_GAIN);
  }
  float w=1.-position.z*.034;
  gl_Position=vec4(position.xy/4.24,-position.z*.14,w);
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 position;
in vec3 normal;
in float ao;
out vec4 frag;
uniform float time;
uniform vec3 angles;
uniform float night;
uniform vec3 accent;
float ramp(float v,float a,float b){return smoothstep(a,b,v);}
float bar(float x,float a,float b,float blur){return ramp(x,a-blur,a+blur)*(1.-ramp(x,b-blur,b+blur));}
vec3 studio(vec3 r){
  float x=r.x,y=r.y,z=r.z;
  float h=y-.21*x+.12*z;
  float side=x+.34*y-.19*z;
  vec3 col=vec3(.69,.73,.77)+.25*y;
  col=mix(col,vec3(.19,.2,.24),ramp(h,-.83,-.44));
  col=mix(col,vec3(.68,.72,.76),ramp(h,-.45,.09));
  col=mix(col,vec3(.032,.048,.067),ramp(h,-.02,.13));
  col=mix(col,vec3(.59,.62,.68),ramp(h,.1,.76));
  col=mix(col,vec3(.93),ramp(h,.51,.62));
  col*=1.-.86*bar(side,-.85,-.56,.072)*ramp(z,-.35,.2);
  col+=vec3(.81,.83,.85)*bar(h,-.11,-.065,.017);
  col+=vec3(.6,.64,.68)*bar(h,.25,.27,.005)*ramp(x,-.3,.15);
  col+=vec3(1.)*bar(side,.41,.83,.17)*ramp(y,-.38,.54);
  col=mix(col,vec3(.04,.05,.06),bar(side,.74,.98,.04)*bar(y,-.9,.26,.1));
  col=mix(col,accent*(.38+.76*ramp(h,-.65,.3)),bar(z-.4*x-.17*y,-1.2,-.34,.075)*bar(y,-.74,.67,.11));
  col=mix(col,accent*.95,bar(h,-.57,-.39,.06)*ramp(x,-.1,.4));
  col+=vec3(.91,.97,1.)*bar(side,-.42,-.22,.04)*ramp(y,.05,.66);
  return col;
}
void main(){
  vec3 v=normalize(vec3(0.,0.,29.41)-position);
  vec3 n=normalize(normal);
  vec3 r=reflect(-v,n);
  float f=pow(1.-clamp(dot(n,v),0.,1.),4.);
  vec3 col=studio(r);
  col+=.12*bar(r.x,-.21,.38,.16); col=col*(.012+.988*ao);
  col=mix(col,vec3(.39,.45,.55)-night*.25,f*.54);
  frag=vec4(col,1.);
}`;

const scene=document.querySelector('#sculpture');
const poster=scene.querySelector('img');
const canvas=scene.querySelector('canvas');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const shades=[[.078,.275,1],[1,.26,.04],[.58,.14,1],[.03,.66,.42]];
const cssAccents=['#1446ff','rgb(255,66,10)','rgb(148,36,255)','rgb(8,168,107)'];
const choices=[...document.querySelectorAll('.shapes [data-shape]')];
const accentBtn=document.querySelector('#accentBtn');
const names=['knot','bloom','wave'];

let shade=0,mode=0,selectMode=null;
try{
  const savedAccent=Number(localStorage.accent);
  if(Number.isInteger(savedAccent)&&savedAccent>=0&&savedAccent<shades.length)shade=savedAccent;
  const savedShape=Number(localStorage.shape);
  if(Number.isInteger(savedShape)&&savedShape>=0&&savedShape<names.length)mode=savedShape;
}catch{}

function applyAccent(index){
  document.documentElement.style.setProperty('--accent',cssAccents[index]);
  poster.style.filter='hue-rotate('+[0,148,47,-78][index]+'deg)';
}
applyAccent(shade);
choices.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
if(mode)poster.src=names[mode]+'.webp';

choices.forEach((button,index)=>button.onclick=()=>{
  if(index===mode)return;
  mode=index;
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
  poster.src=names[mode]+'.webp';
  try{localStorage.shape=mode}catch{}
  selectMode?.();
  animate?.();
});
const points=names.map(()=>new Float32Array(96));
for(let i=0;i<32;i++){
  const t=i*Math.PI/16, s=Math.sin(t),c=Math.cos(t),w=Math.sin(3*t),r=2.18+.45*Math.cos(5*t);
  points[0].set([s+2*Math.sin(2*t),c-2*Math.cos(2*t),-1.09*w],3*i);
  points[1].set([r*s,r*c,.42*Math.sin(5*t)],3*i);
  points[2].set([2.42*s,2.42*c,.77*w],3*i);
}
let spin=0,pitch=0,grab,force=0,turn=0,lift=0,px=0,py=0;
let animate=null,changed=false;
function shiftColor(){
  shade=(shade+1)%shades.length;
  applyAccent(shade);
  try{localStorage.accent=shade}catch{}
  if(!reducedMotion.matches)force+=.008;
  animate?.();
}
scene.onclick=e=>{if(!changed||!e.detail)shiftColor();changed=false};
if(accentBtn)accentBtn.addEventListener('click',shiftColor);
scene.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  scene.setPointerCapture(e.pointerId);
  changed=false;
  grab={x:e.clientX,y:e.clientY,last:e.clientX,at:e.timeStamp,spin,pitch};
  force=0;
};
scene.onlostpointercapture=()=>{grab=null;animate?.()};
const limit=(v,min,max)=>Math.min(max,Math.max(min,v));
window.addEventListener('pointermove',e=>{
  if(!e.isPrimary)return;
  if(e.pointerType==='mouse'){
    px=(e.clientX/innerWidth-.5)*.49;
    py=(.5-e.clientY/innerHeight)*.36;
  }
  if(!grab)return;
  const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
  if(Math.abs(dx)+Math.abs(dy)>5)changed=true;
  const speed=4.5/scene.clientWidth;
  spin=grab.spin+dx*speed;
  pitch=limit(grab.pitch+dy*speed,-1.3,1.3);
  force=limit(speed*(e.clientX-grab.last)/Math.max(e.timeStamp-grab.at,8),-.014,.014);
  grab.last=e.clientX;grab.at=e.timeStamp;
  animate?.();
},{passive:true});
scene.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  spin+=e.key==='ArrowRight'?.45:e.key==='ArrowLeft'?-.45:0;
  pitch+=e.key==='ArrowDown'?.35:e.key==='ArrowUp'?-.35:0;
  animate?.();
};
function setup(){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl)return;
  const program=gl.createProgram();
  function attach(type,src){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,src);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,vertex);
  attach(gl.FRAGMENT_SHADER,fragment);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const u={};
  for(const name of ['angles','sphere','time','accent','night','blend','centers[0]'])u[name]=gl.getUniformLocation(program,name);
  function mesh(rows,cols){
    const points=[],triangles=[];
    for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
      points.push(i/rows,j/cols);
      const n=i*(cols+1)+j;
      if(i<rows && j<cols)triangles.push(n,n+1,n+cols+1,n+1,n+cols+2,n+cols+1);
    }
    const vao=gl.createVertexArray();
    gl.bindVertexArray(vao);
    function buffer(type,data){
      gl.bindBuffer(type,gl.createBuffer());
      gl.bufferData(type,data,gl.STATIC_DRAW);
    }
    buffer(gl.ARRAY_BUFFER,new Float32Array(points));
    const key=gl.getAttribLocation(program,'uv');
    gl.vertexAttribPointer(key,2,gl.FLOAT,false,0,0);
    gl.enableVertexAttribArray(key);
    buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(triangles));
    return (x,y,z,r)=>{
      gl.bindVertexArray(vao);
      gl.uniform4f(u.sphere,x,y,z,r);
      gl.drawElements(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0);
    };
  }
  const knot=mesh(lite?180:448,lite?36:76),ball=mesh(lite?28:48,lite?18:28);
  let sceneWidth=scene.clientWidth||320;
  const ro=window.ResizeObserver?new ResizeObserver(entries=>{sceneWidth=entries[0].contentRect.width||sceneWidth;animate?.()}):null;
  ro?.observe(scene);
  const centers=new Float32Array(96);
  const blend=[mode===0?1:0,mode===1?1:0,mode===2?1:0];
  let from=[...blend],startTime=-2000,dirty=true;
  selectMode=()=>{from=[...blend];startTime=performance.now();dirty=true};
  function shapeMix(now,reduce){
    if(!dirty)return 0;
    const progress=reduce?1:limit((now-startTime)/940,0,1);
    const eased=progress*progress*(3-2*progress);
    for(let i=0;i<3;i++)blend[i]=from[i]*(1-eased)+(mode===i?eased:0);
    for(let i=0;i<96;i++)centers[i]=points[0][i]*blend[0]+points[1][i]*blend[1]+points[2][i]*blend[2];
    gl.uniform3fv(u.blend,blend);
    gl.uniform3fv(u['centers[0]'],centers);
    dirty=progress<1;
    return Math.sin(progress*Math.PI);
  }
  let frame=0,last=0,elapsed=0,visible=true,scale=1,slow=0;
  const color=[...shades[shade]];
  const maxDpr=lite?1.5:1.85,maxBuf=lite?720:1280;
  function draw(now){
    frame=0;
    if(document.hidden||!visible||document.querySelector("dialog[open],nav.open")||gl.isContextLost()){last=0;return}
    const reduce=reducedMotion.matches;
    if(lite&&!reduce&&last&&now-last<14){animate();return}
    const delta=last?limit(now-last,1,55):16;
    if(!reduce){
      slow=limit(slow+(delta>35?2:-1),0,36);
      if(slow>=34 && scale>.6){scale*=.78;slow=0}
    }
    last=now;
    const size=Math.round(Math.min(sceneWidth*Math.min(devicePixelRatio,maxDpr),maxBuf)*scale);
    if(!size)return;
    if(canvas.width!==size){
      canvas.width=canvas.height=size;
      gl.viewport(0,0,size,size);
    }
    if(!reduce)elapsed+=delta*.001;
    const t=elapsed,follow=reduce?1:1-Math.exp(-delta/(grab?35:140));
    if(!grab&&!reduce){
      spin+=force*delta;
      force*=Math.exp(-delta/230);
      pitch*=Math.exp(-delta/930);
      spin-=Math.atan2(Math.sin(spin),Math.cos(spin))*(1-Math.exp(-delta/2500));
    }
    turn+=(spin+(reduce?0:px)-turn)*follow;
    lift+=(pitch+(reduce?0:py)-lift)*follow;
    color.forEach((v,i)=>color[i]+=(shades[shade][i]-v)*follow);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const scroll=(reduce||lite)?0:Math.min(1,scrollY/innerHeight);
    const pulse=shapeMix(now,reduce);
    gl.uniform1f(u.time,t);
    gl.uniform1f(u.night,document.documentElement.classList.contains('night')?1:0);
    gl.uniform3fv(u.accent,color);
    gl.uniform3f(u.angles,.54+lift+.12*Math.sin(.63*t),-.27+turn+.19*Math.sin(.4*t)+scroll*1.6,-.88+.12*Math.sin(.32*t)-scroll*.69+pulse*.66);
    knot(0,0,0,0);
    ball(-3.03+.09*Math.sin(t),2.99+.17*Math.sin(.74*t),.4,.30);
    ball(2.88+.12*Math.sin(.56*t),-2.71+.14*Math.sin(.93*t),.5,.46);
    ball(3.45+.06*Math.sin(.67*t),-1.97-.17*Math.sin(.77*t),.5,.12);
    scene.classList.add('rendered');
    if(!reduce)animate();
  }
  animate=()=>{if(!frame)frame=requestAnimationFrame(draw)};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)animate()});
  observer.observe(scene);
  const state=new MutationObserver(animate);
  state.observe(document.querySelector('nav'),{attributes:true,attributeFilter:['class']});
  state.observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
  state.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    observer.disconnect();state.disconnect();ro?.disconnect();cancelAnimationFrame(frame);
    reducedMotion.removeEventListener('change',animate);
    window.removeEventListener('resize',animate);
    document.removeEventListener('visibilitychange',animate);
    scene.classList.remove('rendered');
  },{once:true});
  canvas.addEventListener('webglcontextrestored',()=>setup(),{once:true});
  reducedMotion.addEventListener('change',animate);
  window.addEventListener('resize',animate);
  document.addEventListener('visibilitychange',animate);
  animate();
}
// The same geometry rendered at 64 angles, loaded only when GPU rendering fails.
function turntable(){
  const layer=document.createElement('canvas'),sheet=new Image();
  layer.width=layer.height=512;
  const ctx=layer.getContext('2d');
  if(!ctx)return;
  canvas.replaceWith(layer);
  let frame=0,last=0;
  function paint(now){
    frame=0;
    if(!sheet.complete||!sheet.naturalWidth)return;
    const delta=limit(now-last,0,50);
    last=now;
    if(!grab&&!reducedMotion.matches){
      spin+=force*delta;
      force*=Math.exp(-delta/180);
    }
    const index=(Math.round((spin+pitch)*64/(2*Math.PI))%64+64)%64;
    layer.style.filter=poster.style.filter;
    if(index){
      ctx.clearRect(0,0,512,512);
      ctx.drawImage(sheet,index%8*512,Math.floor(index/8)*512,512,512,0,0,512,512);
    }
    layer.style.visibility=index?'visible':'hidden';
    scene.classList.toggle('rendered',index!==0);
    if(!grab&&!reducedMotion.matches&&Math.abs(force)>.0001)animate();
  }
  selectMode=()=>{
    layer.style.visibility='hidden';
    scene.classList.remove('rendered');
    animate=null;
    sheet.src=mode?'turn-'+names[mode]+'.webp':'turn.webp';
  };
  sheet.onload=()=>{
    animate=()=>{if(!frame)frame=requestAnimationFrame(paint)};
    animate();
  };
  selectMode();
}
try{setup()}catch(error){console.warn('WebGL',error)}
if(!animate)turntable();
})();
