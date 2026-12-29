  var Ga = `#version 300 es
precision highp float;
precision highp int;
uniform vec3 sun, eye, right, up, forward;
uniform vec2 viewport;
uniform float focal, center, span;
uniform int cut;
uniform vec3 fan;
vec3 solar(vec3 p){
 vec3 r=normalize(cross(sun,vec3(0,1,0))),u=cross(r,sun);
 p.y-=center;
 return vec3(2.*dot(r,p)/span,2.*dot(u,p)/span,-dot(sun,p)/140.);
}
`,
    Al = `
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in uvec2 info;
`,
    Sl =
      Ga +
      Al +
      `
void main(){
 int m=int(info.y&255u);
 gl_Position=m==6?vec4(2,2,2,1):vec4(solar(pos),1.);
}`,
    Ml =
      Ga +
      Al +
      `
out vec3 world;
flat out vec3 n, albedo;
flat out int mat, gid;
void main(){
 gid=int(info.y>>8);mat=int(info.y&255u);
 world=pos;n=normal;
 albedo=vec3((info.x>>16)&255u,(info.x>>8)&255u,info.x&255u)/255.;
 vec3 d=pos-eye;
 float depth=dot(d,forward);
 vec2 at=vec2(dot(d,right),dot(d,up));
 if(cut==-2)at+=fan.xy*float(gid-14);
 // Estate cameras orbit at 174 units. Map 64..320 to the depth buffer
 // so thin panes and lane markings stay distinct throughout the orbit.
 // Preserve the near plane used for walking up to furniture indoors.
 float clipZ = cut < 0 ? 1.5*depth - 160. : depth*1.00024-.102;
 gl_Position=vec4(at*2.*focal/viewport,clipZ,depth);
 if((cut==-4&&(int(fan.x)==11?gid<11:gid!=int(fan.x)))||(cut==-2&&gid<11)||(cut==-3&&gid>=11)||(cut>=21&&gid!=cut)||(cut<21&&gid>=21&&gid<=27))gl_Position=vec4(2,2,2,1);
}`,
    Pl = `
float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 uv){
 return .52*noise(uv)+.28*noise(uv*2.06)+.14*noise(uv*4.24)+.06*noise(uv*8.61);
}
float day(){return smoothstep(-.15,.13,sun.y);}
float dusk(){return 1.-smoothstep(.02,.49,abs(sun.y));}
vec3 sky(vec3 ray){
 float t=max(0.,ray.y),halo=max(0.,dot(ray,sun)),sunset=dusk();
 vec3 horizon=mix(vec3(.89,.94,1.),vec3(1.,.54,.26),sunset);
 vec3 blue=mix(vec3(.19,.49,.84),vec3(.18,.23,.46),sunset);
 vec3 col=mix(horizon,blue,sqrt(smoothstep(-.09,.68,t)));
 vec2 clouds=ray.xz/(t+.07);
 col=mix(col,mix(vec3(1.,.98,.96),vec3(1.,.72,.57),sunset),smoothstep(.51,.72,fbm(clouds*1.4+3.1))*smoothstep(0.,.21,t)*.86);
 float star=step(.9987,hash(floor(ray.xz*710.)))*smoothstep(.18,.8,t);
 vec3 night=mix(vec3(.13,.176,.28),vec3(.018,.036,.09),sqrt(t))+star*.4;
 return mix(night,col,day())+vec3(1.,.82,.51)*day()*(.4*pow(halo,14.)+.26*pow(halo,220.)+2.*smoothstep(.99988,.99999,halo));
}
`,
    Cl =
      Ga +
      Pl +
      `
precision highp sampler2DShadow;
uniform int night6;
uniform vec3 dimensions6[4];
// Road coordinates are lateral offset and forward distance from the bumper.
float lowBeam(vec2 pos){
 float z=pos.y-1.78;
 if(z<0.||z>10.) return 0.;
 float spread=.19+.155*z;
 vec2 ray=(pos.xx+vec2(-.5,.5))/spread;
 vec2 cones=exp(-ray*ray);
 return dot(cones,vec2(.75))*smoothstep(.0,.95,z)*(1.-smoothstep(2.,10.,z))/(1.+.052*z*z);
}
float lampPool(vec2 p){
 vec2 d=vec2(abs(p.x)-3.57,p.y-sign(p.x)*clamp(round(abs(p.y)/8.),1.,3.)*8.);
 return exp(-.148*dot(d,d));
}
uniform sampler2DShadow shadowMap;
uniform vec3 stretch;
uniform int lamps[7], study, walk;
uniform vec4 blocks[64];
uniform float power,kelvin,exposure;
in vec3 world;
flat in vec3 n,albedo;
flat in int mat,gid;
layout(location=0) out vec4 colourOut;
layout(location=1) out vec4 metricOut;
float visibility(vec3 p,vec3 N,float nd){
 if(sun.y<=0.||nd<=.001)return 0.;
 float texel=1./float(textureSize(shadowMap,0).x);
 vec3 a=solar(p+N*(.001+span*texel*.86))*.5+.5;
 if(any(greaterThan(abs(a.xy-.5),vec2(.499))))return 1.;
 a.z-=(.002+.58*span*texel)/280.;
 float s=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)
  s+=texture(shadowMap,a+vec3(vec2(i,j)*1.54*texel,0.));
 return s/9.;
}
float seam(float k,float w){
 float a=max(.0004,fwidth(k));return 1.-smoothstep(w-a,w+a,abs(fract(k+.5)-.5));
}
float surface(vec2 uv){
 float tex=1.;
 if(mat==1||mat==8){
  vec2 st=mat==8?uv.yx:uv;
  float x=st.x*5.4,j=floor(x),y=st.y*.47+hash(vec2(j,8.));
  float wave=(fbm(st*vec2(4.,.76))-.5)*1.88;
  float grain=noise(vec2(x*14.+wave*4.,st.y*3.));
  tex=.82+.17*hash(vec2(j,floor(y)))+.12*noise(vec2(x*4.+wave,st.y))+.07*grain+.025*cos((x*14.+wave*2.)*6.);
  tex*=1.-.28*max(seam(x,.008),seam(y,.00095));
 }else if(mat==2||mat==7){
  vec2 tile=uv*(mat==2?vec2(.95,2.45):vec2(1.25));
  if(mat==2)tile.x+=floor(tile.y)*.5;
  tex=.89+.09*hash(floor(tile))+.09*fbm(uv*15.)-.17*max(seam(tile.x,.002),seam(tile.y,.003));
 }else if(mat==3)tex=.61+.46*fbm(uv)+.27*noise(uv*33.);
 else if(mat==12){
  float weave=sin(uv.x*960.)*sin(uv.y*960.)*clamp(1.-length(fwidth(uv))*105.,0.,1.);
  tex=.9+.15*noise(uv*110.)+.046*weave+.05*noise(uv*6.);
 }else if(mat==13){
  float vein=abs(sin(dot(uv,vec2(2.4,3.1))+4.5*fbm(uv*2.)+noise(uv*12.)*.2));
  tex=.91+.11*noise(uv*3.)-.22*exp(-vein*15.)-.07*exp(-vein*3.);
 }else if(mat==14)tex=.81+.17*noise(uv*vec2(8.,460.));
 else if(mat==15)tex=.86+.16*fbm(uv*4.)+.09*noise(uv*84.);
 else if(mat==16)tex=.93+.12*noise(uv*70.)-.17*seam(uv.x*1.9,.01);
 else if(mat==17)tex=.84+.18*fbm(uv*96.);
 else tex=cut<0 ? 1. : .98+.04*noise(uv*48.);
 return tex;
}
// Shadow maps are baked for the complete property. Each downlight has
// its own perspective, including at night when there is no solar pass.
uniform highp sampler2DArray localDepth;
uniform int profile;
uniform vec4 accents[56];
vec3 fixture(int j,int l){
 if(j<8){
  int r=j/2;
  return vec3((r<2?-1.:1.)*(j%2==0?3.02:5.65),3.012,r%2==0?2.34:-2.10);
 }
 if(j<10)return vec3(profile==1&&l==0?(j==8?-1.:1.):0.,3.012,0.);
 if(j<12)return vec3(0.,3.012,j==10?3.45:-3.45);
 return vec3((j<14?-1.:1.)*(j%2==0?2.54:5.2),3.012,5.26);
}
float localShadow(vec3 d,int l,int j,float nd){
 if(d.y<.06)return 1.;
 vec2 uv=.5-d.xz/(2.96*d.y);
 float edge=max(abs(uv.x-.5),abs(uv.y-.5));
 if(edge>.488)return 1.;
 float test=(d.y-.021-d.y*.017/max(nd,.17))*.25;
 vec2 at=uv*256.-.5;
 ivec2 cell=ivec2(floor(at))+ivec2(j%4,j/4)*256;
 vec2 f=fract(at);
 float sum=0.;
 for(int y=-1;y<=2;y++){
  float wy=y==-1?1.-f.y:y==2?f.y:1.;
  for(int x=-1;x<=2;x++){
   float wx=x==-1?1.-f.x:x==2?f.x:1.;
   float z=texelFetch(localDepth,ivec3(cell+ivec2(x,y),l),0).r;
   sum+=wx*wy*step(test,z);
  }
 }
 return mix(sum/9.,1.,smoothstep(.415,.488,edge));
}
float downlight(int index,int fl,vec3 p,vec3 N,vec3 V,float gloss){
 vec3 a=fixture(index,fl)-p;
 vec3 d=a*stretch;
 float d2=dot(d,d);
 vec3 L=d*inversesqrt(.0001+d2);
 float nd=max(0.,dot(L,N));
 if(nd<=.001)return 0.;
 float spot=.14+.86*pow(clamp((L.y-.05)*1.16,0.,1.),2.);
 float shine=pow(max(0.,dot(N,normalize(L+V))),56.)*gloss;
 float direct=(spot*nd+shine*.8)*5.9/(1.25+d2);
 return direct*(.10+.9*localShadow(a,fl,index,nd));
}
float accentLux(vec3 p,vec3 N,int fl,int id){
 float lux=0.;
 for(int i=0;i<2;i++){
  vec4 light=accents[fl*8+id*2+i];
  if(light.w<.5)break;
  vec3 d=(light.xyz-p)*stretch;
  float nd=max(0.,dot(N,normalize(d)));
  if(light.w<1.5)lux+=(.16+nd*.84)*.45/(.19+dot(d,d));
  else if(d.y>0.)lux+=clamp(d.y,0.,1.)*(.14+nd)*.95/(.31+dot(d,d));
 }
 return lux;
}
void main(){
 vec3 V=normalize(eye-world),N=dot(n,V)<0.?-n:n;
 vec3 p=world/stretch;
 int fl=profile==2?0:clamp(int(floor((p.y+.12)/3.4)),0,6);
 p.y-=float(fl)*3.4;
 float dist=dot(world-eye,forward);
 uint code=uint(clamp(dist*32768.,1.,16777215.));
 metricOut=vec4(code>>16,(code>>8)&255u,code&255u,uint(min(gid,255)))/255.;
 vec2 uv=vec2(abs(N.x)>.7?world.z:world.x,abs(N.y)>.7?world.z:world.y);
 float daylight=day(),warm=dusk();
 float nd=dot(N,sun);
 if(mat==4)nd=.29+.68*abs(nd);
 float vis=visibility(world,N,nd);
 if(vis>.001&&vis<.999)vis=mix(vis,.5,.09);
 if(study==1)metricOut.a=vis;
 float intensity=vis*max(nd,0.)*smoothstep(0.,.16,sun.y);
 float tex=surface(uv);
 if(mat==1||mat==8){
   vec2 board=mat==8?uv.yx:uv;
   float ring=sin(260.*board.x+13.*noise(board*vec2(7.,1.2)));
   tex*=1.+.074*ring*(1.-smoothstep(.002,.017,length(fwidth(board))));
 }
 if(mat==7||mat==13){
   float vein=abs(noise(uv*2.+fbm(uv*3.))-.51);
   tex*=1.-.12*exp(-vein*62.)+.035*noise(uv*68.);
 }
 if(mat==0)tex*=cut<0 ? .988+.024*noise(uv*1.6) : .97+.06*noise(uv*27.);
 if(mat==32){
   float ridge=world.z/(.18*dimensions6[2].z);
   float detail=1.-smoothstep(.20,.52,fwidth(ridge));
   tex=.935+.035*noise(uv*2.)+.066*detail*cos(6.2831853*ridge);
 }
 float gloss=mat==14?1.35:mat==13?.88:mat==8?.41:mat==7?.32:mat==1?.24:.024;
 bool room=cut>0&&abs(p.x)<6.96&&p.z<4.46&&p.z> -4.46&&p.y>=-.04&&p.y<3.13;
 float windowLight=smoothstep(1.3,4.6,abs(p.z))*.29+smoothstep(4.5,7.,abs(p.x))*.12;
 float bounce=room?.43+windowLight+.083*N.y:.61+.17*N.y+.042*N.x;
 if(cut>=21)bounce+=.17;
 if(mat==4)bounce-=.08;
 float skyLift=room&&walk==1?1.15:1.;
 vec3 ambient=mix(vec3(.104,.153,.263),mix(vec3(.97,1.,1.045),vec3(1.,.83,.77),warm*.6),daylight)*bounce*skyLift;
 vec3 sunlight=mix(vec3(1.,.936,.796),vec3(1.24,.59,.22),warm)*intensity;
 float spec=pow(max(0.,dot(normalize(sun+V),N)),64.)*gloss;
 vec3 base=albedo*tex;
 vec3 rgb=base*(ambient+sunlight*1.14)+sunlight*spec;
 vec3 refl=reflect(-V,N);
 float fres=pow(1.-max(0.,dot(V,N)),4.);
 if(gloss>.2)rgb+=gloss*(.07+.20*fres)*mix(vec3(.1,.12,.22),vec3(.94,.92,.89),daylight)*(.3+windowLight*2.);
 int id=p.z>4.51?6:p.x< -1.6?(p.z>.17?0:1):p.x>1.6?(p.z>.17?2:3):p.z< -2.36?5:4;
 if(mat>=20&&mat<=26)id=mat-20;
 bool on=cut>0&&(lamps[fl]&(1<<id))!=0;
 vec3 bulb=mix(vec3(1.,.65,.38),vec3(.91,.968,1.),clamp((kelvin-2400.)/4100.,0.,1.));
 if(cut>0&&abs(p.x)<7.16&&p.z<6.25&&p.z> -4.57&&p.y>=-.08&&p.y<(profile==2?5.84:3.22)){
  float lux=0.;
  if(id<4&&(lamps[fl]&16)!=0){
   vec2 a=vec2(abs(p.x)-1.6,p.z-(id%2==0?1.34:-1.34))*vec2(1.22,1.75);
   lux+=.144/(1.+dot(a,a));
  }
  if(on){
   float bounceLight=.167+.093*clamp(p.y*.43,0.,1.)+.03*clamp(N.y+.5,0.,1.);
   if(id==6)bounceLight*=.5;
   if(profile==2&&p.y>3.2)bounceLight*=max(.33,1.-(p.y-3.2)*.27);
   lux+=bounceLight;
   if(id<4){
    lux+=downlight(2*id,fl,p,N,V,gloss)+downlight(2*id+1,fl,p,N,V,gloss)+accentLux(p,N,fl,id);
   }else if(id==4){
    lux+=downlight(8,fl,p,N,V,gloss)+downlight(10,fl,p,N,V,gloss);
    if(profile==1&&fl==0)lux+=downlight(9,fl,p,N,V,gloss);
   }else if(id==5)lux+=downlight(11,fl,p,N,V,gloss);
   else {
    for(int k=12;k<16;k++)lux+=downlight(k,fl,p,N,V,gloss);
    vec3 door=(vec3(0.,3.012,5.12)-p)*stretch;
    lux+=.75*max(0.,dot(normalize(door),N))*5.9/(1.25+dot(door,door));
   }
  }
  rgb+=bulb*power*lux*(base+.028);
 }
 if(mat==6&&on)rgb=bulb*power*2.25;
 // Keep exterior faces cool after dusk, with moonlight falling away from glass.
 if(mat==6&&!on)rgb*=.76;
 // Analytic contact shadows for objects above the floor. The slab also
 // receives light from windows and the ceiling fixtures in this room.
 if((walk==1||cut>=21)&&room&&id<4&&p.y<.07&&N.y>.7){
  float occlusion=0.;
  for(int i=0;i<16;i++){
   vec4 box=blocks[id*16+i];
   if(box.z<=0.)break;
   vec2 dv=abs(world.xz-box.xy)-box.zw;
   float d=length(max(vec2(0.),dv))+min(max(dv.x,dv.y),0.);
   occlusion=max(occlusion,exp(-max(0.,d)*6.5)*(.34+.42*smoothstep(-.04,.21,-d)));
  }
  rgb*=1.-occlusion*.79;
  float distanceToWall=min(abs(abs(p.x)-1.68),min(abs(p.z-.17),6.86-abs(p.x)));
  rgb*=1.-.25*exp(-10.*max(0.,distanceToWall));
 }

 if(room && profile==1 && stretch.x>1.08 && on && id<4){
   float wash=exp(-3.8*abs(p.z-.17)-2.7*abs(2.92-p.y));
   rgb+=base*bulb*power*.28*wash;
 }
 if(mat>=20&&mat<=26)rgb=on?bulb*1.7:vec3(.23,.62,.56);
 if(mat==11&&cut>0&&N.y>.7){
  vec2 q=world.xz*vec2(2.7,4.2);
  vec2 ripple=vec2(fbm(q),fbm(q.yx*1.31+7.3))-.5;
  vec3 surfaceN=normalize(vec3(ripple.x*.39,1.,ripple.y*.45));
  vec3 waterRay=reflect(-V,surfaceN);
  float shine=pow(max(0.,dot(waterRay,sun)),160.);
  float edge=pow(1.-max(dot(V,surfaceN),0.),3.);
  float caustic=pow(1.-min(1.,abs(noise(q*1.7+ripple*3.)-.51)*2.),5.);
  vec3 water=vec3(.024,.38,.47)*(.28+.49*daylight+.66*intensity);
  water+=intensity*(caustic*.20+ripple.y*.19)*vec3(.56,1.,.95);
  rgb=mix(water,sky(waterRay),clamp(.11+.78*edge,.12,.92))+shine*sunlight*1.55;
 }
 if(mat==9&&abs(N.y)<.1){
  vec2 a=vec2((abs(N.z)>.5?world.x:world.z)*.65,world.y*.34);
  if(all(greaterThan(fract(a),vec2(.16,.25)))&&all(lessThan(fract(a),vec2(.79,.79))))
   rgb=daylight<.4&&hash(floor(a))>.7?vec3(.94,.68,.4):rgb*vec3(.34,.48,.58);
 }
 if(cut<0){
  if(mat==18)rgb=mix(rgb,vec3(.39,.57,.66),.44);
  if(mat==10)rgb=mix(rgb,mix(vec3(.09,.24,.32),vec3(.6,.77,.83),smoothstep(.05,2.9,mod(world.y-.36,3.4*dimensions6[gid>=11?1:clamp(gid-1,0,3)].y))),.72);
  if(mat==11)rgb=mix(rgb,vec3(.14,.71,.77),.42);
  if(gid==int(fan.z)&&gid>0)rgb=mix(rgb,vec3(1.,.81,.4),.23);
 }
 if(cut>0&&cut<21)rgb=mix(rgb,mix(vec3(.06,.09,.15),vec3(.83,.91,.96),daylight),smoothstep(18.,105.,dist)*.82);
 if(study==1&&mat!=4&&mat!=6)rgb=mix(rgb,vis>.4?vec3(1.,.684,.12):vec3(.13,.34,.69),.52);
 float alpha=1.;
 if(mat==5){
  alpha=study==1?0.:(walk==1?.075:.23)+.59*fres;
  rgb=mix(vec3(.17,.32,.34)*(.2+.8*daylight),sky(refl),smoothstep(-.12,.17,refl.y));
 }
 if(cut<0 && night6==1){
    rgb=rgb*vec3(.27,.39,.59)+vec3(.012,.021,.048);
    if(gid>0){
      int building=gid>=11?1:clamp(gid-1,0,3);
      vec2 origin=building==0?vec2(-14,-13):building==1?vec2(14,-13):building==2?vec2(-14,12):vec2(14,10.85);
      vec3 local=(world-vec3(origin.x,.36,origin.y))/dimensions6[building];
      float level=floor((local.y+.04)/3.4);
      float y=local.y-level*3.4;
      bool front=abs(N.z)>.5;
      float along=front?local.x:local.z;
      float pane=abs(along)-(front?4.18:2.47);
      float halfWidth=front?2.39:1.04;
      float seed=hash(vec2(level+float(building)*11.+.7,sign(along)*2.+(front?4.:9.)));
      float lampX=(seed-.5)*halfWidth*1.36;
      float occupancy=.75+.22*seed;
      if(seed<.13)occupancy=.37;
      vec3 tint=mix(vec3(1.,.658,.396),vec3(1.,.857,.66),seed);
      if((mat==10||mat==5)&&abs(N.y)<.45){
        // Recessed warm downlight, grazed ceiling, sheer fabric and glass reflection.
        float u=pane/halfWidth;
        float edge=1.-smoothstep(.7,1.05,abs(u));
        float height=clamp(y/2.91,0.,1.);
        float wash=exp(-.83*pow(abs(pane-lampX),2.)-2.8*pow(height-.77,2.));
        float light=exp(-3.7*abs(pane-lampX)-14.*abs(height-.84));
        float drape=smoothstep(.54,.9,abs(u))*(.08+.045*sin(15.*pane));
        float shade=.34+.66*smoothstep(.04,.68,height);
        vec3 inside=tint*(.40+.46*wash+.17*edge-drape)*shade*occupancy;
        float sill=1.-smoothstep(.20,.25,height+.065*noise(vec2(pane*2.,seed)));
        inside*=1.-.5*sill;
        // Nearby furnishings shift against the rear wall as the camera orbits.
        float offset=(front?V.x:V.z)*sign(along)/max(.38,abs(dot(N,V)));
        float interiorX=pane-offset*.54;
        float lampSide=seed>.48?-1.:1.;
        float d=abs(interiorX-lampSide*.54*halfWidth);
        float lampY=height-.17*V.y;
        if(front&&seed>.21){
          float shadeMask=(1.-smoothstep(.15,.225,d+.35*(lampY-.45)))*smoothstep(.405,.44,lampY)*(1.-smoothstep(.55,.58,lampY));
          float stem=(1.-smoothstep(.018,.045,d))*step(lampY,.44);
          inside*=1.-.67*stem;
          inside+=tint*(.47*exp(-2.8*d-5.2*abs(lampY-.47))+shadeMask*.83);
          float sofa=1.-smoothstep(.29,.33,lampY+.22*max(0.,abs(interiorX+lampSide*.59)-.76));
          inside=mix(inside,vec3(.12,.091,.075),.73*sofa);
        }
        vec3 glass=vec3(.065,.115,.18)*(.72+.28*height);
        rgb=mix(inside,glass,.12+.48*fres)+tint*light*.77;
      }else if(mat==18){
        rgb=vec3(.135,.21,.285)+tint*(.035+.135*exp(-.38*pane*pane))*occupancy;
      }else if(local.z>4.48&&abs(local.x)<7.16){
        float spill=exp(-.48*pane*pane-.46*abs(local.z-4.5));
        rgb+=tint*spill*(.10+.13*abs(N.y));
      }
    }else if(world.y<.23&&N.y>.55){
      vec2 road=world.xz;
      float beams=lowBeam(road-vec2(1.36,-12.4))+lowBeam(vec2(road.x+1.37,14.6-road.y))
         +lowBeam(road.yx-vec2(-1.38,-11.5))+lowBeam(vec2(road.y-1.38,21.-road.x));
      rgb+=vec3(.88,.944,1.)*beams*(.68+.32*albedo.r);
      rgb+=vec3(.26,.18,.098)*(lampPool(road)+lampPool(road.yx));
    }
    if(mat==29)rgb=vec3(2.8,3.1,3.5);
    if(mat==30)rgb=vec3(1.45,.12,.065);
    if(mat==31)rgb=vec3(1.58,1.11,.64);
    if(mat==11)rgb=vec3(.025,.54,.66)*(.88+.23*noise(world.xz*4.));
    if(mat==6)rgb=vec3(1.5,.94,.46);
  }
  rgb*=exposure;
 vec3 over=max(rgb-.78,0.);
 rgb=min(rgb,.78)+.22*over/(over+.22);
 colourOut=vec4(rgb,alpha);
}`,
    Tl = `#version 300 es
void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`,
    Ll =
      Ga +
      Pl +
      `
uniform highp sampler2D colour,metric;
uniform int aa,ao;
uniform float exposure;
vec3 viewPos(vec2 uv){
 vec3 b=texture(metric,uv).rgb;
 float z=dot(b,vec3(65536.,256.,1.))*(255./32768.);
 return vec3((uv-.5)*viewport/focal,1.)*z;
}
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
void mainImage(out vec4 outPixel){
 vec2 uv=gl_FragCoord.xy/viewport,pix=1./viewport;
 vec4 c=texture(colour,uv);
 vec3 p=viewPos(uv);
 if(c.a<.999&&cut>0&&cut<21){
  vec2 k=(uv-.5)*viewport/focal;
  c=vec4(c.rgb+(1.-c.a)*sky(normalize(forward+k.x*right+k.y*up))*exposure,1.);
 }
 if(c.a<.01){outPixel=vec4(0);return;}
 if(aa==1){
  vec4 n=texture(colour,uv+vec2(0,pix.y)),s=texture(colour,uv-vec2(0,pix.y));
  vec4 e=texture(colour,uv+vec2(pix.x,0)),w=texture(colour,uv-vec2(pix.x,0));
  float a=luma(n.rgb),b=luma(s.rgb),d=luma(e.rgb),f=luma(w.rgb);
  float delta=max(max(a,b),max(d,f))-min(min(a,b),min(d,f));
  if(delta>.07&&min(min(n.a,s.a),min(e.a,w.a))>.98){
   vec2 axis=vec2(a-b,f-d);
   axis/=max(.013,max(abs(axis.x),abs(axis.y)));
   vec3 avg=(texture(colour,uv+axis*pix*.62).rgb+texture(colour,uv-axis*pix*.62).rgb)*.5;
   c.rgb=mix(c.rgb,avg,.62);
  }
 }
 if(ao==1&&p.z>0.){
  vec3 a=viewPos(uv+vec2(pix.x,0))-p,b=p-viewPos(uv-vec2(pix.x,0));
  vec3 dx=abs(a.z)<abs(b.z)?a:b;
  a=viewPos(uv+vec2(0,pix.y))-p;b=p-viewPos(uv-vec2(0,pix.y));
  vec3 dy=abs(a.z)<abs(b.z)?a:b,N=-normalize(cross(dx,dy));
  float occ=0.,range=clamp(.87*focal/p.z,7.,135.);
  float rotation=hash(mod(gl_FragCoord.xy,4.))*6.283;vec2 ray=vec2(cos(rotation),sin(rotation));
  for(int i=0;i<16;i++){
   ray=mat2(-.737,.676,-.676,-.737)*ray;
   float r=(float(i)+1.)*.0625;
   vec3 v=viewPos(uv+pix*round(ray*(1.5+range*r*r)))-p;
   float d=length(v);
   occ+=max(0.,(dot(N,v)-.003)/max(.003,d)-.054)*max(0.,1.-d*1.04);
  }
  c.rgb*=max(.43,1.-occ*.108);
 }
 outPixel=c;
}
out vec4 pixel;
void main(){mainImage(pixel);}
`;
