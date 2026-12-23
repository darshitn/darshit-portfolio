// Analytic rounded surfaces in units of one percent of the instrument width.
// The lighting is fixed in the desk's frame. Render once at two display densities.
import {createRequire} from 'node:module';
import fs from 'node:fs';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
try{
const page=await browser.newPage();
for(const part of ['body','white','black']){
  const uri=await page.evaluate(part=>{
    const body=part==='body', density=body?13:20;
    const canvas=document.createElement('canvas');
    const w=canvas.width=(body?100:20)*density,h=canvas.height=(body?55:12)*density;
    const ctx=canvas.getContext('2d'), pixels=ctx.createImageData(w,h);
    const {abs,max,min,hypot,sin,cos,exp,atan2}=Math;
    const bell=x=>exp(-x*x);
    const round=(x,y,a,b,r)=>{
      const u=abs(x)-a+r,v=abs(y)-b+r;
      return hypot(max(u,0),max(v,0))+min(0,max(u,v))-r;
    };
    let seed=7635;
    function noise(){seed=seed*16807%2147483647;return seed/2147483647-.5}
    const metal=v=>[v*1.04,v,v*.94];
    function surface(x,y){
      const n=8*(noise()+noise());
      if(!body){
        const r=round(x-10,y-3.1,9.55,3,1.05);
        if(r>0){
          if(y<4||abs(x-10)>3.9)return;
          const t=(x-10)/3.9;
          const reflection=42+183*bell((t+.46)*3.4)+120*bell((t-.76)*5)+68*bell((t+.93)*15);
          return metal((reflection+6*sin(y*79)+n)*(1-.58*bell((y-6)*.7)-.46*bell((y-11)*1.2)));
        }
        const light=bell((x-3)*.59)+.48*bell((x-16.6)*.73);
        const edge=bell((r+.24)*3.8);
        const v=(part==='white'?221:32)+n*.56+light*34+edge*(y<2?66:-26)+18*bell((y-.7)*2)-26*bell((y-5.7)*1.6)-abs(x-10)**5*.00032;
        return part==='white'?[v+9,v+5,v-8]:metal(max(13,v));
      }
      const X=x-50,Y=y-27;
      const near=abs(X)-24.1;
      const r=round(X,Y,48,25.2,Y<0?5.6:3.8);
      if(r>0){
        if(round(abs(X)-34,y-52,5.8,2.2,.8)<0)return metal(25+22*bell((abs(X)-31)*.8)+n);
        if(abs(near)<5.25&&y>=.65&&y<3)return metal(36+88*bell((near+2.25)*.9)+n);
        return;
      }
      const R=hypot(near,y-26.5);
      if(R<19.57){
        const a=atan2(y-26.5,X<0?-near:near);
        const v=R>19.19||R<18.37?27:104+80*sin(5*a+.23)+50*cos(9*a)+34*sin(R*19)+n;
        return metal(v);
      }
      const ao=.42*bell((R-19.5)*1.65)+.26*bell((hypot(near-(X<0?-.45:.45),y-27.5)-19.6)*.67);
      const depth=max(0,1+r/2.2);
      const nx=Math.sign(X)*min(1,max(0,(abs(X)-42)/5));
      const ny=Math.sign(Y)*min(1,max(0,(abs(Y)-20)/5));
      const falloff=1-.23*y/54-.12*x/100-.17*depth*(.42*nx+ny)-ao;
      const gloss=(60*bell((r+.44)*2.7)+24*bell((r+1.3)*1.8))*max(0,-ny-.6*nx)
        +27*bell((Y+.04*X+20)*.37)*bell((X+14)/37)
        +19*bell((x-6+.06*y)/1.3)+21*bell((r+1.4)*3)*max(0,ny);
      const contact=1-.38*bell(near/4.9)*bell((y-1.65)/1.65);
      const grain=n+3*noise()+1.6*sin(.52*x)*cos(.63*y);
      return [221,57,28].map(c=>c*falloff*contact+gloss+grain);
    }
    for(let iy=0;iy<h;iy++)for(let ix=0;ix<w;ix++){
      const color=surface(ix/density,iy/density);
      if(color){const i=(iy*w+ix)*4;pixels.data[i]=color[0];pixels.data[i+1]=color[1];pixels.data[i+2]=color[2];pixels.data[i+3]=255}
    }
    ctx.putImageData(pixels,0,0);
    return canvas.toDataURL('image/webp',.94);
  },part);
  const bytes=Buffer.from(uri.split(',')[1],'base64');
  fs.writeFileSync('src/assets/clock-'+part+'.webp',bytes);
  console.log(part,bytes.length);
}
}finally{await browser.close()}

