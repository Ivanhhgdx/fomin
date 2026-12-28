import{f as qe,j as Le,k as pe,l as wt,m as bt,n as yo,o as wo,p as Dt}from"./module-JKQO5R2P.js";import{a as ho}from"./module-EFNMT4CL.js";import{a as xo}from"./module-MY3RMMVI.js";import{a as D}from"./module-7WMRG6KJ.js";import{a as yt}from"./module-2PIKOTZN.js";import{G as De,I as se,J as _e,Ka as xt,L as dt,M as le,N as gt,Na as mo,O as we,P as io,R as so,S as ht,Sa as vo,T as je,U as co,Ua as go,V as Ct,X as qt,Y as lo,Z as It,_ as fo,aa as uo,c as mt,d as vt,ea as Ge,fa as po,ga as be,i as ao,j as ro,ja as Ye,o as He,q as Ie,r as Ee,t as Ze,wa as tt,ya as Be,z as no,za as ze}from"./module-GZ3SCMEQ.js";var Qt=new WeakMap,Fa=16,ot=16,at=3*Fa,Wt=new se,bo=new se,Mo=new se,To=new se,ko=new se,jt=new we,Mt=new Ge;function zo(e){let o=e.attributes.position.array,n=e.index.array,t=Math.ceil(n.length/at),r=Math.ceil(t/ot),a=new Float32Array(t*6),i=new Float32Array(r*6),s=new Ct,c=new Ct;for(let f=0;f<r;f++){c.makeEmpty();for(let p=f*ot;p<Math.min(t,(f+1)*ot);p++){s.makeEmpty();let l=Math.min((p+1)*at,n.length);for(let v=p*at;v<l;v++)s.expandByPoint(Wt.fromArray(o,n[v]*3));s.min.toArray(a,p*6),s.max.toArray(a,p*6+3),c.union(s)}c.min.toArray(i,f*6),c.max.toArray(i,f*6+3)}let u={ids:n,xyz:o,n:t,m:r,bbox:a,coarse:i};return Qt.set(e,u),u}function Lo(e,o,n,t,r,a,i,s){let c=(e[o]-n)*a,u=(e[o+3]-n)*a,f=(e[o+1]-t)*i,p=(e[o+4]-t)*i,l=(e[o+2]-r)*s,v=(e[o+5]-r)*s;return Math.max(0,Math.min(c,u),Math.min(f,p),Math.min(l,v))<=Math.min(1,Math.max(c,u),Math.max(f,p),Math.max(l,v))}function Ca({ids:e,xyz:o,n,m:t,bbox:r,coarse:a},i){let{origin:s,direction:c}=i,u=s.x,f=s.y,p=s.z,l=1/(c.x||1e-14),v=1/(c.y||1e-14),w=1/(c.z||1e-14),m=c.lengthSq();for(let d=0;d<t;d++)if(Lo(a,6*d,u,f,p,l,v,w))for(let g=d*ot;g<Math.min(n,(d+1)*ot);g++){if(!Lo(r,6*g,u,f,p,l,v,w))continue;let H=Math.min(e.length,(g+1)*at);for(let z=g*at;z<H;z+=3)if(Wt.fromArray(o,3*e[z]),bo.fromArray(o,3*e[z+1]),Mo.fromArray(o,3*e[z+2]),i.intersectTriangle(Wt,bo,Mo,!0,To)&&s.distanceToSquared(To)<m)return!0}return!1}function So(e){let o=["main","booth","wingL","wingR","lowerL","lowerR","wires","loom","base"].map(n=>{let{model:t,group:r}=e[n],a=t.geometry;return a.index&&!Qt.has(a)&&zo(a),{model:t,group:r}});return function(t,r){t.at(r-.001,ko);for(let{model:a,group:i}of o){if(!i.visible||!a.geometry.index)continue;let s=Qt.get(a.geometry)??zo(a.geometry);if(jt.copy(a.matrixWorld).invert(),Mt.origin.copy(t.origin).applyMatrix4(jt),Mt.direction.copy(ko).applyMatrix4(jt).sub(Mt.origin),Ca(s,Mt))return!0}return!1}}var fe={natura:{focus:[.5,.5],still:"natura-4",time:4.624,pair:["natura-1","natura-2"]},"natura-v":{focus:[.5,.5],time:4.624,pair:["natura-v-1","natura-v-2"]},gong:{focus:[.5,.493],still:"gong-7",upper:"gong-8",time:8.694,edge:22.87,pair:["gong-2","gong-5"]},byte:{focus:[.5,.5],still:"byte-0",time:1.75,edge:1.876,pair:["byte-2","byte-3"]},syyr:{focus:[.5,.526],time:2.45,edge:5.72,pair:["syyr-5","syyr-4"]},xo:{focus:[.5,.324],time:.33,edge:1.51,pair:["xo-4","xo-5"],trim:[.414,.217,.414,.793]},heritage:{focus:[.5,.496],still:"heritage-8",time:.638,edge:1.61,pair:["heritage-1","heritage-2"]}},Tt=(e,o=!1)=>o&&fe[e]?.upper||fe[e]?.still;function Ue(e,o=!1){let n=Tt(e,o);return n?"./frame/"+n+".webp":"./stills/"+e+"-sm.webp"}function Qe(e){return"./stills/"+e+".webp"}var Ot=e=>({value:e}),Vo=()=>[new se,new se];function Ho(){return{rim:Ot(new le(1.076,1.64,.925,1)),edgeColor:Ot(Vo()),links:Ot(Vo())}}function qa(e){let o=Math.max(0,e.x-.021),n=Math.max(0,e.y-.022),t=Math.max(0,e.z-.025),r=.2126*o+.7152*n+.0722*t,a=1/(.156+1.463*r);return e.set(Math.max(.02*r,o*1.35-r*.35),Math.max(.02*r,n*1.35-r*.35),Math.max(.02*r,t*1.35-r*.35)),e.multiplyScalar(a)}function Ao(e,o,n){return e.copy(o[n]).multiplyScalar(3.43),e.add(o[2]).add(o[3]).multiplyScalar(1/5.43),qa(e)}var We=new se;function Po(e,o,n,t){let r=n?.stills[o];r&&(We.fromArray(r,3*t).multiplyScalar(.69/255),We.multiply(We),We.x+=.021,We.y+=.022,We.z+=.025,e.lerp(We,.582))}function Bo(e,o,n,t,r,a){let i=e.lights,s=o.uniforms.bounce.value,c=fe[n];if(t&&c.pair){let v=t>0?0:2,w=v+1;Po(s[v],c.pair[0],r,v),Po(s[w],c.pair[1],r,w)}let u=i.edgeColor.value,f=i.links.value,p=[e.left,e.right],l=1-a*.781;for(let v=0;v<2;v++)Ao(u[v],s,v).multiplyScalar(l),Ao(f[v],p[v].uniforms.bounce.value,1-v).multiplyScalar(1-a*.54)}var Nt=`
uniform vec3 edgeColor[2];
uniform vec3 links[2];
uniform vec4 rim;
uniform float slotSide;
vec3 ambient(vec2 xy){
 // wx and wy run from -1 to 1 in the rectangular opening.
 float surround=step(.51,abs(slotSide));
 float right=step(0.,slotSide);
 vec3 crossbeam=mix(edgeColor[0],edgeColor[1],right);
 float vertical=1.-.41*smoothstep(.35,1.3,abs(xy.y));
 vec3 adjacent=mix(links[0],links[1],sat(.5+.664*xy.x));
 vec3 tint=mix(adjacent*.65,crossbeam,surround);
 return tint*vertical;
}
`,Ro=`
vec3 spill(vec3 p,vec3 n,float f,float rough,float ao,vec3 base,vec2 dimensions){
 vec2 axis=p.xy*2./dimensions;
 float inner=abs(slotSide)>.51?-sign(slotSide)*p.x:abs(p.x);
 float value=dimensions.x*.5-inner;
 float innerLip=exp(-abs(value+1.4)*.343);
 float edge=exp(-abs(value+5.276)*.753);
 float gradient=exp(-max(0.,value)*.126);
 float strength=smoothstep(-39.,-3.,p.z);
 float profile=.166+.39*max(0.,sign(p.x)*-n.x)+.31*f;
 vec3 tint=ambient(axis);
 float shine=(.153+.11*f)*rim.y;
 float shade=dot(base,vec3(.2126,.7152,.0722));
 float bounce=.022+shade*.429;
 float radiance=(innerLip*profile*.377+edge*shine+gradient*bounce)*strength;
 return tint*ao*radiance*rim.x;
}
`,Uo=`
vec3 neighboring(vec2 plane,vec3 n,vec2 reflection){
 float reach=abs(slotSide)>.51?-sign(slotSide)*plane.x:abs(plane.x);
 float mask=smoothstep(.701,1.079,reach);
 float u=reach-.985+.048*abs(reflection.x)-.029*plane.y;
 float ghost=exp(-sq(u*23.))*.044+exp(-sq(u*11.))*.033;
 float falloff=smoothstep(.061,.793,1.-abs(plane.y));
 vec3 light=ambient(plane);
 return light*(ghost+mask*.074)*(.53+.47*falloff)*rim.z;
}
`;function Fo(){let o=new Uint8Array(262144),n=127,t=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);for(let i=0;i<256*256;i++){let s=i*4;o[s]=t()*256,o[s+1]=t()*256,o[s+2]=t()*256,o[s+3]=0}let r=(i,s,c)=>{let u=4*((Math.round(s)&255)*256+(Math.round(i)&255))+3;o[u]=Math.max(o[u],Math.round(c*255))};for(let i=0;i<1243;i++){let s=t()*256,c=t()*256,u=t()**2*.79;if(r(s,c,u),i<171){let f=t()*6.283185307,p=2+Math.floor(43*t()**4);for(let l=0;l<p;l++)r(s+l*Math.cos(f),c+l*Math.sin(f),u*(1-l/p)*.91),f+=(t()-.5)*.021}}let a=new Ye(o,256,256,Ze,Ee);return a.generateMipmaps=!0,a.minFilter=Ie,a.magFilter=He,a.wrapS=a.wrapT=ao,a.needsUpdate=!0,a}var Co=`
uniform vec4 lamps;
uniform vec4 lens;
uniform sampler2D finishMap;
// Intersect the reflected ray with the softbox planes, matching the lights in Cycles.
// The width of each filtered reflection increases with distance and micro-roughness.
float panel(vec3 p,vec3 dir,vec3 source,vec3 aim,vec2 dimensions,float r){
 vec3 n=normalize(aim-source);
 vec3 x=normalize(cross(abs(n.y)>.992?vec3(0.,0.,1.):vec3(0.,1.,0.),n));
 vec3 y=cross(n,x);
 float facing=-dot(n,dir);
 vec3 offset=p-source;
 float t=dot(offset,n)/max(.08,facing);
 vec3 hit=offset+t*dir;
 vec2 st=vec2(dot(hit,x),dot(hit,y));
 float blur=.57+max(t,0.)*(.009+.689*r*r);
 float energy=min(1.,dimensions.x/(blur*.72))*min(1.,dimensions.y/(blur*.72));
 vec2 mask=1.-smoothstep(-blur,blur,abs(st)-dimensions*.5);
 return mask.x*mask.y*energy*smoothstep(.04,.31,facing)*smoothstep(0.,7.,t);
}
vec3 bay(vec3 p,vec3 dir,float r){
 float cold=panel(p,dir,vec3(-111.,94.,105.),vec3(0.,0.,-12.),vec2(68.,139.),r)*1.13;
 cold+=panel(p,dir,vec3(-167.,29.,60.),vec3(-32.,-13.,-10.),vec2(11.,119.),r)*4.91;
 cold+=panel(p,dir,vec3(3.,112.,-33.),vec3(0.,13.,-1.),vec2(232.,18.),r)*5.38;
 float tube=panel(p,dir,vec3(61.,89.,136.),vec3(24.,17.,0.),vec2(92.,14.),r)*2.172;
 float low=panel(p,dir,vec3(-39.,-69.,76.),vec3(0.,-31.,-14.),vec2(139.,37.),r)*.795;
 float gold=panel(p,dir,vec3(174.,55.,43.),vec3(48.,-16.,0.),vec2(41.,106.),r)*4.18;
 vec3 c=key*(cold+low*vec3(.817,.879,1.))+vec3(1.,.959,.912)*tube+warm*gold;
 float rim=pow4(sat(dot(dir,normalize(vec3(-.69,.506,.122)))));
 c+=vec3(.602,.728,.846)*rim;
 c+=key*(.016+.088*pow4(max(dir.y,0.)));
 return c;
}`;var Ia=`
varying vec2 vUV;
void main(){
 vUV=uv;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Da=`
