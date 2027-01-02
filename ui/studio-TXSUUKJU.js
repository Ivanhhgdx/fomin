import{a as C}from"./module-5RNEWH4V.js";import{a as P}from"./module-2P5XKEEM.js";var z=[["d0ccbf",.46,.03,0],["3b3c3a",.315,.338,0],["19191b",.71,0,0],["988e77",.37,.68,0],["b1ada5",.34,.86,0],["252527",.484,.162,0],["e9e9df",.394,.06,0],["ff561e",.253,.06,.36],["3c3835",.14,.42,0],["171717",.53,0,0],["1c1d21",.361,.391,0],["141416",.569,.044,0],["555659",.371,.77,0],["121316",.126,.04,.021],["1c1211",.16,.06,.035],["050508",.832,0,0],["292a29",.495,0,0],["e76224",.282,.05,0],["535357",.257,.7,0],["1e1f22",.52,.092,0]];var I=`
 uniform vec4 projection;
 uniform mat3 basis;
 uniform vec2 size;
 uniform vec2 focus;
 vec3 frame(vec3 p){
  vec3 q=basis*p;
  return q+vec3(projection.zw,focus.y);
 }
 vec4 lens(vec3 p){
  return vec4(2.*p.xy/projection.xy,-p.z*.008,1.-p.z/focus.x);
 }`,R=`#version 300 es
precision highp float;
layout(location=0) in vec3 coded;
layout(location=1) in vec2 group;
layout(location=2) in vec3 normal;
layout(location=3) in vec4 baked;
`+I+`
uniform vec3 wheel;
uniform vec3 press;
uniform vec3 light;
uniform vec2 rotor;
flat out int kind;
flat out int joint;
flat out float ignition;
out vec3 local;
out vec3 front;
out vec3 original;
out vec4 ao;
out vec3 world;
void main(){
 vec3 p=coded/vec3(600.,600.,5000.)-5.;
 if(group.y>4.5)p.xy=coded.xy/192.-120.;
 p.y=-p.y;
 vec3 n=normal;
 kind=int(group.x);
 joint=int(group.y);
 ignition=0.;
 original=p;
 if(joint>0&&joint<4){
  p.z-=press[joint-1]*.738;
  ignition=light[joint-1];
 }
 if(joint==4){
  mat2 axis=mat2(rotor.x,-rotor.y,rotor.y,rotor.x);
  p.xy=wheel.xy+axis*(p.xy-wheel.xy);
  n.xy=axis*n.xy;
 }
 local=p;
 front=n;
 ao=baked;
 world=frame(p-vec3(size.x*.5,-size.y*.5,0.));
 gl_Position=lens(world);
}`,F=`#version 300 es
precision highp float;
precision highp int;
in vec3 local;
in vec3 front;
in vec3 original;
in vec4 ao;
in vec3 world;
flat in int kind;
flat in int joint;
flat in float ignition;
uniform mat3 basis;
uniform vec2 size;
uniform vec3 wheel;
uniform vec2 focus;
uniform vec4 plate;
uniform vec4 timer;
uniform vec4 seat;
uniform float time;
uniform vec3 flash;
uniform vec4 paint[20];
uniform vec2 alloy[20];
uniform vec4 grade;
out vec4 outColor;
const float PI=3.14159265;
const vec3 vermilion=vec3(1.,.085,.009);
float sq(float x){return x*x;}
float hash(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float sd(vec2 p,vec4 rect,float r){
 vec2 a=abs(p-rect.xy)-rect.zw+r;
 return length(max(a,0.))+min(0.,max(a.x,a.y))-r;
}
float bar(vec2 p,vec2 size,float blur){
 vec2 q=abs(p)-size;
 return 1.-smoothstep(-blur,blur,max(q.x,q.y));
}
vec3 environment(vec3 ray,float rough){
 vec3 unit=normalize(ray);
 float spread=rough*.55+.025;
 vec2 plane=unit.xy/(.29+abs(unit.z));
 float a=bar(plane-vec2(-.581,.671),vec2(.644,.146),spread);
 float b=bar(plane-vec2(.732,.369),vec2(.067,.81),spread);
 float c=bar(plane-vec2(-.718,.042),vec2(.031,.88),spread);
 vec3 base=mix(vec3(.248,.104,.057),vec3(.093,.116,.169),unit.y*.5+.5);
 vec3 warm=vec3(1.,.49,.288)*sq(max(-unit.y,0.))*.763;
 float edge=smoothstep(.78,.97,unit.y)*1.216;
 float front=smoothstep(-.381,.311,unit.z);
 return base+warm+edge*vec3(.84,.923,1.)+front*(vec3(.938,.973,1.)*(2.34*a+3.625*c)+vec3(1.,.897,.812)*2.528*b);
}
float gleam(vec3 n,vec3 e,vec3 L,float width){
 vec3 h=normalize(L+e);
 float nh=clamp(dot(n,h),.0,1.);
 return pow(nh,2./(sq(width)+.002))*(.2+.22/(sq(width)+.061));
}
vec3 salt(vec3 rgb,float noise){
 float peak=max(rgb.r,max(rgb.g,rgb.b));
 return rgb*mix(1.,1.+noise,.784-.34*peak)+noise*.0038;
}
void main(){
 if(joint==6){
  float tall=front.y;
  float u=abs(front.x)/max(.2,sqrt(1.-tall*tall));
  float soft=exp(-sq(u*1.973))*.31+exp(-sq(u*(4.145-1.812*tall)))*(.629-.567*tall);
  float opacity=soft*(1.-smoothstep(.72,1.,u));
  outColor=vec4(vec3(.122,.032,.011)*opacity,opacity);
  return;
 }
 vec2 xy=local.xy;
 vec3 n=normalize(front);
 vec3 N=normalize(basis*n);
 vec3 eye=normalize(vec3(0.,0.,focus.x)-world);
 vec3 aim=reflect(-eye,N);
 vec2 film=xy-plate.xy,knob=xy-wheel.xy;
 float radius=length(knob),nearness=abs(dot(N,eye));
 vec4 base=paint[kind];
 vec3 colour=base.rgb;
 float rough=base.w,metal=alloy[kind].x,glow=alloy[kind].y;
 vec2 p=original.xy+original.z*vec2(.26,.819);
 vec2 grain=floor((p*vec2(1.158,1.)*47.)+.5);
 float patina=hash(grain)-.5;
 float paper=hash(floor(p*8.35))-.5;
 float grain2=hash(floor(gl_FragCoord.xy))-.5;
 float stipple=patina*.58+grain2*.42;
 float backlit=0.;
 float detail=0.;
 float albedoNoise=0.;
 if(kind==0||kind==6){
  if(kind==6){
   colour=mix(colour,vermilion,ignition);
   rough=mix(rough,.335,ignition);
   glow+=.062*ignition;
  }
  rough+=stipple*.086;
  albedoNoise=stipple*.052+paper*.014;
 }else if(kind==8){
  colour=mix(vec3(.066,.058,.054),vec3(1.,.782,.372),ignition);
  glow=ignition*1.521;
  backlit=ignition;
 }else if(kind==16){
  float t=atan(knob.x,knob.y)/(2.*PI);
  float q=t<-.004?t+1.:t;
  float lit=1.-step(time+.002,q);
  colour=mix(colour,vec3(.97,.092,.01),lit);
  glow=.338*lit;
 }else if(joint==4){
  float r=length(original.xy-wheel.xy);
  float lathe=r*159.;
  float tire=sin(lathe)*.5*(1.-smoothstep(1.47,3.126,fwidth(lathe)))+.5;
  float rings=r*15.1+.5*sin(r*7.);
  float lines=sin(rings)*.5*(1.-smoothstep(1.65,3.1,fwidth(rings)))+.5;
  float band=smoothstep(.16,1.58,r)*smoothstep(.77,1.,n.z);
  rough+=.084*(lines-.5)*band+.052*stipple;
  albedoNoise=stipple*.24+(tire-.5)*band*.168;
  if(kind==10)colour*=1.+.17*lines*band;
  if(kind==7)glow=.52;
 }
 if(joint==5){
  rough+=stipple*.117;
  albedoNoise=stipple*.212;
 }
 if(kind==4||kind==12||kind==18){
  albedoNoise=stipple*.32;
  rough+=.04*stipple;
 }
 vec3 l=normalize(vec3(-.562,.919,1.715));
 vec3 r=normalize(vec3(1.,.294,.456));
 vec3 sun=normalize(vec3(.214,-1.,-.218));
 float sky=smoothstep(-.894,.935,1.17*N.z+.735*N.y-.235*N.x);
 float mainLight=.672*max(0.,dot(N,l));
 float sideLight=.257*max(0.,dot(N,r));
 float rim=.21*max(0.,dot(N,sun));
 float vignette=1.061-.156*(xy.x/size.x)+.084*xy.y/size.y;
 float occ=clamp(mix(ao.x,ao.y,.43)*.847+ao.z*.166,.024,1.);
 float block=1.;
 if(kind==0){
  float between=sd(xy+vec2(-.19,.347),seat,.71);
  float roundMask=length(knob+vec2(-.471,.749))-wheel.z;
  float halo=length(knob+vec2(-1.046,1.547))-wheel.z;
  float band=sd(xy,plate,.827);
  float cut=sd(xy,timer,.73);
  float e0=min(band,cut);
  block*=1.-.269*exp(-2.456*max(0.,between));
  block*=1.-.52*exp(-1.083*max(0.,roundMask));
  block*=1.-.24*exp(-.628*max(0.,halo));
  block*=1.-.236*exp(-3.38*max(0.,e0));
  block*=1.-.18*exp(-1.849*max(0.,radius-wheel.z));
  occ=mix(.961,1.,occ);
 }
 if(kind==6){
  float up=smoothstep(.72,.989,n.z);
  occ=mix(.747*occ+.089,1.,up);
  // An indicator throws a small local shadow rather than smearing over a key face.
  float w=(seat.z*2.-1.78)/3.;
  vec2 home=seat.xy+vec2(float(joint-2)*(w+.385),0.);
  vec2 delta=xy-home;
  vec2 point=delta-vec2(w*.5-1.64,seat.w-.439-1.672);
  float nearL=length(point-vec2(.044,-.086));
  block*=1.-.382*exp(-max(0.,nearL-.386)*4.);
  vec2 edge=abs(delta)/vec2(.5*w,seat.w-.429);
  float pressEdge=smoothstep(.75,.966,max(edge.x,edge.y));
  colour*=1.-pressEdge*.049;
  colour+=ignition*vec3(.317,.128,.021)*exp(-max(0.,nearL-.29)*2.864);
 }
 if(joint==4&&kind==10){
  float distanceToWell=length((original.xy-wheel.xy)*6.5/wheel.z-vec2(2.47,-2.545));
  float hollow=1.-smoothstep(1.35,1.8,distanceToWell);
  float top=smoothstep(.87,.989,n.z)*(1.-hollow);
  occ=mix(occ,1.,top);
  block*=1.-.351*hollow;
  vec2 at=(original.xy-wheel.xy)*6.5/wheel.z;
  float mark=sd(at,vec4(.036,5.095,.197,.565),.084);
  block*=1.-.285*exp(-max(0.,mark)*11.);
 }
 float wrap=clamp(.24*N.y+.5,.0,1.);
 vec3 bounce=vec3(.237,.049,.015)*(1.-smoothstep(-.93,.24,N.y));
 vec3 diffuse=colour*(vec3(.143,.133,.127)+vec3(.217,.219,.228)*sky+vec3(1.,.99,.968)*mainLight+vec3(.91,.957,1.)*sideLight+vec3(1.,.845,.774)*rim+bounce);
 vec3 dielectric=mix(vec3(.038),colour,metal);
 vec3 fresnel=mix(dielectric,vec3(1.),pow(1.-nearness,5.));
 vec3 reflected=environment(aim,rough);
 float softness=rough*.88+.064;
 float point=gleam(N,eye,l,softness)+.681*gleam(N,eye,r,softness*.916);
 vec3 shine=(reflected*(1.-rough*.62)+point*.75)*fresnel;
 if(kind==10||kind==11){
  float radial=length(knob)/wheel.z;
  vec2 spin=normalize(knob+vec2(.00003,.0002));
  float spoke=pow(abs(dot(spin,normalize(vec2(.49,-.923)))),8.);
  float off=pow(abs(dot(spin,normalize(vec2(.61,.852)))),18.);
  shine+=vec3(.026,.028,.034)*(.531*spoke+.247*off+.38*smoothstep(.69,.955,radial))*(1.-smoothstep(.936,.999,radial));
  shine+=vec3(.015,.018,.021)*.7*smoothstep(.0,.69,-spin.x*.66+spin.y*.41);
  shine*=.729;
 }
 if(kind==6||kind==0){
  float sides=1.-smoothstep(.24,.92,N.z);
  shine*=1.-sides*.568;
  diffuse*=1.-sides*(.359+.16*max(.0,-n.y));
 }
 if(joint==5){
  float sole=smoothstep(-.36,.74,N.z);
  shine*=.754+.131*sole;
  block*=.728+.272*sole;
  if(kind==11)colour+=vec3(.012);
 }
 vec3 view=(diffuse*(1.-.765*metal)*vignette+shine*grade.x)*occ*block;
 if(kind==13||kind==14){
  bool info=kind==13;
  vec4 region=info?plate:timer;
  vec2 u=(xy-region.xy)/region.zw;
  float shadow=smoothstep(.695,.973,max(abs(u.x),abs(u.y)));
  vec2 j=(aim.xy+.169*u)*vec2(.83,1.);
  float soft=pow(max(0.,1.-length(j-vec2(-.613,.197))),3.);
  float slash=1.-smoothstep(.0,.012,abs(j.x-.494*j.y+.362));
  float contour=smoothstep(.08,.25,abs(j.x+.4*j.y-.378));
  float reflectedLight=soft*.0257+slash*.0009+(.0014+.002*max(0.,-j.y))*(1.-contour);
  vec3 glass=colour*(.684+.58*sky+.298*u.y)*grade.y;
  vec3 tint=info?vec3(.823,.927,1.):vec3(1.,.688,.493);
  view=(glass+tint*reflectedLight*grade.z)*(1.-shadow*.677);
  if(!info)view+=vec3(.013,.0007,.0002)*(1.-dot(u,u)*.34);
  occ=1.;glow=0.;albedoNoise=stipple*.053;
 }
 view=salt(view,albedoNoise)+colour*glow;
 float high=max(max(view.r,view.g),view.b);
 float t=max(high-.884,.0);
 view*=grade.w*(.884+t/(1.+t*6.79))/max(.884,high);
 vec3 srgb=mix(12.92*view,1.055*pow(max(view,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,view));
 outColor=vec4(clamp(srgb,0.,1.),1.);
}`,M=`#version 300 es
precision highp float;
`+I+`
out vec2 uv;
void main(){
 vec2 a=vec2(float(gl_VertexID%2),float(gl_VertexID/2))*2.-1.;
 uv=a;
 gl_Position=vec4(a,0.,1.);
}`,U=`#version 300 es
precision highp float;
in vec2 uv;
uniform vec2 size;
uniform vec2 shade;
uniform vec4 projection;
uniform vec2 focus;
uniform mat3 basis;
uniform vec4 table;
vec2 spot;
out vec4 outColor;
float gap(vec2 centre,float under){
 vec2 a=abs(spot-centre)-size*.5+vec2(1.81+under);
 return max(0.,length(max(a,0.))+min(0.,max(a.x,a.y))-1.81);
}
void main(){
 vec3 n=basis[2];
 vec3 ray=vec3(uv*projection.xy*.5,-focus.x);
 vec3 relativeEye=vec3(-projection.zw,focus.x-focus.y);
 float len=(dot(relativeEye,n)+4.41)/max(.001,-dot(ray,n));
 spot=(transpose(basis)*(ray*len+relativeEye)).xy;
 float a=exp(-gap(vec2(.12,-.67),.36)*1.67)*.871;
 float b=exp(-gap(vec2(.48,-1.27),.689)*.583)*.622;
 float c=exp(-gap(vec2(.475,-2.735),.042)*.365)*.414;
 float d=exp(-gap(vec2(.571,-3.82),.212)*.31)*.176;
 float fade=(1.-(1.-a)*(1.-b)*(1.-c)*(1.-d))*shade.x*(1.-smoothstep(6.,17.,gap(vec2(.15,-.83),.06)));
 if(table.x<.5){
  outColor=vec4(vec3(.134,.024,.002)*shade.y*fade,fade);
  return;
 }
 float edge=table.y-spot.y;
 float px=max(.01,fwidth(edge));
 float coverage=smoothstep(-px*.43,px*.52,edge);
 float spread=clamp(1.7*length((uv-vec2(-.59,.66))*vec2(.293,.353)),.0,1.3);
 vec3 paper=mix(vec3(1.,.492,.211),vec3(1.,.338,.12),smoothstep(.0,.965,spread));
 float shadeLevel=clamp((uv.x-.5*uv.y)*.323+.4,0.,1.);
 paper=mix(paper,vec3(.923,.221,.039),shadeLevel*shadeLevel*.816);
 vec2 p=floor(spot*33.);
 vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
 h+=dot(h,h.yzx+33.33);
 float lint=fract((h.x+h.y)*h.z);
 float dark=table.z*(.32+.34*smoothstep(-12.,5.,edge));
 float rim=(.15+.1*dark)*exp(-4.22*abs(edge-.185));
 float lip=exp(-11.*max(0.,edge))*.72;
 paper=mix(paper,vec3(.291,.079,.016),lip);
 paper=mix(paper,vec3(1.,.839,.55),rim);
 paper*=1.-dark*exp(-max(0.,edge)*.0875);
 paper+=(lint-.5)*table.w;
 vec3 tint=vec3(.134,.024,.002)*shade.y;
 outColor=vec4(mix(paper,tint,fade)*coverage,coverage);
}`;var O=o=>o.match(/../g).map(r=>{let e=parseInt(r,16)/255;return e>.04045?((e+.055)/1.055)**2.4:e/12.92}),B=z.flatMap(([o,r])=>[...O(o),r]),Q=z.flatMap(([o,r,e,m])=>[e,m]),E=([o,r,e,m])=>[o+e/2,-r-m/2,e/2,m/2],Z=o=>new Promise(r=>setTimeout(r,o));function D(o,r={}){let e=o.getContext("webgl2",{alpha:!0,antialias:!0,stencil:!1,depth:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!e)throw Error("WebGL 2 unavailable");let m=e.getExtension("KHR_parallel_shader_compile"),T=(l,s)=>{let a=e.createShader(s);return e.shaderSource(a,l),e.compileShader(a),a},L=async(l,s)=>{let a=e.createProgram(),d=T(l,e.VERTEX_SHADER),c=T(s,e.FRAGMENT_SHADER);if(e.attachShader(a,d),e.attachShader(a,c),e.linkProgram(a),m)for(;!e.getProgramParameter(a,m.COMPLETION_STATUS_KHR)&&!e.isContextLost();)await Z(8);if(!e.getProgramParameter(a,e.LINK_STATUS)){let n=e.getProgramInfoLog(a)+`
`+e.getShaderInfoLog(d)+`
`+e.getShaderInfoLog(c);throw Error(n)}e.deleteShader(d),e.deleteShader(c);let v={};for(let n=0,h=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);n<h;n++){let p=e.getActiveUniform(a,n),f=p.name.replace("[0]",""),t=e.getUniformLocation(a,p.name);v[f]=p.type===e.FLOAT_MAT3?i=>e.uniformMatrix3fv(t,!1,i):p.type===e.FLOAT_VEC4?i=>e.uniform4fv(t,i):p.type===e.FLOAT_VEC3?i=>e.uniform3fv(t,i):p.type===e.FLOAT_VEC2?i=>e.uniform2fv(t,i):i=>e.uniform1f(t,i)}return{prog:a,set:n=>{e.useProgram(a);for(let h in n)v[h]?.(n[h])}}},H=Promise.all([L(R,F),L(M,U)]),x=new Map,G=l=>{let s=P(new Uint8Array(l)),a=new Uint32Array(s.buffer,s.byteOffset,2),[d,c]=a,v=8+d*16;if(v+c*6!==s.length)throw Error("Bad console data");let g=(t,i)=>{let u=e.createBuffer();return e.bindBuffer(t,u),e.bufferData(t,i,e.STATIC_DRAW),u},n=e.createVertexArray();e.bindVertexArray(n);let h=g(e.ARRAY_BUFFER,s.subarray(8,v)),p=g(e.ELEMENT_ARRAY_BUFFER,s.subarray(v)),f=(t,i,u,_,y)=>{e.enableVertexAttribArray(t),e.vertexAttribPointer(t,i,u,_,16,y)};return f(0,3,e.UNSIGNED_SHORT,!1,0),f(1,2,e.UNSIGNED_BYTE,!1,6),f(2,3,e.BYTE,!0,8),f(3,4,e.UNSIGNED_BYTE,!0,12),e.bindVertexArray(null),{vao:n,shape:h,index:p,total:c*3}};async function Y(l){if(!x.has(l)){let f=fetch(r.base+l+".bin",{cache:"force-cache"}).then(async t=>{if(!t.ok)throw Error("Console unavailable");return G(await t.arrayBuffer())}).catch(t=>{throw x.delete(l),t});x.set(l,f)}let[s,[a,d]]=await Promise.all([x.get(l),H]),c=C[l],{wheel:[v,g,n]}=c,h=null;function p(f){let{w:t,h:i,position:u,angles:_,light:y,keys:K,spin:A,progress:W,grade:X=[.82,1,1,1],shadow:J=[.856,1],colors:w={}}=f;(t!==o.width||i!==o.height)&&(o.width=t,o.height=i),e.viewport(0,0,t,i),e.enable(e.DEPTH_TEST),e.depthMask(!0),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.disable(e.CULL_FACE);let S={size:c.size,...u};e.disable(e.DEPTH_TEST),d.set({...S,shade:J,table:f.table||[0,0,0,0]}),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.cullFace(e.BACK);let k=B;if(Object.keys(w).length){k=B.slice();for(let j of Object.keys(w))k.splice(+j*4,3,...O(w[j]))}a.set({...S,seat:E(c.bank),plate:E(c.display),timer:E(c.counter),wheel:[v,-g,n],press:K,light:y,rotor:[Math.cos(A),Math.sin(A)],time:W,paint:k,alloy:Q,grade:X}),e.bindVertexArray(s.vao),e.drawElements(e.TRIANGLES,s.total,e.UNSIGNED_SHORT,0),e.bindVertexArray(null)}return p}return{load:Y,gl:e}}var N,b,V,q;self.onmessage=async({data:o})=>{try{N||(b=new OffscreenCanvas(4,4),N=D(b,{base:o.base}),b.addEventListener("webglcontextlost",()=>self.postMessage({problem:"Потерян контекст пульта"}))),q!==o.id&&(V=await N.load(o.id),q=o.id),V(o.frame);let r=b.transferToImageBitmap();self.postMessage({bitmap:r},[r])}catch(r){self.postMessage({problem:String(r.message||r)})}};
