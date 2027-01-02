import{a as P}from"./module-HTOO23TQ.js";import{a as S}from"./module-2P5XKEEM.js";var _=`#version 300 es
precision highp float;
uniform mat3 basis;
uniform vec4 frame;
uniform vec4 optic;    // principal distance, dolly, centre of spill, live hover
uniform vec4 lamp;     // power, face, accent, mounting light
uniform vec4 surface;  // wall, slat contrast, falloff, rib width
uniform vec4 metal;    // display mist, metal, grain, edge warmth
uniform vec4 shape;    // extent half-width, height, depth, wall depth
uniform vec2 size;
uniform sampler2D field;
uniform vec4 accent;
float sq(float t){return t*t;}
float sat(float t){return clamp(t,0.,1.);}
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec3 exposed(vec3 c){
 float d=hash(gl_FragCoord.xy)-.5;
 c+=d*metal.z*(.013+.011*dot(c,vec3(.28,.65,.07)));
 return clamp(c,0.,1.);
}
vec4 fluence(vec2 p){
 vec2 uv=vec2(.5)+vec2(p.x,-p.y)/size;
 float amount=1.-smoothstep(.404,.497,max(abs(uv.x-.5),abs(uv.y-.5)));
 vec4 t=texture(field,uv);
 return vec4(t.rg*amount,(t.b-.5)*2.5*amount,t.a*amount);
}
vec3 colAt(){
 return mix(vec3(1.,.959,.887),accent.rgb,lamp.z);
}
vec3 director(){return transpose(basis)*vec3(0.,0.,optic.x);}
`,U=`#version 300 es
precision highp float;
out vec2 screen;
void main(){
 screen=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(screen,.99999,1.);
}`,F=_+`
in vec2 screen;
out vec4 outPixel;
float crown(float x){
 return .57*smoothstep(.031,.115,x)+.236*smoothstep(.081,.194,x)+.194*sin(3.1415926*x);
}
void main(){
 vec2 raw=(screen-frame.zw)/frame.xy;
 vec3 v=transpose(basis)*vec3(raw,-optic.x);
 vec3 eye=director()-vec3(0.,0.,optic.y);
 vec3 base=eye+v*((-shape.w-eye.z)/v.z);
 float pitch=surface.w;
 float x=(base.x+2.35)/pitch;
 float f=clamp(fwidth(x),.008,.645);
 float penumbra=smoothstep(.116,.534,f);
 float phase=fract(x);
 float relief=(1.-penumbra)*crown(.5-abs(phase-.5));
 vec3 p=base+v*(relief*1.14/v.z);
 float slat=(p.x+2.35)/pitch;
 float slot=fract(slat);
 float part=floor(slat);
 float local=.5-abs(slot-.5);
 float curve=crown(local);
 float delta=max(.025,.39*f);
 float grade=(crown(min(.5,local+delta))-crown(max(0.,local-delta)))/(delta*2.);
 float nx=-grade*sign(.5-slot)*1.14/pitch;
 float r=inversesqrt(1.+nx*nx);
 float normalX=nx*r,normalZ=r;
 float reduction=1.-penumbra;
 float shade=.373+.627*curve;
 float ripples=1.+(hash(vec2(part,.25))-.5)*.084;
 vec4 g=fluence(p.xy);
 float shadow=smoothstep(.0,.7,g.w);
 float inFront=smoothstep(.0,.9,g.w);
 float grazing=normalZ+normalX*g.z;
 float rake=mix(1.,max(.06,grazing),reduction);
 vec2 l=vec2(g.x,g.y)*sqrt(rake);
 vec3 radiant=colAt()*(l.x*1.225)+vec3(1.,.911,.809)*l.y;
 vec3 lift=radiant*lamp.w*lamp.x*(.728+.272*sqrt(max(.026,rake)));
 float left=exp(-sq((p.x+251.)/243.)-sq((p.y-84.)/175.));
 float right=exp(-sq((p.x-306.)/216.)-sq((p.y+15.)/231.));
 vec3 sky=vec3(.024,.027,.035)+vec3(.036,.039,.043)*exp(-sq(p.y/204.));
 float gradx=.883-.417*normalX*reduction;
 vec3 cold=vec3(.118,.179,.275)*left*gradx;
 vec3 warm=vec3(.249,.082,.029)*right*(1.71-gradx);
 vec3 bounce=(warm+cold+sky)*surface.x;
 float diffuse=mix(.926,shade,surface.y*reduction);
 float grain=.946+.124*noise(p.xy*1.14);
 vec3 scene=bounce*(1.-shadow*.379)+lift*(1.-inFront*.215);
 scene*=diffuse*grain*ripples;
 vec2 ruv=vec2((p.x+29.)/162.,(p.y+69.)/221.);
 vec2 gap=abs(fract(ruv)-.5)*vec2(162.,221.);
 float dm=min(gap.x,gap.y);
 scene*=mix(.911,1.,smoothstep(.0,.631,dm));
 // A broad diffuser behind the face and a tighter bloom in the camera.
 vec2 projected=eye.xy-v.xy*(eye.z/v.z);
 vec4 halo=fluence(projected);
 vec3 haze=colAt()*halo.x+vec3(1.,.929,.874)*halo.y;
 vec3 bloom=mix(vec3(1.,.945,.902),colAt(),1.-smoothstep(-230.,-220.,projected.x));
 scene+=(haze*.174+bloom*.212*pow(halo.a,.638))*lamp.x*metal.x;
 vec3 edge=vec3(.937,.789,.599)*(1.-smoothstep(.017,.086,abs(local-.091)))*sat(.64+.58*normalX);
 scene+=edge*radiant*reduction*.086*lamp.w*lamp.x;
 float vignette=exp(-sq(raw.x/703.)*surface.z-sq(raw.y/476.)*surface.z);
 scene=mix(vec3(.021,.022,.028),scene,.113+.887*vignette);
 outPixel=vec4(exposed(scene),1.);
}`,Q=_.slice(0,_.indexOf("float sq("))+`
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 label;
out vec3 local;
out vec3 norm;
flat out vec2 id;
out vec2 image;
void main(){
 vec3 p=position*shape.xyz;
 vec3 r=basis*(p+vec3(0.,0.,optic.y));
 float focal=1.-r.z/optic.x;
 vec2 at=r.xy*frame.xy+frame.zw*focal;
 gl_Position=vec4(at,-r.z*.00093,focal);
 local=p;
 norm=normal;
 id=label;
 image=r.xy/focal;
}`,I=_+`
in vec3 local;
in vec3 norm;
flat in vec2 id;
in vec2 image;
out vec4 outPixel;
float panel(vec3 r,vec3 target,vec2 span,vec2 blur){
 vec3 d=normalize(target);
 vec3 x=normalize(cross(d,vec3(.067,1.,.045)));
 vec3 y=cross(d,x);
 vec2 pt=abs(vec2(dot(r,x),dot(r,y)));
 vec2 a=1.-smoothstep(span-blur,span+blur,pt);
 return a.x*a.y*smoothstep(.137,.56,dot(r,d));
}
void main(){
 float glyphId=id.y,kind=id.x;
 float at=1.-step(.5,glyphId);
 vec3 n=normalize(norm);
 vec3 v=normalize(director()-vec3(0.,0.,optic.y)-local);
 float facing=max(.001,dot(n,v));
 vec3 ray=reflect(-v,n);
 float fr=pow(1.-facing,3.8);
 vec3 white=vec3(1.,.979,.948);
 vec3 paint=mix(white,colAt(),at);
 float power=lamp.x;
 vec2 front=local.xy-v.xy*(local.z/max(.008,v.z));
 vec4 direct=fluence(front);
 vec3 haze=colAt()*direct.r+vec3(1.,.934,.885)*direct.g;
 vec3 light=vec3(.9,.936,1.);
 float stock=noise(vec2(local.x+local.y,local.z*71.));
 float trace=hash(local.xy*33.+local.z);
 float height=clamp(1.+local.z/shape.w,0.,1.);
 float warmMask=smoothstep(-280.,380.,local.x);
 float edge=panel(ray,vec3(-.72,.23,.74),vec2(.22,.62),vec2(.18,.226));
 float strip=panel(ray,vec3(-.06,.69,-.27),vec2(.901,.108),vec2(.274,.197));
 float fill=panel(ray,vec3(.74,-.0341,.58),vec2(.164,.574),vec2(.218,.248));
 float lens=panel(ray,vec3(.263,-.837,.291),vec2(.992,.08),vec2(.216,.084));
 vec3 coldKey=vec3(.696,.827,1.);
 vec3 emberKey=mix(vec3(.995,.868,.773),vec3(1.,.325,.124),metal.w);
 vec3 surfaceTint=mix(coldKey,emberKey,warmMask);
 vec3 finish=surfaceTint*(.087+.088*height+.117*fr+.103*max(0.,n.y));
 finish+=coldKey*(edge*.41+strip*.399)+emberKey*(fill*.39+lens*.27);
 finish*=metal.y*(.857+.162*stock+.117*trace);
 vec3 lightBleed=power*paint*(.48*pow(max(0.,height),23.)+.099*pow(1.-height,3.));
 vec3 body=finish+lightBleed;
 if(kind>.5&&kind<2.5){
  float tube=kind<1.5?1.:.84;
  float life=.988+.019*noise(local.xy*.071)+.007*noise(local.xy*.61);
  float reflection=.28+.73*max(.0,n.z);
  vec3 rest=mix(vec3(.137,.125,.11),vec3(.192,.067,.041),at*lamp.z);
  vec3 whiteLight=paint*life*lamp.y*tube;
  whiteLight*=.928+.072*reflection;
  whiteLight*=1.+optic.w*.041;
  whiteLight*=mix(.966,1.036,smoothstep(-72.,57.,local.y));
  body=mix(rest*reflection,whiteLight,power);
  body+=fr*light*.09+max(0.,1.-n.z)*finish*.359;
 }else if(kind>2.5)body=finish*.401;
 float spec=1.-smoothstep(.0,.267,abs(image.x/shape.x+.21*image.y/shape.y-optic.z));
 body+=spec*vec3(.153,.132,.111)*fr*optic.w;
 vec3 hazeColor=paint*pow(direct.a,.622);
 body+=(haze*.181+hazeColor*.153)*power*metal.x*(kind==1.?.048:1.);
 outPixel=vec4(exposed(body),1.);
}`;var O={"@":[136,"M93 100Q82 104 69 104C40 104 23 89 23 62C23 34 41 16 70 16C98 16 116 32 116 56C116 71 112 77 105 77Q100 77 100 71L103 29H83L82 35Q76 27 64 27C46 27 34 42 34 62C34 81 44 92 62 92Q76 92 83 82Q88 94 105 94C125 94 136 80 136 56C136 20 109 -2 70 -2C29 -2 2 24 2 62C2 100 27 123 69 123Q85 123 98 118ZM81 58C81 68 76 75 68 75C60 75 56 70 56 61C56 51 61 45 69 45Q81 45 81 58Z"],o:[87,"M43.5 18C70 18 86 33 86 60C86 86 70 102 43.5 102C17 102 1 86 1 60C1 33 17 18 43.5 18ZM43.5 39C33 39 28 46 28 60C28 74 33 81 43.5 81C54 81 59 74 59 60C59 46 54 39 43.5 39Z"],l:[32,"M2 -5H29V100H2Z"],v:[88,"M0 20H29L45 74L60 20H88L60 100H28Z"],e:[86,"M85 67H28Q29 83 45 83Q56 83 59 75H84Q78 102 44 102C17 102 1 86 1 60C1 34 17 18 43 18C70 18 85 34 85 60ZM28 51H59Q58 37 43 37Q30 37 28 51Z"],n:[86,"M2 20H28V30Q36 18 53 18Q83 18 83 52V100H56V57Q56 41 44 41Q29 41 29 60V100H2Z"],a:[84,"M3 46Q6 18 43 18Q80 18 80 50V81Q80 94 83 100H57L55 92Q48 102 30 102Q1 102 1 78C1 62 11 55 31 52L54 49V47Q54 37 42 37Q31 37 29 46ZM54 64L40 66Q27 68 27 76Q27 84 37 84Q54 84 54 67Z"],y:[87,"M0 20H29L45 71L59 20H87L59 102Q51 128 25 128H8V107H20Q30 107 31 99Z"],O:[107,"M53 -2C87 -2 105 18 105 50C105 82 87 102 53 102C19 102 1 82 1 50C1 18 19 -2 53 -2ZM53 21C37 21 31 32 31 50C31 68 37 79 53 79C69 79 75 68 75 50C75 32 69 21 53 21Z"],L:[85,"M1 0H31V76H84V100H1Z"],V:[109,"M0 0H32L55 71L78 0H109L74 100H35Z"],E:[96,"M1 0H94V23H30V38H88V61H30V77H94V100H1Z"],N:[106,"M1 0H31L76 56V0H105V100H75L30 44V100H1Z"],A:[112,"M0 100L36 0H76L112 100H81L75 81H37L31 100ZM44 59H68L56 22Z"],Y:[108,"M0 0H35L55 36L74 0H108L69 63V100H39V63Z"]},q={"@o":2,ol:3.654,lv:.272,ve:-4.37,en:2.741,na:1.357,ay:-2.057,"@O":2.23,OL:2.824,LV:-17,VE:2.57,EN:4.7,NA:2.26,AY:-16.4};function D({text:a="@olvenay",tracking:o=0,mode:r=""}={}){let e=[],l=a.indexOf("O")>=0,c=0,t=0;for(let f=0;f<a.length;f++){let h=a[f],x=h==="@",[u,y]=O[h],v=l&&x?1.026:1,g=x&&l?-10:0;r==="boot"&&h==="l"&&(u=46,y="M1 -5H28V69Q28 78 39 78H45V100H31Q1 100 1 72Z"),e.push({char:h,d:y,x:+c.toFixed(5),y:g,s:v,width:u}),c+=u*v+(f===a.length-1?0:(q[a.slice(f,f+2)]??3.451)+o)}let i=+c.toFixed(5),s=l?-13:-5,p=l?130:133;function A(f=""){return'<svg xmlns="http://www.w3.org/2000/svg" '+f+' fill="currentColor" fill-rule="evenodd" viewBox="0 '+s+" "+i+" "+p+'">'+e.map(({d:h,x,y:u,s:y},v)=>'<path class="letter l'+v+'" d="'+h+'" transform="translate('+x+" "+u+") scale("+y+')"/>').join("")+"</svg>"}return{width:i,height:p,y0:s,p:e,svg:A}}var z=D({mode:"boot",tracking:3.47}),w=z.width,k=z.height,b=Object.freeze({width:w,height:k,depth:16.87,wall:35.71,extent:[w/2+6,76,45],range:[1184,576]}),ee=z.p.map(a=>a.x+a.width*.5-w*.5);var X=a=>new Promise(o=>setTimeout(o,a));async function B(a){let o=await fetch(a,{credentials:"same-origin"});if(!o.ok)throw Error("Не загружены данные вывески");return S(new Uint8Array(await o.arrayBuffer()))}function G(a,o,r,e=0){let l=new Uint8Array(o*r);for(let c=0;c<r;c++){let t=0,i=e+c*o;for(let s=0;s<o;s++)l[s*r+c]=t=a[i+s]+t&255}return l}function K(a){let[o,r]=new Uint32Array(a.buffer,a.byteOffset,2);if(o>65535||o===0||16+o*12+r*2!==a.length)throw Error("Неверные данные вывески");let e=G(a,o,12,16),l=new Uint16Array(r),c=16+o*12,t=0;for(let i=0;i<r;i++)l[i]=t=t+(a[c+i]|a[c+r+i]<<8)&65535;return{total:r,index:l,vertices:e}}function Y(a){let[o,r]=b.range.map(l=>l/2);if(a.length!==4*o*r)throw Error("Неверный размер карты");let e=new Uint8Array(a.length);for(let l=0;l<4;l++){let c=l*o*r;for(let t=0;t<r;t++){let i=0,s=t*o;for(let p=0;p<o;p++)e[(s+p)*4+l]=i=a[c+s+p]+i&255}}return{w:o,h:r,img:e}}var j={x:-.052,y:.11,z:.031,distance:915,push:0,dx:0,dy:0,power:1,face:.983,color:1,halo:.433,sky:1,rib:.773,fall:1,pitch:10.344,haze:.705,alloy:1,grain:.82,warm:.739,brand:[1,.303,.091,1],sweep:-2,hover:0,depth:1};function Z({w:a,h:o,cx:r,cy:e,span:l},c={}){let t={...j,...c};return{w:a,h:o,basis:P(t.x,t.y,t.z),frame:[2*l/w/a,2*l/w/o,2*(r+t.dx*l)/a-1,1-2*(e+t.dy*l)/o],optic:[t.distance,t.push,t.sweep,t.hover],lamp:[t.power,t.face,t.color,t.halo],surface:[t.sky,t.rib,t.fall,t.pitch],metal:[t.haze,t.alloy,t.grain,t.warm],accent:t.brand,shape:[...b.extent.slice(0,2),b.extent[2]*t.depth,b.wall*t.depth],size:b.range}}async function N(a,o,r={}){let e=a.getContext("webgl2",{alpha:!1,antialias:r.aa!==!1,depth:!0,stencil:!1});if(!e)throw Error("Нет WebGL 2");let l=e.getExtension("KHR_parallel_shader_compile"),c=async(v,g)=>{let n=e.createProgram(),M=[v,g].map((m,E)=>{let d=e.createShader(E?e.FRAGMENT_SHADER:e.VERTEX_SHADER);return e.shaderSource(d,m),e.compileShader(d),e.attachShader(n,d),d});if(e.linkProgram(n),l)for(;!e.getProgramParameter(n,l.COMPLETION_STATUS_KHR)&&!e.isContextLost();)await X(12);if(!e.getProgramParameter(n,e.LINK_STATUS))throw Error([...M.map(m=>e.getShaderInfoLog(m)),e.getProgramInfoLog(n)].join(`
`));M.forEach(m=>e.deleteShader(m)),e.useProgram(n),e.uniform1i(e.getUniformLocation(n,"field"),0);let L=[];for(let m=0,E=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);m<E;m++){let{name:d,type:H}=e.getActiveUniform(n,m),R=e.getUniformLocation(n,d);H===e.FLOAT_MAT3&&L.push(T=>e.uniformMatrix3fv(R,!1,T[d])),H===e.FLOAT_VEC4&&L.push(T=>e.uniform4fv(R,T[d])),H===e.FLOAT_VEC2&&L.push(T=>e.uniform2fv(R,T[d]))}return{pg:n,apply(m){e.useProgram(n);for(let E of L)E(m)}}},[t,i,s,p]=await Promise.all([B(o+"name.bin").then(K),B(o+"light.bin").then(Y),c(U,F),c(Q,I)]),A=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,i.w,i.h,0,e.RGBA,e.UNSIGNED_BYTE,i.img),e.generateMipmap(e.TEXTURE_2D);let f=e.createVertexArray();e.bindVertexArray(f);let h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,t.vertices,e.STATIC_DRAW);let x=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,x),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.index,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.SHORT,!0,12,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.BYTE,!0,12,6),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,2,e.UNSIGNED_BYTE,!1,12,9),e.clearColor(.03,.03,.044,1),e.clearDepth(1),e.disable(e.BLEND);function u(v){let{w:g,h:n}=v;(a.width!==g||a.height!==n)&&(a.width=g,a.height=n),e.viewport(0,0,g,n),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.bindVertexArray(null),s.apply(v),e.drawArrays(e.TRIANGLES,0,3),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.bindVertexArray(f),p.apply(v),e.drawElements(e.TRIANGLES,t.total,e.UNSIGNED_SHORT,0),e.bindVertexArray(null)}function y(){e.deleteTexture(A),e.deleteProgram(s.pg),e.deleteProgram(p.pg),e.deleteBuffer(x),e.deleteBuffer(h),e.deleteVertexArray(f)}return{paint:u,drop:y,gl:e}}var C,V;self.onmessage=async({data:{base:a,frame:o}})=>{try{V||(C=new OffscreenCanvas(2,2),C.addEventListener("webglcontextlost",()=>self.postMessage({problem:"Вывеска потеряла контекст"})),V=await N(C,a)),V.paint(Z(o.crop,o.style));let r=C.transferToImageBitmap();self.postMessage({bitmap:r},[r])}catch(r){self.postMessage({problem:String(r.message||r)})}};
