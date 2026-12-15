import { part } from "./pavilion";
export const quad = `
in vec3 position;
out vec2 uv;
void main(){
 uv=position.xy*.5+.5;
 gl_Position=vec4(position.xy,0.,1.);
}`;

const common = `
precision highp float;
precision highp sampler2D;
uniform sampler2D source, aux;
uniform float dt;
uniform vec2 impulse;
uniform vec4 path;
in vec2 uv;
layout(location=0) out vec4 result;

vec2 cell(){return 1./vec2(textureSize(source,0));}
vec2 edge(vec2 v){
 vec2 d=cell()*.51;
 if(uv.x<d.x||uv.x>1.-d.x)v.x=0.;
 if(uv.y<d.y||uv.y>1.-d.y)v.y=0.;
 return v;
}
float wake(){
 vec2 a=(uv-path.xy)*vec2(1.,.5);
 vec2 b=(path.zw-path.xy)*vec2(1.,.5);
 vec2 r=a-b*clamp(dot(a,b)/max(dot(b,b),1e-9),0.,1.);
 float speed=length(impulse);
 float radius=.032+.011*speed;
 return exp(-dot(r,r)/(radius*radius))*(1.-exp(-speed*dt*58.));
}
`;

export const velocity =
  common +
  `
void main(){
 vec2 v=texture(source,uv).xy;
 v=texture(source,uv-v*vec2(1.,2.)*dt).xy*exp(-3.4*dt);
 vec2 axis=vec2(-impulse.y,impulse.x);
 float wave=sin(dot(uv,vec2(86.,47.)))+.45*sin(dot(uv,vec2(177.,-83.)));
 v+=wake()*(impulse*.54+axis*.38*wave);
 result=vec4(edge(clamp(v,vec2(-1.6),vec2(1.6))),0.,0.);
}`;

function stencil(body: string) {
  return (
    common +
    `
 void main(){
 vec2 x=vec2(cell().x,0.),y=vec2(0.,cell().y);
 vec2 l=texture(source,uv-x).xy,r=texture(source,uv+x).xy;
 vec2 b=texture(source,uv-y).xy,t=texture(source,uv+y).xy;
 ${body}
 }`
  );
}

export const curl = stencil("result=vec4(.5*(r.y-l.y-t.x+b.x),0.,0.,0.);");
export const confine = stencil(`
 vec2 n=vec2(abs(t.x)-abs(b.x),abs(l.x)-abs(r.x));
 vec2 force=n/max(length(n),.0001)*texture(source,uv).x*24.;
 vec2 v=texture(aux,uv).xy+clamp(force,vec2(-3.),vec2(3.))*dt;
 result=vec4(edge(v),0.,0.);
`);
export const divergence = stencil(
  "result=vec4(.5*(r.x-l.x+t.y-b.y),0.,0.,0.);",
);
export const pressure = stencil(`
 float p=(r.x+l.x+t.x+b.x-texture(aux,uv).x)*.25;
 result=vec4(p*exp(-.38*dt),0.,0.,0.);
`);
export const project = stencil(`
 vec2 v=texture(aux,uv).xy-.5*vec2(r.x-l.x,t.x-b.x);
 result=vec4(edge(clamp(v,vec2(-1.6),vec2(1.6))),0.,0.);
`);
export const dye =
  common +
  `
void main(){
 vec2 offset=texture(aux,uv).xy*vec2(1.,2.)*dt;
 float ink=texture(source,uv-offset).r*exp(-3.8*dt);
 result=vec4(min(1.,ink+wake()*2.),0.,0.,0.);
}`;

const projection = `
uniform vec2 gaze;
uniform vec2 orbit, section;
const float terrace=${part.terrace}., lowerRoof=${part.lowerRoof}., upperRoof=${part.upperRoof}.;
const float spine=${part.spine}., screenFins=${part.screen}., upper=${part.upper}., upperFins=${part.upperScreen}.;
vec3 assembled(vec4 anchor){
 float groupId=floor(anchor.w);
 float offset=0.;
 if(groupId==upperRoof) offset=.108;
 if(groupId>=upper) offset=.047;
 if(groupId==terrace) offset=-.083;
 if(groupId==screenFins||groupId==${part.enclosure}.) offset=-.033;
 vec3 point=anchor.xyz;
 point.y+=section.x*(offset-.014);
 point.xy*=1.-.24*section.x;
 return point;
}
vec2 screen(vec3 p){
 vec2 a=orbit+gaze*.13;
 vec3 q=vec3(p.xy,(p.z-1.)*1.4);
 q.xz=mat2(cos(a.x),sin(a.x),-sin(a.x),cos(a.x))*q.xz;
 q.yz=mat2(cos(a.y),sin(a.y),-sin(a.y),cos(a.y))*q.yz;
 p=vec3(q.xy,1.+q.z/1.4);
 return .5+p.xy*vec2(1.,2.)/max(.35,p.z);
}`;

export const particles =
  common +
  projection +
  `
uniform sampler2D anchors, flow, density;
layout(location=1) out vec4 speed;
void main(){
 vec4 origin=texture(anchors,uv);
 vec3 delta=texture(source,uv).xyz;
 vec3 v=texture(aux,uv).xyz;
 vec3 p=assembled(origin)+delta;
 vec2 at=screen(p);
 float ink=texture(density,at).x;
 vec2 field=texture(flow,at).xy;
 float phase=fract(origin.w)*6.283185+sin(73.*p.x+95.*p.y);
 vec3 drift=vec3(field,0.)+length(field)*vec3(.38*cos(phase),.5*sin(phase),sin(phase*2.));
 vec3 force=drift*(14.+9.*fract(origin.w))*p.z*ink;
 v=(v+(force-53.*delta)*dt)*exp(-8.6*dt);
 delta=clamp(delta+dt*v,vec3(-.2),vec3(.2));
 if(any(isnan(delta))||any(isinf(v))){delta=vec3(0.);v=vec3(0.);}
 result=vec4(delta,ink);
 speed=vec4(v,0.);
}`;

export const vertex =
  `
precision highp float;
precision highp sampler2D;
uniform sampler2D displacement;
uniform float pointSize;
in vec4 position;
in vec3 tint;
out vec3 light;
` +
  projection +
  `
void main(){
 int n=textureSize(displacement,0).x;
 vec4 state=texelFetch(displacement,ivec2(gl_VertexID%n,gl_VertexID/n),0);
 vec3 p=assembled(position)+state.xyz;
 gl_Position=vec4(2.*screen(p)-1.,0.,1.);
 float size=pointSize*(.84+.32*fract(position.w))*inversesqrt(p.z);
 gl_PointSize=max(1.45,size);
 float groupId=floor(position.w);
 bool slab=groupId>=terrace&&groupId<=upperRoof;
 bool vertical=groupId==spine||groupId==screenFins||groupId==upperFins;
 vec3 accent=mix(vec3(1.),slab?vec3(1.7,1.29,.94):vec3(.39,.48,.56),section.x);
 accent=mix(accent,vertical?vec3(1.95,1.64,1.24):vec3(.38,.47,.56),section.y);
 light=accent*tint*min(1.,size*size/2.1)*(1.05+.71*state.w)*clamp(1.05-.38*(p.z-1.),.92,1.14);
}`;
export const fragment = `
precision highp float;
in vec3 light;
out vec4 color;
void main(){
 vec2 r=gl_PointCoord*2.-1.;
 float d=dot(r,r);
 color=vec4(light, .72*(1.-smoothstep(0.,.42,d))+.28*(1.-smoothstep(.0,1.,d)));
}`;