varying vec2 vUV;
uniform vec4 displayTime;
uniform float gain;
float segment(vec2 p,vec2 span){
 vec2 a=abs(p);
 return max(max(a.x-span.x,a.y-span.y),a.x+a.y-span.x-span.y+.042);
}
float digit(vec2 p,int n){
 int flags[10]=int[10](63,6,91,79,102,109,125,7,127,111);
 int k=flags[clamp(n,0,9)];
 float outD=1.;
 if((k & 1)!=0)outD=min(outD,segment(p-vec2(0.,.715),vec2(.269,.084)));
 if((k & 2)!=0)outD=min(outD,segment(p-vec2(.306,.36),vec2(.081,.302)));
 if((k & 4)!=0)outD=min(outD,segment(p-vec2(.306,-.36),vec2(.081,.302)));
 if((k & 8)!=0)outD=min(outD,segment(p-vec2(0.,-.715),vec2(.269,.084)));
 if((k & 16)!=0)outD=min(outD,segment(p-vec2(-.306,-.36),vec2(.081,.302)));
 if((k & 32)!=0)outD=min(outD,segment(p-vec2(-.306,.36),vec2(.081,.302)));
 if((k & 64)!=0)outD=min(outD,segment(p,vec2(.269,.084)));
 return outD;
}
void main(){
 vec2 uv=vec2(vUV.x*10.135-.05,(vUV.y-.5)*1.97);
 float width=clamp(.65*max(fwidth(uv.x),fwidth(uv.y)),.015,.335);
 int pair=clamp(int(uv.x/2.664),0,3);
 float x=uv.x-2.664*float(pair);
 int num=int(displayTime[pair]+.5);
 float d;
 if(x>=2.&&pair<3){
  d=length(vec2(x-2.339,abs(uv.y)-.356))-.098;
 }else{
  int n=x<1.?num/10:num%10;
  d=digit(vec2(x-(x<1.?.5:1.5),uv.y),n);
 }
 float halo=exp(-max(0.,d)*11.8);
 float light=1.-smoothstep(-width,width,d);
 float m=(halo*.296+light*.967)*gain;
 gl_FragColor=vec4(vec3(.992,.198,.038)*m,1.);
}`;function qo(e){if(!e)return null;let o=new Be(e.w,e.h),n={displayTime:{value:new le(0,0,0,0)},gain:{value:1}},t=new ze({vertexShader:Ia,fragmentShader:Da,uniforms:n,transparent:!0,blending:vt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),r=new be(o,t);r.applyMatrix4(new we().fromArray(e.m)),r.renderOrder=2;let a=-1,i=0;function s(c=0,u=25,f=1){if(n.gain.value=f,c===a&&i===u)return;a=c,i=u;let p=Math.floor(c/u);n.displayTime.value.set(Math.floor(p/3600)%24,Math.floor(p/60)%60,p%60,c%u)}return{mesh:r,uniforms:n,set:s}}var Et=e=>Uint8Array.from(atob(e),o=>o.charCodeAt(0));async function Io(){let e=await fetch("./room/signal.json");if(!e.ok)throw Error("Missing signal data");let o=await e.json();for(let n of Object.values(o.tracks))n.vu=Et(n.vu),n.light=Et(n.light);for(let n in o.stills)o.stills[n]=Et(o.stills[n]);return o}function Do(e,o,n=0,t=1){if(!o)return;let r=o.length/12,a=Math.min(r-1,Math.floor(n)),i=Math.min(r-1,a+1),s=n-a,c=(1-s)*t/255,u=s*t/255;for(let f=0;f<4;f++){let p=a*12+f*3,l=i*12+f*3,v=o[p]*c+o[l]*u,w=o[p+1]*c+o[l+1]*u,m=o[p+2]*c+o[l+2]*u;e.bounce.value[f].set(.021+v*v,.022+w*w,.025+m*m)}}function Fe(e,o,n,t=1){e&&Do(o.uniforms,e.stills[n],0,t)}function jo(e,o,n,t=0,r=1,a=!0,i=a){let s=o.uniforms;s.running.value=r;let c=e?.tracks[n],u=c?.fps??30,f=Math.max(0,t),p=Math.min(c?c.frames-1:1/0,Math.floor(f*u+1e-4));if(o.clock?.set(p,u,r),!c){s.level.value.set(0,0);return}let l=Math.min(c.vu.length/2-1,f*e.meterHz),v=Math.floor(l)*2,w=Math.min(v+2,c.vu.length-2),m=l-v*.5,d=c.vu,g=a?r/255:0;s.level.value.set((d[v]*(1-m)+d[w]*m)*g,(d[v+1]*(1-m)+d[w+1]*m)*g),i?Do(s,c.light,f*e.lightHz,r):Fe(e,o,n,r)}var kt=`
uniform sampler2D photo;
uniform sampler2D signalMap;
uniform sampler2D cutIn;
uniform sampler2D cutOut;
uniform float layoutMode;
uniform vec4 framelines;
uniform float mixTo;
uniform vec2 cropA;
uniform vec2 cropB;
uniform vec2 centerA;
uniform vec2 centerB;
vec3 splitLight(sampler2D t,vec2 uv,float s) {
 vec2 disp=vec2(s,0.);
 vec3 c=texture2D(t,uv).rgb;
 if(s>.0007)c.rb=vec2(texture2D(t,uv+disp).r,texture2D(t,uv-disp).b);
 return c;
}
vec3 exposedFrame(vec2 uv,float offset) {
 vec3 c=vec3(0);
 if(mixTo<.99999)c=splitLight(photo,(uv-.5)*cropA+centerA,offset);
 if(mixTo>.00001)c=mix(c,splitLight(signalMap,(uv-.5)*cropB+centerB,offset),mixTo);
 return c;
}
vec3 broadcast(vec2 uv,float offset){
 float width=abs(layoutMode);
 if(width<.001)return exposedFrame(uv,offset);
 bool vertical=layoutMode>0.;
 float t=vertical?uv.x:(1.-uv.y);
 float left=.5*(1.-width);
 float right=1.-left;
 float d=abs(t-.5)-.5*width;
 vec2 p=uv;
 float aa=max(fwidth(t),.00065);
 vec3 c;
 if(d<0.){
  float remapped=(t-left)/width;
  if(vertical)p.x=remapped;else p.y=1.-remapped;
  c=splitLight(photo,p,offset*.86);
  if(mixTo>.00001)c=mix(c,splitLight(signalMap,p,offset*.72),mixTo);
 }else{
  float remapped=t<.5?t/left:(t-right)/left;
  if(vertical){p.x=remapped;p.y=.5+(p.y-.5)*width/left;}
  else{p.y=1.-remapped;p.x=.5+(p.x-.5)*width/left;}
  vec2 section=t<.5?framelines.xy:framelines.zw;
  p=(p-.5)*section.x+vec2(.5,section.y);
  vec3 flank=t<.5?texture2D(cutIn,p).rgb:texture2D(cutOut,p).rgb;
  float low=dot(flank,vec3(.21,.72,.07));
  c=mix(flank,vec3(low),.183)*(.617+.132*smoothstep(.04,.31,d));
 }
 float gap=smoothstep(.0012-aa*.5,.00245+aa*.5,abs(d));
 return c*(.035+.965*gap);
}
`;function Qo(e,o,n){let t=n.image,r=t.videoWidth||t.naturalWidth||t.width,a=t.videoHeight||t.naturalHeight||t.height,i=r/a/(e/o);return i<.447?i:i>2.21?-1/i:0}var Wo=`
const vec4 softA=vec4(-157.,84.,34.,11.25);
const vec4 softB=vec4(114.,52.,5.2,43.);
const vec4 radiometry=vec4(.551,4.14,-.329,.228);
vec2 rotateCard(vec2 xy,float slope){
 vec2 a=normalize(vec2(1.,slope));
 return vec2(dot(xy,a),dot(xy,vec2(-a.y,a.x)));
}
vec3 glassReflection(vec3 r,vec2 p,vec3 c,vec4 coating){
 float fres=1.-abs(dot(normalize(vN),normalize(cameraPosition-vWorld)));
 float deep=pow4(1.-min(1.,abs(r.z)));
 vec2 hit=vWorld.xy+r.xy*(237.-vWorld.z)/max(.15,r.z);
 // The edge of the moulded cover glass rolls more quickly than the tube.
 vec2 curve=p*p*p*p*p;
 hit+=curve*31.+p*p.yx*p.yx*8.;
 hit.x+=20.*pow4(p.y)*p.x*.77;
 hit.y+=20.*pow4(p.x)*p.y;
 hit+=(coating.rg-.5)*.81;
 float light=dot(c,vec3(.2126,.7152,.0722));
 vec2 p1=rotateCard(hit-softA.xy,radiometry.z);
 vec2 p2=rotateCard(hit-softB.xy,.177);
 float blur=radiometry.y;
 float box=rect(p1,softA.zw,blur,1.35);
 float wall=rect(p1,softA.zw+vec2(.6,1.8),blur*3.1,2.4);
 float tube=rect(p1+vec2(-.3,softA.w*.71),vec2(softA.z*.957,softA.w*.133),blur*.51,.51);
 float ledge=rect(p1+vec2(0.,-softA.w*.268),vec2(softA.z*.967,softA.w*.197),blur*.641,.76);
 float ghost=rect(p1+vec2(1.47,-2.523),softA.zw+vec2(.0,.617),blur*.92,.725);
 float feather=.624+.376*smoothstep(-1.,1.,-p1.x/softA.z);
 // An unlit separator in the panel, faint on frosted diffusers.
 float mask=1.-.443*rect(p1+vec2(softA.z*.496,0.),vec2(.624,softA.w),blur*.49,.14);
 float emitted=((box*.416+tube*.467+ledge*.321)*mask+wall*.208+ghost*.164)*feather;
 vec3 wash=vec3(.896,.943,1.)*emitted;
 float amber=rect(p2,softB.zw,blur*1.314,1.8);
 amber+=.264*rect(p2-vec2(2.162,-2.3),softB.zw,blur*4.3,2.331);
 wash+=vec3(1.,.693,.486)*amber*radiometry.w;
 wash*=radiometry.x*(.45+1.927*(.14+fres*2.7+.66*deep));
 float outer=max(abs(p.x),abs(p.y));
 float side=step(.51,abs(slotSide));
 wash*=.158+.842*smoothstep(.37,.914,outer);
 wash*=1.-side*(.161+.551*(1.-smoothstep(.691,.941,outer)));
 wash*=mix(1.,.61,light);
 return wash;
}
vec3 glassEdge(vec2 p,float signedDist,vec2 eye,float aa){
 // A thin warm internal reflection follows the turned edge of the mould.
 float radius=abs(signedDist);
 float bright=pow4(sat(.69*p.y-.27*p.x+.17));
 float roll=pow4(p.x)*sat(p.x)*pow4(p.y);
 float pos=.475+.165*eye.x+.131*eye.y;
 float bead=exp(-sq((radius-pos)/(aa*.497+.093)));
 float line=exp(-sq((radius-pos*.43)/(.061+aa*.425)));
 float flare=exp(-radius*.921);
 vec3 rimLight=mix(vec3(.39,.562,.691),vec3(.923,.447,.174),smoothstep(.39,1.,p.x));
 float turn=.211+.289*bright+.142*roll;
 vec3 rim=bead*turn*rimLight;
 rim+=line*(.107+.311*bright)*room;
 rim+=vec3(.246,.293,.386)*flare*bright*.372;
 return rim*.436;
}
`;var Pe=`
#define sat(x) clamp(x,0.,1.)
float sq(float x){return x*x;}
float pow4(float x){return sq(sq(x));}
float hash12(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 uv) {
 vec2 b=floor(uv), f=fract(uv);f=f*f*(3.-2.*f);
 return mix(mix(hash12(b),hash12(b+vec2(1,0)),f.x),
   mix(hash12(b+vec2(0,1)),hash12(b+1.),f.x),f.y);
}
float sdfBox(vec2 p,vec2 size,float r){
 vec2 q=abs(p)-size+r;
 return min(max(q.x,q.y),0.)+length(max(q,0.))-r;
}
float rect(vec2 p,vec2 size,float blur,float r){
 return 1.-smoothstep(-blur,blur,sdfBox(p,size,r));
}
vec3 exposed(vec3 c){
 c=max(c,vec3(0));
 // Slight toe with a long shoulder for chrome, clearcoat and practical lights.
 return pow(1.-exp2(-c*1.72),vec3(.4545));
}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`,Oo=`
attribute vec4 baked;
attribute float surface;
uniform vec3 pigment[48];
uniform vec4 params[48];
varying vec3 vWorld;
varying vec3 vN;
varying vec3 vLocal;
varying vec2 vUV;
varying vec4 vAO;
varying vec3 vBase;
varying vec4 vP;
void main(){
 int m=int(surface+.5);
 vN=normalize(mat3(modelMatrix)*normal);
 vWorld=(modelMatrix*vec4(position,1.)).xyz;
 vLocal=position;vAO=baked;vUV=uv;
 vBase=pigment[m];vP=params[m];
 gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}`,No=Pe+`
varying vec3 vWorld;
varying vec3 vLocal;
varying vec2 vUV;
varying vec3 vN;
varying vec4 vAO;
varying vec3 vBase;
varying vec4 vP;
uniform sampler2D gi;
uniform float gainGI;
uniform vec3 key;
uniform vec3 warm;
uniform vec3 bounce[4];
uniform vec2 level;
uniform float time;
uniform float tone;
uniform float signPower;
uniform float standX;
uniform float amount;
uniform float tally;
uniform vec3 size;
uniform vec3 tint;
uniform float shell;
uniform float running;
`+Co+Nt+Ro+`
vec3 reflectors(vec3 p,vec3 dir,float rough) {
 vec2 uv=dir.xy+.0013*p.xy;
 float b=rough*rough*.83+.002;
 // Long softboxes are reflected by different bevels on each side.
 float left=rect(uv+vec2(.773,-.205),vec2(.071,.384),b,.019);
 float right=rect(uv-vec2(.72,.152),vec2(.043,.521),b,.032);
 float high=rect(uv-vec2(-.106,.738),vec2(.694,.081),b,.016);
 float low=rect(uv-vec2(-.24,-.787),vec2(.396,.029),b,.012);
 float hemisphere=smoothstep(-.17,.9,dir.y);
 vec3 s=vec3(.042,.049,.058)*hemisphere;
 s+=key*(high*2.7+left*2.03+low*.8);
 s+=warm*(right*2.89+left*.42);
 float wall=pow4(sat(dot(dir,normalize(vec3(-.6,.6,-.21)))));
 s+=wall*vec3(.345,.406,.467);
 s+=key*(.016+.135*pow4(max(uv.y,0.)));
 return s;
}
void main() {
 vec3 p=vWorld;
 vec3 N=normalize(vN);
 vec3 view=normalize(cameraPosition-p);
 float ao=clamp(vAO.r*.61+vAO.g*.39,.018,1.);
 float sky=vAO.b;
 float metal=vP.y;
 float rough=vP.x;
 float ndv=max(.001,dot(N,view));
 float mats=vP.w;
 vec3 albedo=vBase*tint;
 vec3 V=reflect(-view,N);
 vec2 st=vLocal.xy+vLocal.z*vec2(.314,.413);
 vec4 finish=texture2D(finishMap,st*.07973);
 float grain=finish.r-.5;
 float trace=texture2D(finishMap,st*.01677).a;
 float patina=(finish.a*.335+trace*.29+max(0.,grain-.33)*.39)*lens.y;
 float print=smoothstep(.71,.91,abs(N.z))*(.2+.8*pow4(ndv));
 rough=sat(rough+grain*.115+patina*.27);
 float streak=0.;
 if(mats>.8&&mats<1.6){
  streak=noise2(vec2(vLocal.x*.132+vLocal.z*.21,(vLocal.y+vLocal.z*.022)*87.))-.5;
  rough=clamp(rough+streak*.165,.04,1.);
 }
 vec3 L=normalize(vec3(-.53,.81,.41));
 vec3 R=normalize(vec3(.83,.51,-.14));
 vec3 backKey=normalize(vec3(-.49,.78,-.59));
 vec3 lamp=key*(.59*sat(dot(N,L))+.13*sat(dot(N,backKey)))*sky;
 lamp+=warm*(.73*sat(dot(N,R)))*sky;
 lamp+=vec3(.044,.045,.053)*ao+key*.054*sat(N.z)*ao;
 vec3 irradiance=vec3(0);
 if(gainGI>.0) {
  vec3 packedLight=texture2D(gi,vUV).rgb;
  vec3 f=packedLight*packedLight;
  irradiance=2.4*f/max(vec3(.056),1.-f);
 }
 lamp=mix(lamp,lamp*(.67-.331*lamps.y)+irradiance*(.238+.127*lamps.y),gainGI);
 lamp*=mix(1.,.817+ao*.193,lamps.y);
 vec3 diffuse=lamp*albedo*(1.-metal*.62);
 vec3 f0=mix(vec3(.035),albedo,metal);
 vec3 F=f0+(1.-f0)*pow4(1.-ndv)*(1.-rough*.72);
 vec3 studio=reflectors(p,V,rough);
 if(lamps.x>0.)studio=mix(studio,bay(p,V,rough),lamps.x);
 vec3 spec=studio*F*(.145+.855*ao)*(.82-rough*.507)*lamps.z;
 spec+=key*pow4(sat(dot(normalize(vec3(-.413,.414,.234)),V)))*.087*ao;
 float fresnel=pow4(1.-ndv);
 spec+=key*(fresnel*.333+.004)*ao*sky*lamps.w;
 vec3 screen=vec3(0);
 if(size.x>0.){
  float lip=sdfBox(vLocal.xy,size.xy*.5,size.z);
  float gl=min(1.,exp(-max(0.,lip)*.406))*smoothstep(-.54,1.,vLocal.z);
  vec2 axis=vLocal.xy/size.xy*2.;
  vec3 h=mix(bounce[0],bounce[1],sat(.5+.5*axis.x));
  vec3 v=mix(bounce[3],bounce[2],sat(.5+.5*axis.y));
  vec3 spill=mix(h,v,smoothstep(-.19,.19,abs(axis.y)-abs(axis.x)));
  screen=spill*gl*(.077+.18*(1.-sat(N.z)))*ao;
  float tallyDistance=length((abs(vLocal.xy)-vec2(0.,size.y*.5+4.29))*vec2(.33,1.));
  screen+=vec3(1.,.049,.011)*.108*exp(-tallyDistance*.87)*tally*step(.0,vLocal.y);
 }
 vec3 c=diffuse+spec+screen;
 if(size.x>0.)c+=spill(vLocal,N,fresnel,rough,ao,albedo,size.xy);
 if(size.x< -2.7&&abs(vLocal.y+65.47)<.1){
  if(p.y< -66.){
   vec2 toStand=vec2(abs(p.x)-standX,p.z+53.81);
   vec2 side=vec2(dot(toStand,vec2(.970296,.241922)),dot(toStand,vec2(-.241922,.970296))+15.);
   float foot=1.-smoothstep(-2.,10.,sdfBox(side,vec2(33.58,20.86),1.2));
   float shadow=1.-smoothstep(1.7,3.8,max(abs(abs(side.x)-30.854),abs(abs(side.y-1.)-7.)));
   float centre=1.-smoothstep(-1.,6.,sdfBox(vec2(p.x,p.z+14.2),vec2(33.78,17.),1.3));
   c*=.468*(1.-centre*.812)*(1.-foot*.724)*(1.-shadow*.968);
  }else{
  vec2 loc=vec2(abs(p.x)-146.06,p.z-50.24);
  vec2 footprint=vec2(dot(loc,vec2(.864,.505)),dot(loc,vec2(-.505,.864))+22.);
  float occlusion=1.-smoothstep(-2.,12.,sdfBox(footprint,vec2(26.,23.),1.8));
  vec2 d=vec2(abs(p.x)-90.85,p.z-12.);
  vec2 foot=vec2(dot(d,vec2(.887,.462)),dot(d,vec2(-.462,.887))+14.);
  float rack=1.-smoothstep(-2.,8.,sdfBox(foot,vec2(33.,15.),1.8));
  float plate=1.-smoothstep(-.4,6.,sdfBox(vec2(p.x,p.z+14.2),vec2(53.3,17.4),1.2));
  float contact=1.-smoothstep(2.7,4.4,length(abs(foot)-vec2(27.4,10.48)));
  c*=.53*(1.-occlusion*.876)*(1.-plate*.79)*(1.-rack*.745)*(1.-contact*.965);
   float portL=min(length((p.xz-vec2(-56.088,12.681))*vec2(.526,.741)),length(p.xz-vec2(-117.16,46.75)));
   float portR=min(length((p.xz-vec2(109.511,39.66))*vec2(.454,.82)),length(p.xz-vec2(47.51,10.1)));
   c*=.186+.814*smoothstep(1.15,3.526,min(portL,portR));
  }
 }
 c+=f0*(.011+.017*max(0.,N.y))*ao*min(irradiance,vec3(5));
 if(mats>1.8&&mats<2.8) {
  vec2 uv=vLocal.xy*6.45;
  float grille=length(fract(uv+vec2(.5*mod(floor(uv.y),2.),0.))-.5);
  float amt=1.-smoothstep(.21,.62,max(fwidth(uv.x),fwidth(uv.y)));
  c*=mix(.53,.052+.971*smoothstep(.22,.41,grille),amt);
 }
 // Tally lamps on the preview bus follow a finger or cursor to programme.
 if(size.x>0.){
  float top=vLocal.y-size.y*.5;
  float lampPos=length(vec2(max(0.,abs(vLocal.x)-3.36)*.667,top-4.237));
  float lit=step(2.84,vLocal.z)*step(abs(vLocal.x),4.082)*(1.-smoothstep(.212,.416,abs(top-4.236)));
  c+=vec3(1.,.092,.009)*tally*(1.726*lit+.118*exp(-lampPos*.764));
  float rail=smoothstep(.57,.987,abs(N.y)+.178*N.z)*(.84+.16*grain);
  float cornice=exp(-abs(top-4.695)*2.12)*smoothstep(.13,2.4,vLocal.z);
  c+=mix(vec3(.542,.716,1.),vec3(1.,.61,.338),smoothstep(-52.,76.,vWorld.x))*.331*rail*cornice*ao*rim.w;
 }
 if(vP.z>0.) {
  float strength=1.;
  if(vP.z>1.7) {
   strength=.65+.35*running;
   if(size.x>0.&&vLocal.y>size.y*.5)strength*=tally;
   if(size.x< -1.5&&size.x> -2.5&&vLocal.x>13.&&vLocal.y>29.&&vLocal.y<31.){
    float index=floor((vLocal.x-14.16)/.737+.5);
    strength*=mix(.006,1.,smoothstep(-.09,.028,level.x-(index+.51)/8.));
    c*=mix(.085,1.,strength);
   }
   if(vLocal.x>17.99&&vLocal.x<28.27&&vLocal.y< -29.&&size.x>80.){
    float bar=vLocal.y> -35.465?level.x:level.y;
    float position=(floor((vLocal.x-18.48)/.663+.5)+.575)/15.;
    strength*=mix(.005,1.,smoothstep(-.047,.012,bar-position));
    c*=mix(.2,1.,strength);
   }
  }
  if(vP.z>.91&&vP.z<1.02){
   float base=smoothstep(-50.,34.,vLocal.y);
   c+=albedo*(.46+.76*base)*signPower*(.905+.095*ao);
  }else c+=albedo*vP.z*strength;
 }
 c*=(1.+grain*.132+streak*.147);
 c+=vec3(.204,.216,.224)*patina*(.08+.68*print)*ao*sat(.28+lamp.g);
 vec3 result=exposed(c*tone);
 result=max(vec3(.0),result*(1.+lens.x)-lens.x*.35);
 gl_FragColor=vec4(result*amount,1.);
}`,Eo=`
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vN;
uniform float transport;
void main(){
 vUv=uv;
 vN=normalize(mat3(modelMatrix)*normal);
 vec3 projected=vec3(position.xy,mix(position.z,3.625,transport));
 vWorld=(modelMatrix*vec4(projected,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}`,Zo=Pe+`
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vN;
uniform vec2 size;
uniform float radius;
uniform float time;
uniform float hold;
uniform float startup;
uniform float gain;
uniform float shift;
uniform float hover;
uniform float transport;
uniform vec3 room;
uniform float aberration;
uniform sampler2D grit;
`+kt+Nt+Uo+Wo+`
void main(){
 vec2 uv=vUv,xy=(uv-.5)*size;
 float dist=sdfBox(xy,size*.5,radius);
 float aa=max(fwidth(dist),.009);
 if(dist>aa)discard;
 vec2 plane=uv*2.-1.;
 float rr=dot(plane,plane);
 vec2 warped=mix(.5+plane*.5*(.972+.031*rr),uv,transport);
 float edgeBeam=abs(plane.y);
 float aperture=hold>.999?1.:1.-smoothstep(hold-.17,hold+.09,edgeBeam);
 if(shift>.0001){
  float flutter=(noise2(vec2(floor(time*72.),uv.y*82.))-.5);
  warped.x+=shift*.0086*flutter;
  warped.y+=shift*.018*sin(uv.y*6.28+.5);
 }
 float aberr=aberration*(1.-transport);
 vec3 color=broadcast(warped,aberr+.004*shift);
 if(transport>=.9999){gl_FragColor=vec4(color,1.);return;}
 float vignette=1.-.19*pow(rr,1.46);
 float y=uv.y*460.;
 float scan=sin(y*6.283185307)*.056*(1.-smoothstep(.3,.88,fwidth(y)));
 float pause=fract(uv.y+time*.185);
 float sweep=1.+.037*exp(-sq((pause-.13)*12.));
 float edge=smoothstep(-2.127,-.11,dist);
 float grid=cos(uv.x*size.x*47.)*.023*(1.-smoothstep(.18,.56,fwidth(uv.x)*size.x*6.));
 float beam=(1.-sat(sq(.72-plane.y)*30.))*.22;
 vec3 ray=normalize(vWorld-cameraPosition);
 vec3 N=normalize(vN);
 vec3 r=reflect(ray,N);
 vec2 e=r.xy;
 // Convex CRT reflections. Several individual fluorescent tubes share one fixture.
 float fres=pow4(1.-max(0.,dot(N,-ray)));

 vec3 glint=vec3(0);
 vec2 copy=e+vec2(.28,-.158);
 copy.y-=copy.x*.04;
 float fixture=rect(copy,vec2(.127,.017),.012,.003)*.056;
 fixture+=rect(copy+vec2(0.,.019),vec2(.128,.012),.006,.002)*.021;
 fixture+=rect(e+vec2(-.394,-.46),vec2(.033,.57),.028,.002)*.042;
 // Along the glass, interior scatter and tiny dust particles catch moving reflections.
 vec4 coating=texture2D(grit,uv*size*.03427);
 vec2 ghost=normalize(r+vec3(.03,0.,0.)).xy;
 float windowA=rect(ghost+vec2(.191,-.338),vec2(.219,.025),.029,.018);
 float windowB=rect(e+vec2(.273,-.312),vec2(.137,.005),.019,.005);
 float bounceCard=rect(e-vec2(.291,.093),vec2(.016,.271),.052,.008);
 float barnDoor=smoothstep(.35,.8,-plane.x+.17*plane.y);
 vec2 softboxUV=plane+vec2(.95,-.862)+r.xy*vec2(.17,.18);
 softboxUV.x+=.51*softboxUV.y;
 glint+=room*rect(softboxUV,vec2(.115,.286),.113,.09)*.15;
 float bounce=rect(plane+vec2(.12,.991),vec2(.541,.087),.088,.041);
 glint+=room*bounce*.065;
 float rx=(.116*windowA+.09*windowB+.054*bounceCard)*.946;
 glint+=room*(rx+.014+.103*pow4(max(0.,plane.y))*(.2+.65*barnDoor)+.13*fres+fixture+beam*.021);
 glint+=vec3(.815,.434,.19)*.089*pow4(sat(plane.x))*sat(plane.y+.32);
 glint=glint*.312+glassReflection(r,plane,color,coating);
 float dust=coating.a*.837;
 glint+=room*(.24*glint+.032+.31*rx)*dust;
 glint+=(coating.r-.5)*.021*(.44+rx);
 vec2 axis=vUv-.5;axis.y*=size.y/size.x;
 float striation=cos(113.64*axis.x)*cos(93.7*axis.y);
 glint+=vec3(.006,.011,.012)*(.27+.51*striation)*edge;
 float tune=shift*(.14+.27*hash12(floor(vec2(uv.x*541.,uv.y*281.))+floor(time*53.)));
 color=mix(color,vec3(tune*.796,tune*.82,tune*.863),shift*.386);
 vec3 tube=pow(max(color,vec3(0)),vec3(1.055))*(1.042+scan+grid)*vignette*sweep;
 tube+=vec3(.016,.022,.026);
 tube*=1.-edge*.62;
 tube*=gain*(1.+hover*.15)*aperture;
 if(startup<1.){
  // The horizontal deflection locks first. The vertical yoke
  // opens a fraction later, leaving a warm phosphor afterglow.
  vec3 steady=tube;
  float span=smoothstep(.017,.308,startup);
  float scanH=smoothstep(.197,.869,startup);
  float ramp=1.-smoothstep(.72,1.26,abs(plane.x)/(.004+1.061*span));
  float slope=edgeBeam/(.021+1.061*scanH);
  float on=smoothstep(0.,.099,startup);
  float d=abs(edgeBeam-scanH*1.072);
  float spread=max(.006,1.8*aa/size.y);
  float hot=.756*exp(-sq(d/(spread+.013*scanH)))+.235*exp(-sq(d/.064))+.063*exp(-sq(d/.199));
  tube=tube*ramp*(1.-smoothstep(.884,1.14,slope))*on;
  tube+=vec3(1.,.823,.58)*hot*ramp*on*(1.-smoothstep(.236,.863,startup));
  tube=mix(tube,steady,smoothstep(.718,1.,startup));
 }
 tube+=glint*1.04+neighboring(plane,N,e)+glassEdge(plane,dist,e,aa);
 tube+=room*(.055+.064*shift)*shift*exp(-sq(plane.y/(.031+.24*hold)));
 tube+=room*(.036*hover*edge);
 vec3 result=mix(tube,color,transport);
 result*=1.-smoothstep(-aa,aa,dist);
 gl_FragColor=vec4(result,1.);
}`,rt=`
varying vec2 vUv;
void main(){
 vUv=uv;gl_Position=vec4(position.xy,.99999,1.);
}`,wr=Pe+`
varying vec2 vUv;
uniform float time;
uniform float aspect;
uniform vec2 angle;
uniform float intensity;
uniform vec3 back;
uniform vec3 side;
void main(){
 vec2 p=(vUv-.5)*vec2(aspect,1.)+angle;
 float n=noise2(p*4.2+time*.01);
 n+=.45*noise2(p*10.4-time*.015);
 n+=.16*noise2(p*18.1-time*.009);
 float v=exp(-dot(p-vec2(-.12,.13),p-vec2(-.12,.13))*2.43);
 vec3 wall=vec3(.035,.038,.045)+back*v*(.75+.25*n)*intensity;
 float stage=exp(-sq((p.y+.008)*4.))*exp(-sq((p.x-.65)*1.44));
 wall+=side*stage*.48*intensity;
 gl_FragColor=vec4(wall,1.);
}`,_o=Pe+`
uniform sampler2D beauty;
uniform vec2 resolution;
uniform float time;
uniform float bloom;
uniform float grain;
uniform float travel;
uniform float focus;
uniform vec4 cropScene;
uniform float curtain;
varying vec2 vUv;
void main(){
 vec2 uv=vUv,q=uv*2.-1.,px=1./resolution;
 vec4 border=vec4(uv,vec2(1.)-uv)-cropScene;
 if(any(lessThan(border,vec4(0.)))){
  gl_FragColor=vec4(0.);
  return;
 }
 float r2=dot(q,q);
 vec2 disp=q*(.492+.36*r2)*px;
 // A crop splits fragment quads. Use the actual full-resolution level at the edge,
 // as neighbours outside the aperture can no longer supply screen derivatives.
 vec4 baseSample=textureLod(beauty,uv,0.);
 vec3 c=baseSample.rgb;
 if(focus>.01){
  float iris=1.-baseSample.a;
  float r=log2(max(1.,iris*resolution.y*.0072));
  c=mix(c,textureLod(beauty,uv,r).rgb,smoothstep(.046,.36,iris));
 }
 if(travel<.99999)c.rb=mix(c.rb,vec2(texture2D(beauty,uv-disp).r,texture2D(beauty,uv+disp).b),1.-travel);
 // Wide glow is kept below white. Clamp before the fine dither.
 vec3 gl=textureLod(beauty,uv,3.8).rgb;
 vec3 med=textureLod(beauty,uv,5.1).rgb;
 vec3 wide=textureLod(beauty,uv,6.3).rgb;
 vec3 average=gl*.2+med*.36+wide*.44;
 vec3 fog=(average*.087+average*average*.287)*bloom*(1.-travel);
 c=1.-(1.-c)*(1.-fog);
 c=c*(1.-.178*pow(r2,1.3)*(1.-travel));
 float d=(hash12(gl_FragCoord.xy+floor(time*18.))-.5);
 c+=vec3(d)*grain*(.47+lum(c)*.72)*(1.-travel);
 gl_FragColor=vec4(c,1.)*curtain;
}`;var zt=(...e)=>new se(...e),Xe=(...e)=>new De(...e),Go="./room/",y=e=>({value:e}),nt=e=>zt(...e),ja=e=>new ht("#"+e);async function Yo(e){let o=await fetch(e);if(!o.ok)throw Error("No scenery data");return o}function Qa(e,o){let{offset:n,len:t,n:r,tri:a,lo:i,extent:s}=e,c=yt(new Uint8Array(o,n,t)),u=new uo,f=new Uint16Array(c.buffer,c.byteOffset,3*r),p=new Float32Array(3*r);for(let m=0;m<f.length;m++)p[m]=i[m%3]+s[m%3]*f[m]/65535;u.setAttribute("position",new qt(p,3)),u.setAttribute("normal",new lo(new Int8Array(c.buffer,c.byteOffset+r*6,r*3),3,!0)),u.setAttribute("surface",new It(c.subarray(r*9,r*10),1,!1)),u.setAttribute("baked",new It(c.subarray(r*10,r*14),4,!0)),e.atlas&&u.setAttribute("uv",new fo(new Uint16Array(c.buffer,c.byteOffset+r*14,r*2),2,!0));let l=c.slice(r*(e.atlas?18:14)),v=r<65536?Uint16Array:Uint32Array,w=new v(l.buffer,l.byteOffset,3*a);u.setIndex(new qt(w,1)),u.computeBoundingSphere(),e.geom=u;for(let m of e.pending||[])m.geometry=u;e.pending=null}async function Xo(e,o,n=Go+"spools.json"){let{materials:t,parts:r}=await(await Yo(n)).json(),a=Array.from({length:48},(f,p)=>t[p]||t[0]),i={pigment:y(a.map(f=>ja(f.color))),params:y(a.map(f=>new le(f.rough,f.metal,f.emit,f.texture))),...o},s=Object.fromEntries(r.map(f=>[f.name,Object.assign(f,{palette:i})])),c=new Map;async function u(f){let p=await(await Yo(Go+f+".bin")).arrayBuffer();for(let l of r)l.spool===f&&!l.geom&&Qa(l,p)}return s.load=f=>{let p=new Set(f.filter(Boolean).map(l=>s[l].spool));for(let l of p)c.has(l)||c.set(l,u(l).catch(v=>{throw c.delete(l),v}));return Promise.all(Array.from(p,l=>c.get(l)))},await Promise.all([s.load(e),document.fonts.load("600 22px Onest","Fomin Монтаж"),document.fonts.load('500 20px "JetBrains Mono"',"00:01 ADD")]),s}function de(e,{spill:o=[.2,.26,.27],lit:n=1,tally:t=0,power:r=1,tint:a=[1,1,1],illuminated:i=0}={}){let s=new so,c=e.displays[0];s.name=e.name;let u={...e.palette,slotSide:y(0),size:y(c?zt(c.w,c.h,c.r):zt(e.name==="speaker"?-2:e.name==="floor"?-3:-1,0,0)),gi:y(null),gainGI:y(i),bounce:y([nt(o),nt(o),nt(o),nt(o)]),level:y(Xe(.57,.53)),running:y(n),tally:y(t),amount:y(r),tint:y(nt(a))},f=new ze({vertexShader:Oo,fragmentShader:No,uniforms:u}),p=new be(e.geom,f);e.geom||(e.pending??=[]).push(p),s.add(p),e.marks.length&&(e.printing||(e.printing=Wa(e)),s.add(e.printing.clone()));let l=qo(e.marks.find(v=>v.clock));return l&&s.add(l.mesh),{group:s,material:f,model:p,uniforms:u,clock:l}}function Wa(e){let o=e.marks,n=1024,t=88,r=document.createElement("canvas"),a=Math.ceil(o.length/3);r.width=n,r.height=t*a;let i=r.getContext("2d",{alpha:!0}),s=o.map(({m:p,w:l,h:v,body:w,face:m,weight:d,color:g,light:H},z)=>{let B=z%3*340+9,V=Math.floor(z/3)*t+11;i.save(),i.fillStyle=g||(H?"#ffc297":"#b8bab6"),i.textAlign="center",i.textBaseline="middle",i.font=(d||580)+' 62px "'+(m==="mono"?"JetBrains Mono":"Onest")+'", sans-serif';let L=i.measureText(w),ae=L.actualBoundingBoxAscent+L.actualBoundingBoxDescent;i.translate(B+324/2,V+63/2),i.scale(324/(L.width+5),63*.84/Math.max(28,ae)),i.fillText(w,0,(L.actualBoundingBoxAscent-L.actualBoundingBoxDescent)*.5),i.restore();let U=new Be(l,v);U.applyMatrix4(new we().fromArray(p)),U.deleteAttribute("normal");let b=U.attributes.uv;for(let R=0;R<4;R++)b.setXY(R,(B+b.getX(R)*324)/r.width,1-(V+(1-b.getY(R))*63)/r.height);return U}),c=new tt(r);c.colorSpace=no,c.anisotropy=4;let u=new po({map:c,transparent:!0,depthWrite:!1,alphaTest:.016,opacity:.87,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),f=xo(s.filter((p,l)=>!o[l].clock));for(let p of s)p.dispose();return new be(f,u)}function Oe({w:e,h:o,m:n,r:t,curve:r},a,i,s={}){let c=new Be(e,o,44,28),u=c.attributes.position;for(let m=0;m<u.count;m++){let d=u.getX(m)*2/e,g=u.getY(m)*2/o,H=r*(1-d*d*.702-g*g*.527);u.setZ(m,H)}c.computeVertexNormals();let f={size:y(Xe(e,o)),radius:y(t),photo:y(a),signalMap:y(a),mixTo:y(0),cropA:y(Xe(1,1)),cropB:y(Xe(1,1)),centerA:y(Xe(.5,.5)),centerB:y(Xe(.5,.5)),time:i,hold:y(1),startup:y(1),gain:y(s.gain??1),shift:y(0),hover:y(0),transport:y(0),grit:y(s.grit??null),layoutMode:y(0),framelines:y(new le(1,.5,1,.5)),cutIn:y(a),cutOut:y(a),room:y(zt(.85,.91,1)),aberration:y(86e-5)},p=new ze({vertexShader:Eo,fragmentShader:Zo,uniforms:f}),l=new be(c,p);l.applyMatrix4(new we().fromArray(n));function v(m,d=!1,g=[.5,.5]){let H=d?f.signalMap:f.photo,z=d?f.cropB:f.cropA,P=d?f.centerB:f.centerA,h=m.image,B=(h.videoWidth||h.naturalWidth||h.width)/(h.videoHeight||h.naturalHeight||h.height)/(e/o),V=Math.min(1,1/B),L=Math.min(1,B);z.value.set(V,L),P.value.set(V*.5+(1-V)*g[0],L*.5+(1-L)*(1-g[1])),H.value=m}v(a,!1,s.focus);function w(m,d,g=[1,.5,1,.5]){f.framelines.value.set(...g),f.layoutMode.value=m&&d?Qo(e,o,f.photo.value):0,f.cutIn.value=m||f.photo.value,f.cutOut.value=d||f.photo.value}return{mesh:l,uniforms:f,tune:v,triptych:w,w:e,h:o,r:t,curve:r}}async function Ko(e){let o=new Image;o.decoding="async",o.src=e,await o.decode();let n=new dt(o);return n.anisotropy=4,n.needsUpdate=!0,n}function Zt(e){let o=new Set,n=new Set,t=new Set;e.traverse(r=>{r.geometry&&t.add(r.geometry),r.material&&n.add(r.material)});for(let r of n){if(r.map&&o.add(r.map),r.uniforms)for(let a of Object.values(r.uniforms))a.value?.isTexture&&o.add(a.value);r.dispose()}o.forEach(r=>r.dispose()),t.forEach(r=>r.dispose())}async function Jo(e="./room/backlight.bin",o=384,n=168){let t=await fetch(e);if(!t.ok)throw Error("Missing diffuser field");let r=yt(new Uint8Array(await t.arrayBuffer()));if(r.byteLength!==4*o*n)throw Error("Lamp texture format");let a=new Uint8Array(r.length);for(let s=0;s<4;s++){let c=s*o*n;for(let u=0;u<n;u++){let f=0;for(let p=0;p<o;p++)f=f+r[c++]&255,a[4*(u*o+p)+s]=f}}let i=new Ye(a,o,n,Ze,Ee);return i.wrapS=i.wrapT=ro,i.minFilter=i.magFilter=He,i.needsUpdate=!0,i}var $o=Pe+`
uniform vec4 opal;
uniform vec4 returns;
uniform vec4 bracket;
uniform float signPower;
uniform sampler2D letters;
vec3 milk(){return mix(vec3(1.,.992,.981),vec3(1.,.94,.845),opal.z);}
vec3 monogram(){return mix(milk(),vec3(1.,.332,.079),opal.y);}
vec4 flux(vec2 pos){
 vec2 uv=vec2(pos.x,-pos.y)/vec2(768.,336.);
 float cut=1.-smoothstep(.404,.494,max(abs(uv.x),abs(uv.y)));
 vec4 E=texture(letters,uv+.5);
 return vec4(E.xy,(E.z-.5)*2.5,E.w)*cut;
}
vec3 haze(vec4 q){
 return monogram()*q.x+milk()*q.y;
}
`,ea=$o+`
varying vec2 vUv;
uniform float time;
uniform float aspect;
uniform float intensity;
uniform vec3 back;
uniform vec3 side;
uniform mat3 direction;
uniform mat4 signCoordinates;
uniform vec4 surfaces;
uniform vec4 radiance;
float crown(float x){
 return .57*smoothstep(.021,.119,x)+.236*smoothstep(.081,.194,x)+.194*sin(3.1415926*x);
}
void main(){
 vec2 uv=(vUv-.5)*vec2(aspect,1.);
 vec3 dir=direction*vec3(uv*.767728,-1.);
 vec3 v=mat3(signCoordinates)*dir;
 vec3 eye=(signCoordinates*vec4(cameraPosition,1.)).xyz;
 vec3 base=eye-v*((bracket.x+eye.z)/v.z);
 float pitch=surfaces.w;
 float x=(base.x+2.35)/pitch;
 float f=clamp(fwidth(x),.008,.645);
 float penumbra=smoothstep(.17,.61,f);
 float relief=(1.-penumbra)*crown(.5-abs(fract(x)-.5));
 vec3 p=base+v*(relief*bracket.y/v.z);
 float slat=(p.x+2.35)/pitch;
 float slot=fract(slat);
 float part=floor(slat);
 float local=.5-abs(slot-.5);
 float curve=crown(local);
 float delta=max(.025,.39*f);
 float grade=(crown(min(.5,local+delta))-crown(max(0.,local-delta)))/(delta*2.);
 float nx=-grade*sign(.5-slot)*1.69/pitch;
 float norm=inversesqrt(1.+nx*nx);
 float normalX=nx*norm;
 float reduction=1.-penumbra;
 float shade=.298+.702*curve;
 float ripples=1.+(hash12(vec2(part,.25))-.5)*.084;
 vec4 q=flux(p.xy);
 float shadow=smoothstep(.0,.7,q.w);
 float grazing=norm+normalX*q.z;
 float rake=mix(1.,max(.046,grazing),reduction);
 vec3 light=haze(q)*sqrt(rake);
 vec3 lift=light*radiance.y*signPower*(.798+.202*sqrt(max(.026,rake)));
 float left=exp(-sq((p.x+151.)/201.)-sq((p.y+32.)/129.));
 float right=exp(-sq((p.x-227.)/131.)-sq((p.y+84.)/126.));
 float fog=noise2(p.xy*.0157+time*.003)*.17+.945;
 vec3 sky=vec3(.014,.019,.032)+vec3(.041,.045,.046)*exp(-sq(p.y/204.));
 float gradx=.883-.498*normalX*reduction;
 vec3 cold=back*left*gradx;
 vec3 warm=side*right*(1.73-gradx);
 vec3 bounce=(warm+cold+sky)*surfaces.x;
 float diffuse=mix(.926,shade,surfaces.y*reduction);
 float grain=.946+.124*noise2(p.xy*.617);
 vec3 scene=bounce*(1.-shadow*radiance.x)*fog+lift*(1.-shadow*.168);
 scene*=diffuse*grain*ripples;
 vec2 ruv=vec2((p.x+29.)/162.,(p.y+69.)/221.);
 vec2 gap=abs(fract(ruv)-.5)*vec2(162.,221.);
 scene*=mix(.911,1.,smoothstep(.0,.631,min(gap.x,gap.y)));
 vec2 projected=eye.xy-v.xy*(eye.z/v.z);
 vec4 halo=flux(projected);
 vec3 bloom=mix(monogram(),milk(),smoothstep(-156.,-143.,projected.x));
 scene+=(haze(halo)*.146+bloom*.198*pow(halo.a,.638))*signPower*radiance.z;
 float edge=1.-smoothstep(.017,.086,abs(local-.091));
 scene+=vec3(.937,.789,.599)*edge*sat(.64+.58*normalX)*lift*reduction*.086;
 float vignette=exp(-sq(uv.x)*surfaces.z-sq(uv.y)*surfaces.z);
 scene=mix(vec3(.021,.022,.028),scene,.113+.887*vignette);
 gl_FragColor=vec4(scene*intensity,1.);
}`,ta=`
attribute vec4 baked;
attribute float surface;
uniform vec4 bracket;
uniform vec4 params[48];
uniform mat4 signCoordinates;
varying vec3 local;
varying vec3 norm;
varying vec3 pos;
varying float lamp;
varying float occlusion;
void main(){
 local=position;
 // Let the anchor plates meet the slats at every aspect ratio.
 if(local.z< -6.425)local.z=mix(-6.425,-bracket.x,(-local.z-6.425)/6.7);
 pos=(modelMatrix*vec4(local,1.)).xyz;
 norm=normalize(transpose(mat3(viewMatrix))*normalMatrix*normal);
 occlusion=dot(baked.rg,vec2(.55,.45));
 lamp=params[int(surface+.5)].z;
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,oa=$o+`
varying vec3 local;
varying vec3 norm;
varying vec3 pos;
varying float lamp;
varying float occlusion;
uniform mat4 signCoordinates;
float panel(vec3 r,vec3 target,vec2 span,vec2 blur){
 vec3 d=normalize(target);
 vec3 x=normalize(cross(d,vec3(.067,1.,.045)));
 vec3 y=cross(d,x);
 vec2 pt=abs(vec2(dot(r,x),dot(r,y)));
 vec2 a=1.-smoothstep(span-blur,span+blur,pt);
 return a.x*a.y*smoothstep(.137,.56,dot(r,d));
}
void main(){
 float glyph=1.-step(-149.7,local.x);
 vec3 n=normalize(norm);
 vec3 v=normalize(cameraPosition-pos);
 float facing=max(.001,dot(n,v));
 vec3 ray=reflect(-v,n);
 float fr=pow4(1.-facing);
 vec3 paint=mix(milk(),monogram(),glyph);
 float power=signPower;
 vec3 rel=mat3(signCoordinates)*v;
 vec2 front=local.xy-rel.xy*(local.z/max(.0001,rel.z));
 vec4 direct=flux(front);
 float stock=noise2(vec2((local.x+local.y)*.86,local.z*71.));
 float trace=hash12(local.xy*33.+local.z);
 float height=clamp(1.+local.z/6.361,0.,1.);
 float warmMask=smoothstep(-241.,294.,local.x);
 float edge=panel(ray,vec3(-.72,.23,.74),vec2(.22,.62),vec2(.18,.226));
 float strip=panel(ray,vec3(-.06,.69,-.27),vec2(.901,.108),vec2(.274,.197));
 float fill=panel(ray,vec3(.74,-.0341,.58),vec2(.164,.574),vec2(.218,.248));
 float lens=panel(ray,vec3(.263,-.837,.291),vec2(.992,.08),vec2(.216,.084));
 vec3 coldKey=vec3(.696,.827,1.);
 vec3 emberKey=mix(vec3(.995,.868,.773),vec3(1.,.325,.124),returns.w);
 vec3 surfaceTint=mix(coldKey,emberKey,warmMask);
 vec3 finish=surfaceTint*(.087+.088*height+.117*fr+.103*max(0.,n.y));
 finish+=coldKey*(edge*.41+strip*.399)+emberKey*(fill*.39+lens*.27);
 float ao=mix(.25,1.,occlusion);
 finish*=returns.y*(.857+.162*stock+.117*trace)*ao;
 vec3 lightBleed=power*paint*(.48*pow(height,23.)+.099*pow(1.-height,3.));
 vec3 body=finish+lightBleed;
 if(lamp>.92){
  float inner=smoothstep(-5.96,-.463,local.z);
  float life=.986+.022*noise2(local.xy*.071)+.007*noise2(local.xy*.61);
  float reflection=.267+.74*max(.0,n.z);
  vec3 rest=mix(vec3(.137,.133,.131),vec3(.192,.067,.041),glyph*opal.y);
  vec3 whiteLight=paint*life*opal.x*mix(returns.z,1.,inner);
  whiteLight*=.881+.119*reflection;
  whiteLight*=mix(1.-opal.w,1.+opal.w,smoothstep(-46.,53.,local.y));
  body=mix(rest*reflection,whiteLight,power);
  body+=fr*vec3(.9,.936,1.)*.09+max(0.,1.-n.z)*finish*.359;
 }else if(local.z< -6.23){
  body=finish*.401;
 }
 vec3 hazeColor=paint*pow(direct.a,.622);
 body+=(haze(direct)*.181+hazeColor*.153)*power*returns.x*(lamp>.92?.048:1.);
 gl_FragColor=vec4(body,1.);
}`;var it=(...e)=>new se(...e),Oa=(...e)=>new De(...e);async function aa(e,o={}){let n=new go({canvas:e,alpha:o.alpha??!1,antialias:!1,powerPreference:"high-performance",stencil:!1});n.setClearColor(1184532,1),n.info.autoReset=!1;let t=new je,r=new xt(42,1,.6,1600),a=new je,i=new mo(-1,1,1,-1,.1,10),s=new gt(1,1,{generateMipmaps:!0,minFilter:Ie,magFilter:He,depthBuffer:!0,samples:o.msaa??2}),c=Ho(),u={...c,lamps:y(new le(.881,.962,1.347,.612)),lens:y(new le(.328,.864,0,0)),finishMap:y(Fo()),key:y(it(1.121,1.35,1.711)),warm:y(it(3.073,.711,.248)),tone:y(1.129),signPower:y(.956),standX:y(90.27),time:y(0)},f={signPower:u.signPower,letters:y(null),signCoordinates:y(new we),bracket:y(new le(11,.49,0,0)),opal:y(new le(.995,0,.455,.059)),returns:y(new le(.558,1.085,.711,.89))},p=new ze({vertexShader:rt,fragmentShader:ea,depthTest:!1,depthWrite:!1,uniforms:{...f,time:u.time,aspect:y(1),surfaces:y(new le(.922,.554,.123,9.21)),radiance:y(new le(.62,.152,.196,15)),direction:y(new _e),back:y(it(.098,.193,.385)),side:y(it(.543,.176,.071)),intensity:y(1)}}),l=new Be(2,2),v=new be(l,p);v.frustumCulled=!1,v.renderOrder=-300,t.add(v);let w=new ze({vertexShader:rt,fragmentShader:_o,depthTest:!1,depthWrite:!1,uniforms:{beauty:y(s.texture),curtain:y(1),cropScene:y(new le(0,0,0,0)),resolution:y(Oa(1,1)),focus:y(0),grain:y(.0226),bloom:y(1.192),time:u.time,travel:y(0)}}),m=new be(l,w);m.frustumCulled=!1,a.add(m);let d=pe(e.clientWidth/e.clientHeight),g=o.shots||[d?"natura-v":"natura","heritage","gong"],H=o.outer??!0,z=o.photo||Ko,P={},h={portrait:"portrait",wingL:"tall-L",wingR:"tall-R",lowerL:"low-L",lowerR:"low-R",base:"tall-base",floor:"tall-floor"},B={main:"main",wingL:"wingL",wingR:"wingR",wingLpatch:"wingLpatch",wingRpatch:"wingRpatch",floor:"floor",base:"base"};function V(A){return P[A]??=z("./room/lights/"+A+".webp").catch(()=>null)}function L(A){return A?h:B}o.gi!==!1&&Object.values(L(d)).forEach(V);let[ae,U,b,R,Z,ne,x,j]=await Promise.all([Jo().catch(()=>null),Io().catch(()=>null),Xo(["wing",...o.partial?[d?"portrait":"main"]:["portrait","main"],H?"speaker":""],u),...g.map((A,N)=>z(N?Ue(A,d&&N===2):Qe(A))),...["byte","syyr"].map(A=>z(Ue(A)))]);p.uniforms.letters.value=ae;let k=de(b.sign,{tint:[1,.951,.883]});Object.assign(k.uniforms,f),k.material.vertexShader=ta,k.material.fragmentShader=oa;let C=de(b.main,{spill:[.08,.354,.31],tally:1}),_=de(b.wing,{spill:[.31,.127,.053],power:.95}),Y=de(b.wing,{spill:[.36,.1,.041],power:.91}),K=de(b.portrait,{spill:[.08,.354,.31],tally:.85}),J=de(b.base),me=de(b.patch),Me=de(b.patch),re=de(b.floor),ge=de(b.cables),he=de(b.loom),Te=Oe(b.portrait.displays[0],R,u.time);K.group.add(Te.mesh),t.add(J.group),_.group.add(me.group),Y.group.add(Me.group),t.add(K.group,re.group,ge.group,he.group);let T=Oe(b.main.displays[0],R,u.time),F=Oe(b.wing.displays[0],Z,u.time,{gain:.869,focus:fe[g[1]]?.focus}),ie=Oe(b.wing.displays[0],ne,u.time,{gain:.913,focus:fe[g[2]]?.focus});C.group.add(T.mesh),_.group.add(F.mesh),Y.group.add(ie.mesh),t.add(k.group,C.group,_.group,Y.group);let Q=de(b.wing,{spill:[.18,.164,.38],power:.87}),M=de(b.wing,{spill:[.415,.124,.082],power:.86}),S=Oe(b.wing.displays[0],x,u.time,{gain:.72}),q=Oe(b.wing.displays[0],j,u.time,{gain:.68});Q.group.add(S.mesh),M.group.add(q.mesh),t.add(Q.group,M.group);let W=[T,F,ie];for(let[A,N,te]of[[T,C,0],[Te,K,0],[F,_,-1],[ie,Y,1],[S,Q,-2],[q,M,2]])N.uniforms.slotSide.value=te,Object.assign(A.uniforms,c,{slotSide:N.uniforms.slotSide}),A.uniforms.grit.value=u.finishMap.value;Fe(U,_,fe[g[1]]?.still||g[1]),Fe(U,Y,fe[g[2]]?.still||g[2]),Fe(U,Q,"byte"),Fe(U,M,"syyr"),Fe(U,C,g[0]),Fe(U,K,g[0]);let $={main:C,portrait:K,wingL:_,wingR:Y,lowerL:Q,lowerR:M,wingLpatch:me,wingRpatch:Me,base:J,floor:re},G=0;async function oe(A){if(o.gi===!1)return;let N=++G,te=Object.entries(L(A)),ye=await Promise.all(te.map(([,ke])=>V(ke)));N===G&&te.forEach(([ke],Ve)=>{let Ae=ye[Ve],pt=$[ke].uniforms;Ae&&(Ae.anisotropy=4,pt.gi.value=Ae),pt.gainGI.value=Ae?o.gi??1:0})}await oe(d);let O=de(b.passages);t.add(O.group);let X=de(b.stand),ce=de(b.stand);t.add(X.group,ce.group);let ee={sign:k,booth:K,loom:he,holes:O,standL:X,standR:ce,main:C,wingL:_,wingR:Y,lowerL:Q,lowerR:M,floor:re,wires:ge,base:J},ve,I,ue,Se,$e,xe=!1,Sa,ut=!1,et=!1,Rt=!1,Ut=0;function $t(A){if(!(ee.trayL||ut))for(let N of["trayL","trayR"]){let te=de(A,{power:.807});ee[N]=te,t.add(te.group),ve&&(Dt(te.group,ve.rig[N]),te.group.visible=!xe&&Se>1.635)}}b.speaker.geom&&$t(b.speaker);function Va(){return ee.trayL?Promise.resolve():Sa??=b.load(["speaker"]).then(()=>$t(b.speaker))}function Aa(){let A=++Ut,N=xe?"portrait":"main";Rt=!1,et=!b[N].geom,et&&b.load([N]).then(()=>{A!==Ut||ut||(et=!1,o.dirty?.())}).catch(()=>{A!==Ut||ut||(et=!1,Rt=!0,o.dirty?.())})}function Ft(A,N){ve=yo(A,N),Object.entries(ee).forEach(([Ae,pt])=>Dt(pt.group,ve.rig[Ae])),p.uniforms.signCoordinates.value.copy(k.group.matrixWorld).invert();let[te,ye,ke]=ve.rig.sign.s,Ve=Math.sqrt(te*ye)/ke;f.bracket.value.set(6.412+Ve*p.uniforms.radiance.value.w,Ve*1.69,Ve,0),u.standX.value=ve.rig.wingR.p[0],p.uniforms.aspect.value=A,r.aspect=A,r.updateProjectionMatrix()}function Pa(A,N,te){if(pe(A)!==xe||te>=1)return Ft(Se,ue);let ye=Math.min(710,N),ke=Math.min(710,ue);Ft(A+(Se-A)*te,ye+(ke-ye)*te)}function eo(A,N,te){let ye=xe,ke=!!ve;I=A,ue=N,Se=A/N,xe=pe(Se),W[0]=xe?Te:T,(!ke||ye!==xe)&&(Aa(),oe(xe).then(()=>o.dirty?.())),ge.group.visible=!xe,he.group.visible=K.group.visible=xe,C.group.visible=!xe,O.group.visible=X.group.visible=ce.group.visible=me.group.visible=Me.group.visible=!xe,Q.group.visible=M.group.visible=xe,ee.trayL&&(ee.trayL.group.visible=ee.trayR.group.visible=!xe&&Se>1.635),Ft(Se,N),$e=te??Math.min(window.devicePixelRatio||1.25,1.65,Math.sqrt(295e4/(A*N))),n.setSize(Math.round(A*$e),Math.round(N*$e),!1);let Ve=e.width,Ae=e.height;s.setSize(Ve,Ae),w.uniforms.resolution.value.set(Ve,Ae)}function to(A=0,N=0,te=0,ye=0,ke=1,Ve=0){u.time.value=ye;let Ae=ve.shot(A,N,te,ke,Ve);wo(r,Ae),p.uniforms.direction.value.setFromMatrix4(r.matrixWorld),Te.uniforms.transport.value=T.uniforms.transport.value=D(A,.631,.91),w.uniforms.travel.value=D(A,.56,.942)}function Ha(A){let N=w.uniforms;if(!A){N.cropScene.value.setScalar(0),N.curtain.value=1;return}let[te,ye,ke,Ve]=A.cut;N.cropScene.value.set(Ve,ke,ye,te),N.curtain.value=A.veil}function Ba(A=t,N=r,te,ye=!1){w.uniforms.focus.value=ye?1:0,te!==void 0&&(w.uniforms.travel.value=te),n.info.reset(),n.setRenderTarget(s),n.render(A,N),n.setRenderTarget(null),n.render(a,i)}function oo(){Zt(t),Zt(a),s.dispose()}function Ra(){G++;for(let A of Object.values(P))A.then(N=>N?.dispose());ut=!0,oo(),n.dispose()}function Ua(A,N=[0,0,0]){let te=it(...N);return A.localToWorld(te),te.project(r),[I*(1+te.x)/2,ue*(1-te.y)/2]}return eo(e.clientWidth,e.clientHeight,o.ratio),to(),{resize:eo,matchPlate:Pa,pose:to,render:Ba,trim:Ha,detach:oo,dispose:Ra,compile:async()=>{await Promise.all([n.compileAsync(t,r),n.compileAsync(a,i)])},project:Ua,get waiting(){return et},get broken(){return Rt},lightmaps:oe,signal:U,drive:jo,steady:Fe,ensureOuter:Va,tubeLL:S,tubeRR:q,lowerLeft:Q,lowerRight:M,renderer:n,camera:r,scene:t,target:s,logo:k,main:C,left:_,right:Y,booth:K,base:J,table:re,wires:ge,vertical:Te,glass:T,displays:W,gear:ee,lightTargets:$,lights:u,postM:w,smokeM:p}}var Na=Pe+`
varying vec2 gateUV;
varying vec3 worldPos;
varying vec3 normalView;
uniform float winding;
uniform float stock;
void main(){
 vec2 uv=gateUV;
 float ay=abs(uv.y);
 vec2 slot=vec2((fract((uv.x+.5)*8.)-.5)*.231625,ay-.597);
 float hole=sdfBox(slot,vec2(.0451,.0512),.0118);
 float width=clamp(.65*max(fwidth(uv.x)*1.853,fwidth(uv.y)),.001,.038);
 float amount=smoothstep(-width,width,hole);
 float nearBeam=smoothstep(-3.2,.13,worldPos.z);
 float transmission=.781+.157*step(.5,ay);
 float opacity=amount*transmission;
 gl_FragColor=vec4(opacity*nearBeam,opacity*(1.-nearBeam),opacity,1.);
}`;function ra(e,o,n){let t=new gt(1,1,{generateMipmaps:!0,minFilter:Ie,magFilter:He,depthBuffer:!1,samples:0});n.contact={value:t.texture},n.spread={value:new De(.124,-.194)};let r=e.replace("gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);",`
  float depth=1.-smoothstep(-2.,1.,worldPos.z);
  vec2 shift=mobile>.5?spread*vec2(.779,.741):spread;
  vec3 plane=vec3(worldPos.xy*(.869+.024*depth)+shift*viewH*(.381+.43*depth),-.031);
  gl_Position=projectionMatrix*viewMatrix*vec4(plane,1.);
 `),a=new ze({vertexShader:`uniform vec2 spread; uniform float viewH;
`+r,fragmentShader:Na,side:mt,uniforms:n,transparent:!0,blending:vt,depthWrite:!1,depthTest:!1});a.forceSinglePass=!0;let i=new be(o,a);i.frustumCulled=!1;let s=new je;return s.background=new ht(0),s.add(i),{scene:s,size(c){let u=Math.min(512,Math.round(512*c)),f=Math.min(512,Math.round(512/c));t.setSize(Math.max(u,96),Math.max(f,96))},paint(c,u){c.setRenderTarget(t),c.render(s,u)},dispose(){t.dispose(),a.dispose()}}}var na={" ":[40,"M0 0Z"],З:[101,"M1 30Q4 -2 50 -2Q96 -2 96 26Q96 43 78 47Q99 51 99 71Q99 102 49 102Q2 102 0 67H29Q31 81 50 81Q69 81 69 70Q69 59 51 59H37V39H51Q66 39 66 29Q66 19 50 19Q34 19 31 30Z"],К:[107,"M1 0H30V36H42L68 0H103L66 48L107 100H70L42 61H30V100H1Z"],Д:[114,"M0 76H10C18 62 20 44 20 0H102V76H113V120H86V100H27V120H0ZM41 76H73V23H49Q48 61 41 76Z"],Л:[108,"M0 76H3C16 76 16 53 16 0H106V100H76V24H45C45 80 38 101 10 101H0Z"],У:[103,"M0 0H33L54 46L72 0H103L68 77Q57 101 32 101H12V78H31Q39 78 40 72Z"],С:[105,"M103 39H73Q70 21 54 21Q31 21 31 50Q31 79 54 79Q70 79 73 60H104Q101 102 53 102Q1 102 1 50Q1 -2 53 -2Q99 -2 103 39Z"],Г:[90,"M1 100V0H90V24H31V100Z"],Р:[102,"M0 100V0H56Q100 0 100 35Q100 71 56 71H29V100ZM29 22V49H53Q70 49 70 35Q70 22 53 22Z"],А:[112,"M0 100L36 0H76L112 100H81L75 81H37L31 100ZM44 59H68L56 22Z"],Б:[104,"M1 0H94V23H30V36H59Q102 36 102 68Q102 100 60 100H1ZM30 57V78H56Q72 78 72 67.5Q72 57 56 57Z"],О:[106,"M53 -2C87 -2 105 18 105 50C105 82 87 102 53 102C19 102 1 82 1 50C1 18 19 -2 53 -2ZM53 21C37 21 31 32 31 50C31 68 37 79 53 79C69 79 75 68 75 50C75 32 69 21 53 21Z"],Т:[100,"M0 0H100V24H65V100H35V24H0Z"],Ы:[128,"M0 0H29V29H50Q94 29 94 64.5Q94 100 51 100H0ZM29 51V78H47Q64 78 64 64.5Q64 51 47 51ZM99 0H128V100H99Z"],М:[121,"M1 100V0H39L61 59L83 0H120V100H93L94 42L72 100H49L27 42L28 100Z"],Н:[99,"M1 100V0H30V36H69V0H98V100H69V61H30V100Z"],И:[102,"M1 0H30V56L72 0H101V100H72V44L30 100H1Z"],В:[103,"M1 0H61Q97 0 97 25Q97 42 79 47Q102 51 102 72Q102 100 61 100H1ZM30 21V38H53Q68 38 68 29.5Q68 21 53 21ZM30 58V79H55Q72 79 72 68.5Q72 58 55 58Z"],Ф:[127,"M49 -1H78V8Q126 9 126 50Q126 91 78 92V101H49V92Q1 91 1 50Q1 9 49 8ZM49 30Q29 30 29 50Q29 70 49 70ZM78 30V70Q98 70 98 50Q98 30 78 30Z"]},ia={ЗА:-1.6,КА:2.2,АД:3.14,ДР:2.18,РО:.5,УС:-7.5,СЛ:1.68,ЛУ:1.09,УГ:.82,ГИ:3.3,РА:-13.7,АБ:1.32,БО:1.218,ОТ:-5.72,ТЫ:3.63,МО:1.44,ОН:1.48,ТА:-10.2,АЛ:-1.11,ИН:2.55,АН:.61,ИВ:2.55,ВА:-3.63};function Ea(e){let o=0,n="";for(let a=0;a<e.length;a++){let[i,s]=na[e[a]];n+='<path transform="translate('+Math.round(o*100)/100+' 2)" d="'+s+'"/>',o+=i+(a===e.length-1?0:ia[e.slice(a,a+2)]??2.47)}let t=Math.round(o*100)/100,r=e.includes("Д")?122:104;return{width:t,height:r,ratio:t/r,svg:(a="currentColor",i="")=>'<svg xmlns="http://www.w3.org/2000/svg" '+i+' viewBox="0 0 '+t+" "+r+'" fill="'+a+'" fill-rule="evenodd">'+n+"</svg>"}}function sa(e,o,n=2400){let t=document.createElement("canvas"),r=Ea(o),a=t.getContext("2d",{alpha:!1});t.width=n,t.height=Math.round(t.width/r.ratio),a.fillStyle="#000",a.fillRect(0,0,t.width,t.height),a.scale(n/r.width,t.height/r.height),a.translate(0,2),a.fillStyle="#fff";for(let s=0;s<o.length;s++){let[c,u]=na[o[s]];a.fill(new Path2D(u),"evenodd"),a.translate(c+(ia[o.slice(s,s+2)]??2.47),0)}let i=new e(t);return i.anisotropy=4,{map:i,ratio:r.ratio}}var{abs:st,sin:ct,cos:ca,sqrt:Za,max:la}=Math,fa=()=>Array.from({length:7},()=>new se),Lt=1.423/6,ua=1.423/2;function pa(){let e=new _e,o=new Ge,n=new se,t=new se,r=new se,a=o.direction,i=o.origin,s=fa(),c=fa(),u,f,p,l,v,w,m,d,g,H,z,P,h,B,V;function L(b){let R=(b-l)*1.853;d=u*R*p,g=ct(d),H=ca(d);let Z=w*ct(d*1.41-.56),ne=st(p)<1e-5?R*u:g/p,x=st(p)<1e-5?0:(H-1)/p;n.set(ne+g*Z,f*R,x+H*Z)}function ae(b){let R=v*ct(d*.762+.47),Z=ca(R),ne=ct(R),x=m*(1+.312*ct(d*1.572+.36));for(let j=0;j<=6;j++){let k=ua-j*Lt,C=Z*k-ne*x*k*k,_=ne*k+Z*x*k*k;b[j].set(n.x-H*f*C+g*_,n.y+u*C,n.z+g*f*C+H*_)}}function U(b,R,Z,ne,x,j){if(!o.intersectTriangle(b,R,Z,!1,t))return;let k=t.distanceToSquared(i);if(k>=z||!co.getBarycoord(t,b,R,Z,r))return;let C=ne+j*r.z/42,_=x-j*r.y*Lt,Y=Math.floor(C+.5),K=la(0,st(C-Y)*1.853-1.7765*.5+.016),J=la(0,st(_)-.5+.016);z=k;let me=(C- -5)*1.853;V=h?me/h+.5:0,P=h&&st(_)<.5&&V>=0&&V<1&&V<B?86:K*K+J*J<=.016*.016?40+Y:-1}return function b(R,Z,ne,x){e.copy(R.orientation.value).transpose(),i.copy(Z.position).sub(R.pan.value).applyMatrix3(e);let j=Math.tan(Z.fov*Math.PI/360);a.set(ne*Z.aspect*j,x*j,-1).applyMatrix3(e).normalize(),f=R.pitchY.value,p=R.winding.value,l=R.travel.value,v=R.twist.value,w=R.undulation.value,m=R.bow.value,h=R.printInfo.value.z>.5?R.printInfo.value.w:0,B=R.landing.value*1.44-.219,V=0,u=Za(1-f*f),z=1/0,P=-1;let k=32/2;for(let C=-k;C<=k;C++){if(L(C),o.distanceSqToPoint(n)>3.72)continue;let _=!1;for(let Y=0;Y<42;Y+=6){let K=C-.5+Y/42;if(L(K+3/42),o.distanceSqToPoint(n)>.9184){_=!1;continue}_||(L(K),ae(s));for(let J=0;J<6;J++){let me=K+J/42;L(me+1/42),ae(c);for(let re=0;re<6;re++){let ge=ua-Lt*re;U(s[re],s[re+1],c[re],me,ge,1),U(c[re+1],c[re],s[re+1],me+1/42,ge-Lt,-1)}let Me=s;s=c,c=Me}_=!0}}return b.fraction=V,P}}var E=e=>({value:e}),At=e=>e*Math.PI/180;function Ga(){let e=document.createElement("canvas"),o=768,n=8;e.width=o*4,e.height=512;let t=e.getContext("2d",{alpha:!1});t.fillStyle="#000",t.fillRect(0,0,e.width,e.height),t.textBaseline="middle";for(let a=0;a<n;a++){let i=String(a+1).padStart(2,"0");t.save(),t.translate(a%4*o,Math.floor(a/4)*256),t.fillStyle="#ff671c",t.font='650 21px "JetBrains Mono"',t.fillText("F O M I N",16,47),t.fillText("35",157,47),t.fillText(i+"A",218,47),t.fillText("ФОМИН  •  5219",353,47),t.fillStyle="#ffb770",t.font='700 26px "JetBrains Mono"',t.fillText(i,697,47),t.beginPath(),t.moveTo(742,33),t.lineTo(766,47),t.lineTo(742,61),t.fill(),t.font='560 19px "JetBrains Mono"',t.fillStyle="#f58a3d",t.fillText("▼",34,207),t.fillText("ФОМИН    •    "+i,56,207),t.fillText("МОНТАЖНАЯ  /  0"+i,503,207),t.fillRect(738,190,4,36);for(let s=0;s<40;s++){let c=(a*6767+s*2341)%13;t.fillRect(251+5*s,195,c<7?1:3,24)}t.fillStyle="#ffa456",t.fillRect(577,45,33,3),t.fillRect(606,42,37,9),t.fillRect(643,45,22,3),t.restore()}let r=new tt(e);return r.anisotropy=4,r}var ma=`
varying vec2 gateUV;
varying vec3 worldPos;
varying vec3 normalView;
varying vec3 along;
varying vec3 across;
uniform float winding;
uniform float pitchY;
uniform float travel;
uniform float twist;
uniform float undulation;
uniform vec3 pan;
uniform mat3 orientation;
uniform float mobile;
uniform float bow;
uniform float stock;
const float pitch=1.853;
void main(){
 float s=(position.x-travel)*pitch;
 float y=position.y;
 float speed=sqrt(1.-pitchY*pitchY);
 float a=s*speed*winding;
 float sa=sin(a),ca=cos(a);
 float tx=abs(winding)<.00001?s*speed:sa/winding;
 float tz=abs(winding)<.00001?0.:-2.*sin(.5*a)*sin(.5*a)/winding;
 vec3 centre=vec3(tx,pitchY*s,tz);
 vec3 forward=vec3(speed*ca,pitchY,-speed*sa);
 vec3 n=vec3(sa,0.,ca);
 vec3 up=cross(n,forward);
 float angle=twist*sin(a*.762+.47);
 vec3 lateral=up*cos(angle)+n*sin(angle);
 vec3 normal=n*cos(angle)-up*sin(angle);
 float drift=undulation*sin(a*1.41-.56);
 centre+=n*drift;
 float bend=bow*(1.+.312*sin(a*1.572+.36))*y;
 vec3 p=centre+lateral*y+normal*(bend*y);
 float f=speed*winding;
 vec3 dn=vec3(ca,0.,-sa)*f;
 float tilt=twist*.762*cos(a*.762+.47)*f;
 vec3 tangent=forward+dn*drift+n*(undulation*1.41*f*cos(a*1.41-.56));
 tangent+=y*(pitchY*f*n*cos(angle)+dn*sin(angle)+normal*tilt);
 vec3 crosswise=normalize(lateral+normal*bend*2.);
 vec3 physical=normalize(cross(tangent,crosswise));
 normalView=orientation*physical;
 along=orientation*normalize(tangent);
 across=orientation*crosswise;
 worldPos=orientation*p+pan;
 gateUV=position.xy;
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);
}`,Ya=Pe+kt+`
varying vec2 gateUV;
varying vec3 worldPos;
varying vec3 normalView;
varying vec3 along;
varying vec3 across;
uniform sampler2D frames;
uniform sampler2D destination;
uniform float landing;
uniform sampler2D markings;
uniform sampler2D scratches;
uniform float mobile;
uniform float stock;
uniform float picture;
uniform float winding;
uniform float travel;
uniform float visible;
uniform float light;
uniform vec3 tint;
uniform float viewH;
uniform float offset;
uniform float hotFrame;
uniform vec4 printInfo;
uniform float sides;
uniform vec4 polish;
uniform vec4 grain;
uniform float scatter;
const float outer=.7115;
const float aperture=1.7765;
const float pitch=1.853;

float stripe(vec3 q,vec3 centre,vec3 x,vec2 span,float softness){
 vec3 d=normalize(centre);
 vec3 a=normalize(cross(d,x));
 vec3 b=cross(d,a);
 vec2 p=vec2(dot(a,q),dot(b,q));
 return rect(p,span,softness,softness*.5)*smoothstep(.17,.61,dot(q,d));
}
vec3 stillIn(float j,vec2 local){
 vec2 cell=vec2(mod(j,6.),4.-floor(j/6.));
 vec2 dimensions=mobile>.5?vec2(315.,560.):vec2(560.,315.);
 vec2 atlas=(cell+(6.+local*dimensions)/(dimensions+12.))/vec2(6.,5.);
 return texture2D(frames,atlas).rgb;
}
vec3 exposure(vec2 uv){
 float frame=mobile>.5?1./aperture:aperture;
 float target=printInfo.w;
 vec2 crop=max(vec2(frame/target,target/frame),vec2(1.));
 vec2 local=(uv-.5)*crop+.5;
 // Use adjacent shots of the same subject when a tall project is printed on
 // landscape stock, or a horizontal original is loaded on the portrait reel.
 vec2 d=local-.5;
 float m=mobile>.5?d.y:d.x;
 if(abs(m)<.5)return texture2D(destination,local).rgb;
 float plane=mobile>.5?(m<0.?6.:21.):(m<0.?15.:16.);
 vec2 shift=mobile>.5?vec2(0.,sign(m)/crop.y):vec2(sign(m)/crop.x,0.);
 return stillIn(plane,clamp(uv-shift,0.,1.))*smoothstep(.504,.535,abs(m))*.871;
}
vec3 exposedPrint(float f,vec2 local){
 bool cover=abs(f+${5}.)<.5&&printInfo.z<.5;
 if(cover&&landing>.99999)return exposure(local);
 vec3 still=stillIn(mod(f+15.+offset,30.),local);
 if(cover&&landing>.00001)still=mix(still,exposure(local),landing);
 return still;
}
vec3 sequencePrint(vec2 pos){
 // The HTML montage takes 40 exposures from an 8 by 5 sprite. Its flex
 // children are separated by a two-pixel seam, with one pixel bleed per edge.
 float width=printInfo.x,height=printInfo.y,count=printInfo.z;
 float span=(width+2.)/count;
 float x=(pos.x/printInfo.w+.5)*width+1.;
 float unit=clamp(x/span,.0001,count-.0001);
 float frame=floor((floor(unit)+.5)*40./count);
 vec2 corner=vec2(mod(frame,8.),4.-floor(frame/8.));
 vec2 uv=vec2(fract(unit),((pos.y+.5)*height+1.)/(height+2.));
 vec3 stamp=texture2D(destination,(corner+uv)/vec2(8.,5.)).rgb;
 float dist=min(uv.x,1.-uv.x)*span;
 return mix(vec3(.91765,.9098,.88627),stamp,smoothstep(.57,1.43,dist));
}
vec3 labelInk(float f,vec2 local,float y){
 float j=mod(f+8.,8.);
 vec2 cell=vec2(mod(j,4.),1.-floor(j*.25));
 vec2 st=vec2(local.x,.5+sign(y)*.29-(abs(y)-.685)*sign(y)*3.94);
 st.y=clamp(st.y,.02,.98);
 return texture2D(markings,(cell+st)*vec2(.25,.5)).rgb;
}
void main(){
 vec2 uv=gateUV;
 float ay=abs(uv.y);
 float f=floor(uv.x+.5);
 vec2 cell=vec2(fract(uv.x+.5),uv.y+.5);
 vec2 pos=vec2((cell.x-.5)*pitch,uv.y);
 float aa=clamp(.65*max(fwidth(uv.x)*pitch,fwidth(uv.y)),.00046,.018);
 vec2 cut=vec2(fract((uv.x+.5)*8.)-.5,0.);
 cut.x*=pitch*.125;cut.y=ay-.597;
 float window=sdfBox(cut,vec2(.0444,.0507),.0118);
 if(window<-.063)discard;
 float d=sdfBox(pos,vec2(.5*aperture,.5),.016);
 float image=1.-smoothstep(-aa,aa,d);
 vec2 local=clamp(pos/vec2(aperture,1.)+.5,0.,1.);
 vec2 frameUV=mobile>.5?vec2(local.y,1.-local.x):local;
 vec3 photo=vec3(0);
 if(image>.0001){
  if(abs(f)<.5)photo=broadcast(frameUV,0.);
  else photo=exposedPrint(f,frameUV);
 }
 vec2 stripUV=vec2((uv.x+${5}.)*pitch,uv.y);
 bool mounted=printInfo.z>.5&&abs(stripUV.x)<printInfo.w*.5&&ay<.5&&landing>.00001;
 if(stock<.00001&&image>=.9999&&!mounted){gl_FragColor=vec4(photo,1.);return;}
 vec3 n=normalize(normalView);
 vec3 v=normalize(cameraPosition-worldPos);
 if(!gl_FrontFacing)n=-n;
 vec3 ray=reflect(-v,n);
 float facing=clamp(dot(n,v),.001,1.);
 float fresnel=pow4(1.-facing);
 // A 140-micron print has visible cut walls when one looks along its length.
 vec2 through=vec2(dot(v,normalize(along)),dot(v,normalize(across))*sign(uv.y));
 vec2 backLip=cut-.0063*through/max(.114,facing);
 float farHole=sdfBox(backLip,vec2(.0444,.0507),.0118);
 float inner=max(window,farHole);
 if(inner<0.)discard;
 float cutEdge=(1.-smoothstep(-aa,aa,window))*smoothstep(-aa,aa,farHole);
 vec3 color=vec3(.029,.023,.022);
 float seam=1.-smoothstep(.002+aa,.0024+aa*3.,abs(ay-.703));
 float rim=1.-smoothstep(.0,.0045+aa,abs(window));
 float guide=1.-smoothstep(aa,.001+2.7*aa,abs(ay-.521));
 vec3 ink=labelInk(f,cell,uv.y)*smoothstep(.64,.66,ay);
 float lens=pow4(sat(dot(normalize(vec3(-.338,.898,.257)),n)));
 vec2 grainUV=gateUV*vec2(2.747,1.487);
 vec4 emulsion=texture2D(scratches,grainUV);
 float speck=emulsion.r-.5;
 float nearEdge=1.-smoothstep(.0,.086,outer-ay);
 color+=vec3(.17,.052,.019)*pow4(sat(ay/outer))*.283;
 color+=vec3(.155,.071,.036)*(seam*.68+guide*.412+rim);
 color+=ink*.91;
 color+=vec3(.018,.014,.009)*smoothstep(.22,.398,speck);
 // A cooler reflection coat over a thin amber base.
 float chain=abs(fract(gateUV.x*8.)-.5);
 float track=smoothstep(.502,.53,ay);
 float coating=track*(.53+.47*smoothstep(.061,.423,chain));
 float green=.5+.5*clamp(n.y,-1.,1.);
 vec3 backing=mix(vec3(.215,.082,.041),vec3(.078,.106,.126),green);
 float bruise=.5+.5*cos(gateUV.y*1293.+gateUV.x*4.8);
 color+=backing*(.07+coating*.439+.438*nearEdge)*polish.y;
 color+=vec3(.152,.078,.071)*bruise*.073*track;
 color+=vec3(.109,.046,.017)*(.761+nearEdge)*max(0.,1.-facing)*polish.y;
 color+=mix(vec3(.382,.258,.174),vec3(.781,.691,.594),green)*cutEdge*polish.y;
 vec3 cold=vec3(.846,.919,1.);
 vec3 warmth=vec3(1.,.693,.513);
 float r=.094+speck*.027;
 float high=stripe(ray,vec3(-.33,.94,.18),vec3(1,0,0),vec2(.084,.723),r);
 float longLight=stripe(ray,vec3(.662,.61,.41),vec3(.86,.06,-.6),vec2(.045,.387),r*.57);
 float turn=stripe(ray,vec3(-.84,.367,-.01),vec3(.06,1.,.2),vec2(.073,.531),r*.94);
 float foil=stripe(ray,vec3(-.271,-.533,.412),vec3(.87,.41,.42),vec2(.034,.734),r*.588);
 vec3 gleam=cold*(high*.215+turn*.277+foil*.054)+warmth*longLight*.218;
 gleam+=vec3(.036,.039,.043)*smoothstep(-.24,.817,ray.y);
 // Fixed strip lights appear to run down the moving cellulose.
 vec3 polar=normalize(ray+vec3(.097,.084,.162)*worldPos);
 float h0=stripe(polar,vec3(-.72,.224,.695),vec3(.02,1.,-.01),vec2(.079,.877),.146);
 float h1=stripe(polar,vec3(-.76,.088,.639),vec3(.022,1.,.017),vec2(.018,.804),.018);
 float h2=stripe(polar,vec3(.791,.161,.609),vec3(-.262,.963,.103),vec2(.034,.719),.083);
 float h3=stripe(polar,vec3(.976,.212,-.168),vec3(0.,1.,.4),vec2(.137,.87),.153);
 float h4=stripe(polar,vec3(.49,-.036,-.74),vec3(0.,.97,.1),vec2(.068,.84),.114);
 float narrow=stripe(polar,vec3(-.17,.54,-.84),vec3(.97,.133,.067),vec2(.016,.86),.038);
 vec3 mirror=cold*(h0*.273+h1*.117+h4*.334+narrow*.574)+warmth*(h2*.394+h3*.198);
 float gradient=pow4(sat(dot(normalize(vec3(-.662,.753,.71)),polar)));
 mirror+=cold*(.047*gradient+.058*gradient*gradient);
 mirror+=vec3(.122,.061,.028)*pow4(sat(polar.x*.656+polar.y*.633-.52*polar.z));
 float distance=sat((-worldPos.z-.176)/4.);
 float dark=.961+.085*n.y;
 float fade=1.-distance*polish.w;
 if(!gl_FrontFacing){dark*=.496;color*=1.31;mirror*=1.17;}
 float detail=(emulsion.a-.1)*.063;
 float corner=1.-.091*dot((frameUV-.5)*2.,(frameUV-.5)*2.);
 float chemistry=clamp(.373+dot(n,normalize(vec3(-.36,.74,.437))),0.,1.);
 vec3 dim=photo*corner*dark*mix(.89,1.046,chemistry);
 dim*=mix(vec3(.813,.874,.914),vec3(1.),.66+.34*chemistry);
 dim*=.522+.485*smoothstep(.03,.544,facing);
 dim*=fade;
 dim+=tint*.033*vec3(1.,.71,.56);
 color=mix(color,mix(photo,dim,stock),image);
 float diffuser=pow4(sat(dot(ray,normalize(vec3(.337,.17,.934)))));
 vec3 glint=gleam*light+vec3(.026,.026,.031)*diffuser+mirror*polish.x;
 glint+=vec3(.548,.511,.538)*fresnel*polish.z;
 glint+=(.27+glint)*(detail+speck*.036)*grain.x;
 float banding=texture2D(scratches,vec2(uv.x*.0342,uv.y*1.76)).r;
 glint+=vec3(.051,.048,.045)*grain.y*(banding-.5);
 glint+=vec3(.213,.225,.262)*smoothstep(.796,1.,emulsion.b)*max(0.,emulsion.g-.84)*grain.z;
 glint*=.718+.297*fade;
 color+=glint*stock*(.831+nearEdge*.743+rim*.666);
 color+=vec3(.485,.483,.423)*stock*smoothstep(outer-.004-aa,outer,ay)*(.14+.82*fresnel+.326*lens);
 color=mix(color,tint*.297,distance*.209*stock);
 color=mix(color,1.-exp2(-color*1.52),stock*smoothstep(.88,1.733,max(max(color.r,color.g),color.b))*.362);
 if(mounted){
  vec3 clean=sequencePrint(stripUV);
  // Develop one edge of the contact print at a time. When the strip is
  // stopped halfway no two different shots are superimposed.
  float reveal=landing*1.44-.219;
  float m=stripUV.x/printInfo.w+.5;
  float gap=(reveal-m)*printInfo.w;
  color=mix(color,clean,smoothstep(-.07,.03,gap));
  float power=4.*landing*(1.-landing);
  color+=power*(vec3(.82,.611,.46)*exp(-abs(gap)*16.84)+vec3(.41,.152,.04)*exp(-abs(gap)*3.74));
  color+=power*vec3(.064,.12,.17)*exp(-abs(gap-.144)*5.11);
  if(abs(hotFrame-${46}.)<.5&&gap>0.){
   float band=sdfBox(stripUV,vec2(.5*printInfo.w,.5),.016);
   color=mix(color,vec3(1.,.352,.109),.9*smoothstep(-aa*3.4,0.,band));
  }
 }
 if(abs(f-hotFrame)<.49&&(!mounted||landing*1.44-.219<stripUV.x/printInfo.w+.5)){
  float outline=1.-smoothstep(aa*.51,aa*2.15+.002,abs(d));
  float halo=1.-smoothstep(-.012,.041,abs(d));
  color=mix(color,vec3(1.,.352,.109),.886*outline+.097*halo);
  color+=photo*(.055*image);
 }
 float focal=smoothstep(.472,4.14,max(0.,-worldPos.z))*scatter*stock;
 gl_FragColor=vec4(color,1.-focal);
}`,Xa=Pe+`
varying vec2 vUv;
uniform float time;
uniform float aspect;
uniform float motion;
uniform vec3 tint;
uniform float pale;
uniform float mood;
uniform float mobile;
uniform float opacity;
uniform float shade;
uniform sampler2D title;
uniform sampler2D contact;
uniform float widthRatio;
uniform vec3 ink;
uniform vec4 headline;
uniform vec4 contrast;
float proof(vec2 uv,vec2 centre,float wide){
 vec2 p=(uv-centre)*vec2(1.,widthRatio/aspect)/wide+.5;
 float m=texture2D(title,p).r;
 return m*step(0.,min(min(p.x,p.y),min(1.-p.x,1.-p.y)));
}
void main(){
 vec2 uv=vUv,st=uv-.5;
 vec2 p=mobile>.5?vec2(-st.y,st.x*aspect):vec2(st.x*aspect,st.y);
 if(mobile>.5)p/=aspect;
 float vertical=sin(uv.y*1.893);
 float r=dot(st,st);
 float fog=exp(-sq((.37+p.x*.87)*1.65)-sq((p.y+.02)*1.63));
 float light=exp(-sq((p.x-.55)*1.47)-sq((p.y-.09)*1.59));
 vec3 base=mix(tint*.707,tint*(.946+.077*vertical),1.-r);
 vec3 c=base+vec3(.107,.067,.041)*fog+vec3(.07,.059,.042)*light;
 c-=vec3(.04,.04,.019)*smoothstep(.07,.48,abs(st.x));
 float wrap=.05+.22*sin(motion*5.7);
 vec2 at=vec2(p.x*cos(wrap)+p.y*sin(wrap),p.y*cos(wrap)-p.x*sin(wrap));
 float sh=exp(-sq((at.x+.112)*1.91)-sq((at.y+.18)*5.8));
 float sh2=exp(-sq((at.x-.31)*1.91)-sq((at.y-.26)*7.94));
 float sh3=exp(-sq((at.x+.16)*1.63)-sq((at.y+.58)*5.61));
 float shadow=sh+sh2*.785+sh3*.88;
 c*=1.-shadow*.236*shade;
 // The projection of the strip softens as each loop moves away from the table.
 vec3 paper=vec3(.91765,.9098,.88627);
 // A soft edge of light travels over the paper, changing the ink at its leading edge.
 // Keep the type either dark or light while the environment changes behind it.
 float big=proof(uv,headline.xy,headline.z)*headline.w;
 if(motion>.579&&motion<.825){
  float q=smoothstep(.579,.825,motion);
  float grain=noise2(uv*vec2(67.,31.))*.004+noise2(uv*vec2(9.,6.))*.028-.016;
  float cx=(uv.x-.43)*aspect/(.317+.533*aspect);
  float arcShift=uv.y*1.345-.28;
  float l=mobile>.5?q*1.657-.273-uv.y+.23*st.x+grain-.063*cx*cx:
    q*1.73-.319-uv.x+.23*st.y+grain-.043*arcShift*arcShift;
  float flare=4.*q*(1.-q);
  float castLight=exp(-abs(l-.092)*8.)*flare;
  float tintEdge=exp(-abs(l-.028)*35.)*flare;
  float glow=exp(-abs(l+.024)*12.4)*flare;
  c=mix(c,paper,smoothstep(-.044,.173,l));
  c+=vec3(.091,.144,.069)*glow+vec3(.081,.128,.173)*tintEdge;
  c-=vec3(.006,.011,.013)*castLight;
  vec3 printInk=mix(vec3(.951,.94,.892),vec3(.074,.074,.078),smoothstep(-.006,.006,l+.021));
  c=mix(c,printInk,big);
 }else{
  c=mix(c,paper,step(.825,motion));
  c=mix(c,ink,big);
 }
 vec3 sharp=textureLod(contact,uv,3.535).rgb;
 vec3 medium=textureLod(contact,uv,4.545).rgb;
 vec3 deep=textureLod(contact,uv,5.79).rgb;
 float occlusion=sharp.g*.286+medium.g*.426+medium.r*.193+deep.r*.568+deep.b*.314;
 c*=1.-clamp(occlusion*opacity,0.,.782)*vec3(.956,1.,1.);
 c=clamp((c-.33)*contrast.x+.33+contrast.y,0.,1.);
 float d=(hash12(gl_FragCoord.xy)-.5);
 c+=vec3(d)*.0298*(1.-pale);
 gl_FragColor=vec4(c,1.);
}`;function Ka(e,o){let n=pe(o),{size:t,height:r}=wt(o),a=r/Math.min(...t),i=Le(e,[0,0],[.263,.72],[.53,1],[.674,.86],[1,0]),s=Le(e,[0,a],[.22,n?3.29:2.33],[.47,n?6.33:4.29],[.66,n?6.98:4.66],[.89,n?3.6:2.31],[1,n?3.53:2.6]),c=Le(e,[0,0],[.214,.427],[.49,.587],[.672,.49],[.791,.327],[.95,0],[1,0]),u=Le(e,[0,0],[.244,.238],[.47,.221],[.676,.211],[.82,.149],[.962,0],[1,0]),f=Le(e,[0,0],[.245,-12.1],[.47,-21.6],[.681,12.6],[.848,8.48],[1,0]),p=Le(e,[0,0],[.222,-17],[.461,22],[.645,37],[.81,-18],[1,0]),l=Le(e,[0,0],[.24,14.5],[.457,22.64],[.64,-11.67],[.837,-13.6],[1,0]),v=Le(e,[0,0],[.179,.22],[.422,1.74],[.634,4.87],[.793,6.225],[1,6]),w=Le(e,[0,0],[.277,.39],[.461,-.226],[.673,.19],[.793,-.197],[1,0]),m=Le(e,[0,0],[.215,.1],[.379,.23],[.635,-.223],[.818,-.114],[1,0]),d=D(e,0,.252);return{viewH:s,winding:Math.max(0,c),pitchY:u,travel:v,roll:l-Math.asin(u)*180/Math.PI,yaw:p,pitch:f,twist:i*.225,undulation:i*.131,panX:w,panY:m,panZ:0,stock:d,light:1.034,tint:[1.02,.261,.067],pale:D(e,.764,.987),shade:i}}function va(e,o){let n=new je,t=new xt(42,1,.04,155),r=sa(tt,"РАБОТЫ"),a={title:E(r.map),widthRatio:E(r.ratio),ink:E(new se(.954,.939,.881)),headline:E(new le(.5,.53,.921,1)),contrast:E(new le(1,0,0,0)),frames:E(null),destination:E(null),landing:E(0),markings:E(Ga()),scratches:e.lights.finishMap,aspect:E(1),time:e.lights.time,motion:E(0),mobile:E(0),orientation:E(new _e),pan:E(new se),tint:E(new se(1,.234,.056)),mood:E(0),opacity:E(1),pale:E(0),shade:E(1),polish:E(new le(.963,1,.572,.492)),grain:E(new le(1.123,.628,.689,0)),scatter:E(.73),bow:E(0),winding:E(0),pitchY:E(0),travel:E(0),twist:E(0),undulation:E(0),stock:E(0),light:E(1),viewH:E(1),offset:E(2),sides:E(0),hotFrame:E(-99),printInfo:E(new le(0,0,0,1.7765))},i="photo signalMap cutIn cutOut layoutMode mixTo cropA cropB centerA centerB framelines".split(" "),s=new ze({vertexShader:ma,fragmentShader:Ya,side:mt,uniforms:a}),c=new ze({vertexShader:rt,fragmentShader:Xa,depthTest:!1,depthWrite:!1,uniforms:a}),u=new be(new Be(2,2),c);u.renderOrder=-300,u.frustumCulled=!1;let f=new Be(33,1.423,1386,6),p=pa(),l=ra(ma,f,a),v=new be(f,s);v.frustumCulled=!1,n.add(u,v);let w=new we,m=new we,d=new se,g=new io(0,0,0,"ZYX"),H=0,z=!1,P={},h=new Map,B=new Map;function V(){let x=e.displays[0].uniforms;for(let j of i)a[j]=x[j]}async function L(x){let j=pe(x)?"tall":"wide",[k,C]=await Promise.all([o.get("./room/contact-"+j+".webp"),o.get("./stills/"+(pe(x)?"natura-v":"natura")+"-card.webp")]);return P[j]=k,P[j+"-end"]=C,h.set("./stills/"+(pe(x)?"natura-v":"natura")+"-card.webp",C),k}function ae(x){H=x,z=pe(x),l.size(x),a.aspect.value=H,a.mobile.value=z?1:0,a.destination.value=P[z?"tall-end":"wide-end"]||e.displays[0].uniforms.photo.value,a.frames.value=P[z?"tall":"wide"]||e.displays[0].uniforms.photo.value,t.aspect=x,t.updateProjectionMatrix(),V()}function U(x,j={}){let k={...Ka(x,H),...j},{roll:C,pitch:_,yaw:Y,panX:K,panY:J,panZ:me,tint:Me,viewH:re}=k,ge=z?-90:0;w.makeRotationFromEuler(g.set(At(_),At(Y),At(C+ge))),a.orientation.value.setFromMatrix4(w),a.pan.value.set(z?J:K,z?-K:J,me),a.tint.value.set(...Me),a.motion.value=x,a.landing.value=k.landing??0,a.destination.value=h.get(k.source)||P[z?"tall-end":"wide-end"]||a.frames.value,a.printInfo.value.set(...k.print||[0,0,0,z?.5625:1.7765]),a.bow.value=k.bow??.0341*k.stock,a.opacity.value=k.opacity??.47*k.stock*(1-k.pale),a.headline.value.set(...k.headline||[.5,.524,.935,D(x,.05,.22)*(1-D(x,.76,.964))]);for(let he of["polish","grain","ink","spread","contrast"])k[he]&&a[he].value.set(...k[he]);k.scatter!==void 0&&(a.scatter.value=k.scatter);for(let he of["viewH","winding","pitchY","travel","twist","undulation","stock","light","pale","shade"])a[he].value=k[he];return t.position.set(0,0,re/(2*Math.tan(At(t.fov*.5)))),t.updateMatrixWorld(),k}async function b(){let x=e.renderer;await Promise.all([x.compileAsync(n,t),x.compileAsync(l.scene,t)]);let j=x.getRenderTarget(),k=e.target.viewport.clone();try{l.paint(x,t),e.target.viewport.set(0,0,64,64),x.setRenderTarget(e.target),x.render(n,t)}finally{e.target.viewport.copy(k),x.setRenderTarget(j)}}function R(){l.paint(e.renderer,t),e.render(n,t,1,!0)}function Z(){l.dispose(),r.map.dispose(),a.markings.value.dispose(),c.dispose(),s.dispose(),f.dispose(),u.geometry.dispose()}function ne(x){return!x||h.has(x)?null:(B.has(x)||B.set(x,o.get(x).then(j=>{h.set(x,j),B.delete(x)}).catch(()=>{B.delete(x)})),B.get(x))}return{resize:ae,load:L,pose:U,release:Z,render:R,compile:b,scene:n,camera:t,fields:a,strip:v,prepare:ne,ready:x=>h.has(x),hit:(x,j)=>p(a,t,x,j),get fraction(){return p.fraction}}}var ft=(e,o,n)=>e+(o-e)*n,Yt=(e,o,n)=>e.map((t,r)=>ft(t,o[r],n)),Ja=(e,o)=>Le(e,...o),$a=[.043,.044,.058],er=[.074,.074,.078],tr=[.951,.94,.892],or=[1.021,.285,.087];function da(e,o,n,t){let r=pe(o),{size:a,height:i}=wt(o),s=i/Math.min(...a),c=$=>Ja(e,$),u=D(e,0,.259),f=D(e,.807,.916),p=D(e,.182,.519),l=D(e,.612,.856),v=1-D(e,.731,.875),w=Yt($a,or,p),m=Yt(tr,er,D(e,.663,.833)),d=n||{x:.336,y:.589,width:.57,height:.51},g=!!d.frames,H=d.ratio||(r?1/1.7765:1.7765),z=r?[1,1.7765]:[1.7765,1],P=g?1:Math.min(z[1],z[0]/H),h=P*H,B=g?D(e,.79,.964):D(e,.821,.967),V=g?D(e,.865,.967):D(e,.843,.947),L=g&&r?90*D(e,.732,.927):0,ae=g?D(e,.782,.947):1,U=r?Math.max(1,1.065/o*.585):Math.min(1.26,Math.max(.753,1.579/o)),b=c([[0,0],[.012,0],[.197,.084],[.448,.371],[.599,.594],[.751,.878],[.858,1],[1,1]]),R=-5*Math.max(0,Math.min(1,b)),Z=c([[0,0],[.209,.376],[.394,.545],[.596,.492],[.734,.398],[.877,0],[1,0]]),ne=c([[0,0],[.228,.201],[.402,.192],[.617,.219],[.777,.158],[.879,0],[1,0]]),x=c([[0,0],[.242,19.65],[.42,37.22],[.601,-10.73],[.738,-21.663],[.887,0],[1,0]]),j=c([[0,0],[.189,6.35],[.36,20.11],[.529,-9.41],[.693,-31.44],[.892,0],[1,0]]),k=c([[0,0],[.208,18.42],[.449,-16.71],[.759,-8.634],[.889,0],[1,0]]),C=c([[0,0],[.218,-.148],[.422,-.37],[.569,.536],[.707,.223],[.839,.038],[.91,0],[1,0]]),_=c([[0,0],[.218,.059],[.406,-.084],[.532,.076],[.673,.014],[.849,-.089],[.9,0],[1,0]]),Y=r?1.506*U:U,K=c([[0,s],[.223,2.526*Y],[.411,3.682*Y],[.607,4.627*Y],[.777,3.013*Y],[.851,2.838*Y],[1,2.76*Y]]),J=ft(K,P/Math.max(.014,d.height),B),me=r?(.5-d.y)*-J:(d.x-.5)*J*o,Me=r?(d.x-.5)*J*o:(.5-d.y)*J,re=ft(C,me,B),ge=ft(_,Me,B),he=t?V:0,Te=h/(o*J),T=P/J,F=.5+(r?ge:re)/(o*J),ie=.5-(r?-re:ge)/J,Q=[ie-.5*T,1-F-.5*Te,1-ie-.5*T,F-.5*Te].map($=>he*Math.max(0,$)),M=D(e,.182,.404),S=d.type||[.304,.843,.53,1],q=Yt([.5,r?.607:.53,.94,M],S,D(e,.592,.867)),W=w;return{viewH:J,winding:Math.max(0,Z*v),pitchY:ne*v,travel:ft(R,-5,f),roll:x*v+L,yaw:j*v,pitch:k*v,panX:re,panY:ge,panZ:0,stock:u*(1-D(e,.801,.945)),twist:.22*u*v,undulation:.111*u*v,light:1.04,headline:q,ink:m,tint:W,pale:l,shade:.366*u*v,opacity:.283*u*(1-D(e,.718,.858)),spread:[.102,-.148],polish:[1.077,.896,.61,.557],scatter:r?.668:.8,bow:.036*u*v,print:[d.cw||0,d.ch||0,d.frames||0,H],source:d.source,cut:Q,landing:ae,veil:t?1-D(e,.95,.981):1-D(e,.819,.986)}}function Pt(e,o,n){let t=new Ye(new Uint8Array(e),o,n,Ze,Ee);return t.flipY=!1,t.generateMipmaps=!0,t.minFilter=Ie,t.magFilter=He,t.anisotropy=4,t.needsUpdate=!0,t}async function ga(e){let o=new Image;o.decoding="async",o.src=e,await o.decode();let n=o.naturalWidth,t=o.naturalHeight,r=document.createElement("canvas");r.width=n,r.height=t;try{let a=r.getContext("2d",{alpha:!1,willReadFrequently:!0});return a.setTransform(1,0,0,-1,0,t),a.drawImage(o,0,0),Pt(a.getImageData(0,0,n,t).data.buffer,n,t)}catch{let a=new dt(o);return a.needsUpdate=!0,a.anisotropy=4,a}finally{r.width=r.height=0}}function ha(){let e=new Map,o,n=0,t=!1;function r(){o?.terminate(),o=null}function a(){t=!0,r();for(let c of e.values())c.reject();e.clear()}function i(){if(!o&&!t)try{if(!("OffscreenCanvas"in window)||!window.Worker)throw Error();o=new Worker(new URL("pixels.js",import.meta.url),{name:"Декодирование текстур"}),o.onerror=c=>{c.preventDefault(),a()},o.onmessageerror=a,o.onmessage=({data:{id:c,pixels:u,width:f,height:p,failed:l}})=>{let v=e.get(c);v&&(e.delete(c),l?v.reject():v.resolve(Pt(u,f,p)))}}catch{a()}}async function s(c,u){return i(),o?new Promise((f,p)=>{let l=++n;e.set(l,{resolve:f,reject:p}),o.postMessage({id:l,url:new URL(c,document.baseURI).href,maximum:u})}).catch(()=>ga(c)):ga(c)}return{decode:s,close:()=>{r(),e.clear()}}}var xa="./room/leaders.webp";function ya(e){let o=e*9/16,n=[];for(let t of Object.keys(fe)){let r=t==="natura"||t==="byte",a=r?e:o,i=r?o:e,s=[Qe(t)];t!=="natura-v"&&s.push(Ue(t)),t==="gong"&&s.push(Ue(t,!0)),t.startsWith("natura")||s.push(...fe[t].pair.map(c=>"./frame/"+c+".webp"));for(let c of s){let u=n.length,f=u%5*e,p=Math.floor(u/5)*e;n.push({name:c,x:f,y:p,w:a,h:i})}}return n}var ar=e=>"./frame/"+e+".webp",wa=(e,o)=>(e!=="natura"&&e!=="byte")===o?[]:fe[e].pair.map(ar);function Ma(){let e=new Map,o=new Set,n=ha(),t=new Map,r=new Map,a=!1,i;function s(l){let{data:v,width:w,height:m}=l.image;if(!(a||!v)){for(let{name:d,x:g,y:H,w:z,h:P}of ya(w/5)){let h=new Uint8Array(z*P*4),B=g+(m-H-P)*w;for(let L=0;L<P;L++){let ae=(B+L*w)*4;h.set(v.subarray(ae,ae+z*4),L*z*4)}let V=Pt(h.buffer,z,P);r.set(d,V),o.add(V)}l.dispose()}}return{get:l=>(e.has(l)||e.set(l,n.decode(l).then(v=>{if(a)throw v.dispose(),Error("Closed");return t.set(l,v),o.add(v),v}).catch(async v=>{e.delete(l),i&&!a&&await i;let w=r.get(l);if(!a&&w)return w;throw v})),e.get(l)),release:()=>{a=!0,n.close(),o.forEach(l=>l.dispose()),o.clear(),e.clear(),r.clear(),t.clear()},arm:()=>i??=n.decode(xa).then(s).catch(()=>{}),current:l=>t.get(l)??r.get(l)}}function ba(e,o,n){let t,r,a,i=0,s=!1,c=0,u=!1,f=!1,p,l;function v(){i++,t&&(c&&t.cancelVideoFrameCallback?.(c),c=0,u=!1,f=!1,t.pause(),t.onloadedmetadata=t.onloadeddata=t.onplaying=t.onseeked=t.onerror=null,r?.dispose(),t.removeAttribute("src"),t.load(),t.remove(),t=a=r=p=l=void 0)}function w(g){if(s=g,!t)return;if(!g){t.pause(),f=!1;return}if(f||!t.paused||t.error)return;let H=i;f=!0,t.play().catch(()=>{i===H&&o()}).finally(()=>{i===H&&(f=!1)})}function m(g){l=g,p&&g&&g.tune(p,!0)}function d(g,H,z){if(a===g&&t)return;v();let P=i;a=g,l=H;let h=t=document.createElement("video");h.className="decoder",h.tabIndex=-1,h.setAttribute("muted",""),h.setAttribute("playsinline",""),h.setAttribute("aria-hidden","true"),h.defaultMuted=h.muted=h.loop=h.playsInline=!0,h.disableRemotePlayback=!0,h.disablePictureInPicture=!0,h.preload="auto",e.prepend(h);let B=!1,V=()=>{P!==i||!B||u||h.readyState<2||h.seeking||h.error||!h.videoWidth||!h.videoHeight||r||(r=ho(h,L=>{P===i&&(p=L,l.tune(L,!0),u=!0,o())}))};h.onloadedmetadata=()=>{P===i&&(h.currentTime=Math.max(0,Math.min(h.duration-.07,z)),B=!0,w(s))},h.onplaying=h.onseeked=h.onloadeddata=()=>{P!==i||!B||h.seeking||u||(h.requestVideoFrameCallback&&!h.paused?c||(c=h.requestVideoFrameCallback(()=>{c=0,V()})):V())},h.onerror=()=>{P===i&&(u=!1,l.uniforms.mixTo.value=0,o(),n(h))},h.src="./proxy/"+g+".mp4",s&&w(!0)}return{get media(){return t},get stats(){return r?.stats},get time(){return r?.time??t?.currentTime??0},get ready(){return u&&t?.readyState>=2},get id(){return a},attach:m,toggle:w,start:d,close:v}}function Ta(e,o,n,t,r=!0){let a=ba(n,t,x),i=ba(n,t,x),s=0,c=!1,u=matchMedia("(hover:hover) and (pointer:fine)"),f=-1,p=-1,l=0,v=0,w=T=>T===1?-1:T===2?1:T===3?-2:2,m=null,d=null,g=0,H=0,z=0,P=0,h=0,B=0,V=!1,L=!0,ae=!1,U=!1,b=()=>e.displays[0]===e.vertical,R=(T,F)=>[qe(T,F),qe(T-1),qe(T+1),qe(T-2),qe(T+2)],Z=()=>[...e.displays,e.tubeLL,e.tubeRR],ne=()=>[b()?e.booth:e.main,e.left,e.right,e.lowerLeft,e.lowerRight];function x(T){ae||T!==a.media||!V||!L||c||s||(s=setTimeout(()=>{s=0,T===a.media&&navigator.onLine!==!1&&j()},1940))}function j(){if(ae||!V||!L||!m||!a.media?.error||m.index!==g||document.hidden)return;clearTimeout(s),s=0,c=!0,a.close();let T=Z()[0];T.uniforms.signalMap.value=T.uniforms.photo.value,T.uniforms.mixTo.value=0,U=!1,_(m.index,b(),0,!0)}window.addEventListener("online",j);function k(T=!0){if(p>0){let F=Z()[p],ie=F.uniforms;ie.mixTo.value=0,ie.signalMap.value=ie.photo.value;let Q=m?.slugs[p];Q&&e.steady(e.signal,ne()[p],Tt(Q,m.vertical&&p===2)||Q)}T&&i.id&&i.close(),p=-1,v=0}function C(T,F=!0){V=T,L=F,m&&L&&V&&!a.id&&a.start(m.id,e.displays[0],m.from),a.toggle(V&&L),V&&L&&a.media?.error&&!c&&x(a.media),(!V||!L)&&(k(),f=-1,l=0)}function _(T,F=b(),ie=0,Q=!1){let M=++B,S=R(T,F),q=S[0];g=T,d=null;let W=S.map((ce,ee)=>ee?Ue(ce,F&&ee===2):Qe(ce)),$=wa(q,F),G=[...W,...$],oe=Promise.all(G.map(o.get)),O=ce=>{if(ae||M!==B)return!1;let ee={key:M,slugs:S,images:ce,id:q,index:T,direction:ie,vertical:F};return Q||!m||m.vertical!==F||!V?(K(ee),P=0):(P=1,H=0,d=ee),t(),!0},X=m&&G.map(o.current);if(X&&X.every(Boolean)){let ce=O(X);return oe.then(ee=>{if(ae||M!==B)return;if(d?.key===M){d.images=ee;return}if(m?.key!==M||m.vertical!==b())return;let ve=Z();for(let I=0;I<ve.length;I++){if(m.images[I]===ee[I])continue;let ue=ve[I];ue.tune(ee[I],!1,fe[S[I]].focus),(I?I!==p:!a.id)&&(ue.uniforms.signalMap.value=ee[I])}ve[0].triptych(ee[5],ee[6],fe[q].trim),m.images=ee,Y(m),t()}).catch(()=>{}),Promise.resolve(ce)}return oe.then(O).catch(()=>{if(M===B&&!ae){g=m?.index??0;let ce=Z();(!m||F!==m.vertical)&&ce[0].tune(e.displays[0].uniforms.photo.value),t()}return!1})}function Y({images:T,slugs:F,vertical:ie}){let Q=h=e.camera.aspect,M=(W,$,G,oe)=>{let O=e.displays[W],X=O.uniforms;O.tune(T[W],!1,fe[F[W]].focus),X.cropA.value.multiplyScalar($),oe===void 0?(X.centerA.value.x+=(1-$)*.5,X.centerA.value.y+=(1-$)*.05):X.centerA.value.set(G?$*.5:1-$*.5,1-oe)};if(!ie){F[2]==="gong"&&M(2,.864-.046*bt(1.59,1.056,Q));return}let S=bt(.464,.559,Q),q=bt(.559,.836,Q);F[1]==="heritage"&&M(1,.468+.038*S+.361*q,!0,.409+.007*S+.058*q),F[2]==="gong"&&(M(2,.54+.103*S+.235*q,!1,.561-.013*q),e.displays[2].uniforms.centerA.value.x=.687-.019*S-.135*q)}function K(T){let{images:F,slugs:ie,id:Q,index:M,vertical:S}=T,q=m?.index===M,W=p>0&&i.id===Q&&i.ready&&i.media&&!i.media.error,$=W?i.time:q?a.media?.currentTime??m.from:fe[Q].time;if(!m||m.id!==Q||m.vertical!==S){if(clearTimeout(s),s=0,c=!1,m){let O=m.vertical?e.vertical:e.glass;O.uniforms.mixTo.value=0,O.uniforms.signalMap.value=O.uniforms.photo.value}a.close(),U=!1}if(k(!W),f=-1,l=0,W){let O=a;a=i,i=O}let G=Z(),oe=ne();for(let O=0;O<G.length;O++){let X=ie[O],ce=G[O];ce.tune(F[O],!1,fe[X].focus),O?(ce.uniforms.signalMap.value=F[O],e.steady(e.signal,oe[O],Tt(X,S&&O===2)||X)):(ce.triptych(F[5],F[6],fe[Q].trim),a.id||(ce.uniforms.mixTo.value=0,ce.uniforms.signalMap.value=F[O]))}Y(T),m={...T,from:$},W&&(a.attach(G[0]),a.toggle(L&&V),G[0].uniforms.mixTo.value=1,U=!0,z=-1),L&&V&&!a.id&&(a.start(Q,G[0],$),a.toggle(!0))}function J(T,F,ie){let Q=r&&u.matches&&V&&L&&ie&&m.vertical===b()&&F>0&&F<5?F:-1,M=m.index!==g,S=p>0&&M&&i.id===qe(g,b());if(Q!==f&&(f=Q,l=0),l+=T,p>0){let G=S||p===f&&!M,oe=G&&i.ready;v+=((oe?1:0)-v)*(ie?-Math.expm1(-T*(oe?15:23)):1);let O=Z()[p],X=O.uniforms;G&&(i.id===m.slugs[p]&&(X.cropB.value.copy(X.cropA.value),X.centerB.value.copy(X.centerA.value)),oe&&e.drive(e.signal,ne()[p],i.id,i.time,.928,!0)),X.mixTo.value=v>.999?1:v,!G&&v<.025&&k()}if(f<=0||p!==-1||M||P||l<.183)return;p=f;let q=m.index+w(p),W=qe(q,b()),$=R(q,b()).map((G,oe)=>oe?Ue(G,b()&&oe===2):Qe(G));for(let G of[...$,...wa(W,b())])o.get(G).catch(()=>{});i.start(W,Z()[p],b()&&p===2&&W==="gong"?23.14:fe[W].edge??fe[W].time),i.toggle(!0)}let me=[.016,.134,.192,.213,.258],Me=e.lights.signPower.value,re=!1;function ge(T,F,ie=-1,Q=!0,M=!0,S=1){if(!m)return;h!==e.camera.aspect&&m.vertical===b()&&Y(m),P&&(H+=T,d&&(H>=.074||!Q)&&(K(d),d=null),(H>=.38||!Q)&&(P=0));let q=e.displays[0],W=m.id,$=q.uniforms;a.media?.error&&(U=!1),a.ready&&a.id===W&&!U&&(U=!0,z=F),$.mixTo.value=U&&a.id===W?D(F,z,z+.229):0;let oe=!!($.mixTo.value>0&&a.media),O=P?D(H,0,.074)*(1-D(H,.074,.318)):0,X=P?1-.862*D(H,.011,.078)*(1-D(H,.078,.241)):1;(p>=0||ie>0||f>0)&&J(T,M?ie:-1,Q);let ce=Z(),ee=ne();if(S<1||re){re=S<1;let I=D(S,.192,.621);e.lights.signPower.value=Me*(.022+.978*I),e.smokeM.uniforms.opal.value.y=.723*(1-D(S,.341,.762))}for(let I=0;I<ce.length;I++){let ue=ce[I].uniforms,Se=me[I];ue.startup.value=S>=1?1:Math.max(0,Math.min(1,(S-Se)/(I?.322:.425)));let $e=I===ie?1:0;ue.hover.value+=($e-ue.hover.value)*(Q?-Math.expm1(-T*13):1),ee[I].uniforms.tally.value=I?ue.hover.value*(1-.83*O):1-.91*O,ue.shift.value=O*(I?.44:1),ue.hold.value=I?.61+.39*X:X}let ve=b()?e.booth:e.main;e.drive(e.signal,ve,W,oe?a.time:m.from,1-.75*O,oe&&!a.media.paused,oe),Bo(e,ve,W,$.layoutMode.value,e.signal,O);for(let I of["trayL","trayR"])if(e.gear[I]){let ue=ve.uniforms.level.value;e.gear[I].uniforms.level.value.set(I==="trayL"?ue.x:ue.y,0)}}function he(){C(!1,!1),clearTimeout(s),s=0,m&&a.ready&&(m.from=a.time),a.close(),U=!1;for(let T of[e.vertical,e.glass])T.uniforms.mixTo.value=0,T.uniforms.signalMap.value=T.uniforms.photo.value}function Te(){ae=!0,clearTimeout(s),window.removeEventListener("online",j),B++,k(),a.close(),o.release()}return{select:_,run:C,tick:ge,resetOutput:he,release:Te,get preview(){return i.media},get stats(){return a.stats},get state(){return m},get requested(){return g},get media(){return a.media},get switching(){return P}}}var La=Math.min,Kt=Math.max,rr=e=>La(1,Kt(e,0)),Ht=.343,Bt=new De,Jt=new vo,Xt=new Ge,ka=new we;function nr(e,o=1/0){ka.copy(e.mesh.matrixWorld).invert(),Xt.copy(Jt.ray).applyMatrix4(ka);let{w:n,h:t,r,curve:a}=e,i=Xt.origin,s=Xt.direction,c=e.uniforms.transport.value,u=a*(1-c)*.702*4/(n*n),f=a*(1-c)*.527*4/(t*t),p=u*s.x*s.x+f*s.y*s.y,l=s.z+2*(u*s.x*i.x+f*s.y*i.y),v=i.z+u*i.x*i.x+f*i.y*i.y-(a*(1-c)+c*3.625),w=l*l-4*p*v;if(w<0||l>=0)return 1/0;let m=Math.abs(p)<1e-10?-v/l:2*v/(-l+Math.sqrt(w));if(m<0||m>=o)return 1/0;let d=Kt(0,Math.abs(i.x+s.x*m)-n*.5+r),g=Kt(0,Math.abs(i.y+s.y*m)-t*.5+r);return d*d+g*g<r*r?m:1/0}function za(e,o,n=1){let t=matchMedia("(pointer:coarse)").matches,r=t?176e4:211e4,a=window.devicePixelRatio||1;return La(Math.max(a,1.14),t?2.16:1.55,Math.sqrt(r/(e*o)))*n}async function Sn({canvas:e,mount:o,width:n,height:t,index:r=0,invalidate:a,allow:i,playing:s,allowHover:c=!0}){let u=Ma();u.arm();let f=pe(n/t),p=i&&s;p&&(u.get("./room/contact-"+(f?"tall":"wide")+".webp").catch(()=>{}),u.get("./stills/"+(f?"natura-v":"natura")+"-card.webp").catch(()=>{}));let l=await aa(e,{ratio:za(n,t),alpha:!0,msaa:2,partial:!0,photo:u.get,outer:n/t>1.635,dirty:a}),v=So(l.gear),w=Ta(l,u,o,a,c),m=va(l,u),d=0,g=!1,H=!1,z=null,P=1,h=!1,B=n,V=t,L=B/V,ae=s,U=i,b=-1,R=r,Z=!0,ne=pe(L),x=!1,j=0,k=!1,C=null,_=new Map,Y=async()=>{if(h)return;let M=pe(L);_.has(M)||_.set(M,m.load(L).catch(S=>{throw _.delete(M),S})),await _.get(M),!(h||pe(L)!==M)&&(m.resize(L),m.pose(0),await m.compile(),!(h||pe(L)!==M)&&(x=!0,a()))};function K(){z||x||h||!U||(z=Y().catch(()=>{x=!1}).finally(()=>{z=null,!h&&_.has(pe(L))&&!x&&a()}))}function J(M,S=!0){ae=M,U=S,w.run(ae&&Z,U),H&&U&&!z&&!x&&M&&K()}let me="";function Me(M){let S=M?.source;!S||me===S||(me=S,m.prepare(S)?.then(a))}function re(M,S=0,q=!1){return R=M,w.select(M,ne,S,q||!U)}await re(r,0,!0),p&&K(),await l.compile(),z&&await Promise.race([z,new Promise(M=>setTimeout(M,486))]),H=!0,J(ae,U);function ge(M,S,q=P){let W=pe(M/S);B=M,V=S,L=B/V,P=q,l.resize(B,V,za(B,V,q)),L>1.635&&!l.gear.trayL&&l.ensureOuter().then(a).catch(()=>{}),m.resize(L),ne!==W&&(x=!1,ne=W,re(R,0,!0),U&&!z?K():z?.then(K)),a()}function he(M,S){if(!k||M<0||M>B||S<0||S>V)return-1;if(Bt.set(M*2/B-1,1-S*2/V),g)return!x||d<=.391||d>=.967||C&&(M<B*C[3]||M>B*(1-C[1])||S<V*C[0]||S>V*(1-C[2]))?-1:m.hit(Bt.x,Bt.y);if(d>.31)return-1;Jt.setFromCamera(Bt,l.camera);let q=ne?[...l.displays,l.tubeLL,l.tubeRR]:l.displays,W=1/0,$=-1;for(let G=0;G<q.length;G++){let oe=nr(q[G],W);oe<W&&(W=oe,$=G)}return $>=0&&v(Jt.ray,W)?-1:$}function Te({dt:M,t:S,p:q,x:W,y:$,boot:G=1,arrival:oe=1,throwX:O=0,hover:X=-1,motion:ce=!0,landing:ee,visual:ve=!0}){d=q,(Z&&q>.524||!Z&&q<.493)&&(Z=!Z,w.run(ae&&Z,U)),b=X<5?X:-1,w.tick(M,S,b,ce,P>.75&&d<.114&&oe>.65,oe);let I;if(g=q>=Ht,!g)j=q/Ht,l.trim(),l.pose(j,W,$,S,G,O),l.render();else if(x){let ue=rr((q-Ht)/(1-Ht));l.lights.time.value=S;let Se=!ee?.source||m.ready(ee.source);I=da(ue,L,Se?ee:{type:ee.type,x:.351,y:.546,width:.532,height:.513},ve&&Se),C=I.cut,l.trim(I),m.fields.hotFrame.value=X>=10?X-40:-99,m.pose(ue,I),m.render()}else I={cut:[0,0,0,0],veil:1-D(q,.409,.75)},l.trim(I),l.pose(1,0,0,S),l.render();return k=!0,I}let T=!1;function F(){T||h||!U||ae||l.waiting||l.broken||(T=!0,K(),k||Te({dt:.0167,t:0,p:0,x:0,y:0,motion:!1,hover:-1}))}function ie(){T=!1,ae=!1,w.resetOutput(),m.release(),l.detach(),k=!1}function Q(){h=!0,w.release(),m.release(),l.dispose()}return{resize:ge,matchPlate:l.matchPlate,paint:Te,warm:F,detach:ie,dispose:Q,run:J,choose:re,hit:he,prepare:Me,get waiting(){return l.waiting},get broken(){return l.broken},get filmReady(){return x},get media(){return w.media},get vertical(){return ne},get quality(){return P},get switching(){return w.switching},get fraction(){return m.fraction},get programme(){return w}}}export{za as density,Sn as makeStudio};
