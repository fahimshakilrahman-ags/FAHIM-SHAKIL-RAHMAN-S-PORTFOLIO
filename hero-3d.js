import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.172.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/loaders/GLTFLoader.js";

const canvas=document.querySelector("#research-scene"),art=document.querySelector(".hero-art");
if(!canvas||!art||window.matchMedia("(prefers-reduced-motion: reduce)").matches){}else{
try{
 const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x173c2b,9,23);
 const camera=new THREE.PerspectiveCamera(34,1,.1,70);camera.position.set(0,3.05,9.6);camera.lookAt(0,1.05,0);
 scene.add(new THREE.HemisphereLight(0xe8f6e9,0x273b2b,2.15));
 const key=new THREE.DirectionalLight(0xffe9c7,3.2);key.position.set(-3,7,5);scene.add(key);
 const rim=new THREE.DirectionalLight(0x9be27a,2.2);rim.position.set(4,4,-4);scene.add(rim);
 const fill=new THREE.PointLight(0x83c9e9,17,12);fill.position.set(-4,2,3);scene.add(fill);
 const mat=(c,r=.76,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const box=(w,h,d,m)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);
 const cyl=(a,b,h,m,n=12)=>new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,n),m);
 const sphere=(r,m,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);o.scale.set(sx,sy,sz);return o;};
 const soil=mat(0x443a27),soilTop=mat(0x665039),green=mat(0x245632),leafMats=[mat(0x4c9a42),mat(0x78b84e),mat(0x9acb62)];
 const ground=new THREE.Mesh(new THREE.CircleGeometry(11,64),mat(0x193d29));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;scene.add(ground);
 const path=new THREE.Mesh(new THREE.PlaneGeometry(2.2,12),mat(0x92734c));path.rotation.x=-Math.PI/2;path.position.set(0,-.105,-1.3);scene.add(path);
 const cropLeaves=[];
 for(let row=0;row<5;row++){
  const z=-3.1+row*.78,bed=box(8,.12,.52,soil);bed.position.set(0,-.01,z);scene.add(bed);
  const top=box(8.05,.025,.49,soilTop);top.position.set(0,.058,z);scene.add(top);
  for(let i=0;i<18;i++){
   const x=-3.75+i*.44,plant=new THREE.Group();plant.position.set(x,.07,z);scene.add(plant);
   const stem=cyl(.012,.022,.32,green,7);stem.position.y=.16;plant.add(stem);
   for(let j=0;j<5;j++){const a=j*1.256,leaf=sphere(.075,leafMats[(i+j)%3],.58,1.55,.52);leaf.position.set(Math.cos(a)*.075,.13+j*.035,Math.sin(a)*.06);leaf.rotation.z=Math.cos(a)*.52;plant.add(leaf);cropLeaves.push({leaf,phase:i*.7+j});}
   const crown=sphere(.055,leafMats[i%3],.8,1.1,.8);crown.position.y=.32;plant.add(crown);
  }
 }
 // A field notebook, sample tray and collection tools make the setting read as real fieldwork.
 const table=new THREE.Group();table.position.set(2.75,0,-.1);scene.add(table);
 const wood=mat(0x805a38),metal=mat(0x9eb7a8,.34,.55),glass=new THREE.MeshStandardMaterial({color:0x9de8ee,transparent:true,opacity:.48,roughness:.12});
 const tabletop=box(1.5,.1,.72,wood);tabletop.position.y=.86;table.add(tabletop);
 for(const x of [-.62,.62])for(const z of [-.25,.25]){const leg=box(.055,.84,.055,metal);leg.position.set(x,.42,z);table.add(leg);}
 const tray=box(.56,.045,.4,mat(0x3e6d50));tray.position.set(-.22,.95,0);table.add(tray);
 for(let i=0;i<3;i++){const vial=cyl(.045,.05,.25,glass);vial.position.set(-.38+i*.16,1.08,.02);table.add(vial);const cap=cyl(.05,.05,.035,mat(0xd6c68c));cap.position.set(-.38+i*.16,1.22,.02);table.add(cap);}
 const notebook=box(.38,.035,.28,mat(0xe4dfc6));notebook.position.set(.38,.94,-.08);notebook.rotation.y=-.18;table.add(notebook);
 const pen=cyl(.012,.012,.28,mat(0x263c5b));pen.position.set(.38,.98,-.08);pen.rotation.z=1.2;table.add(pen);
 // Field flags and subtle research markers.
 const flags=[];
 for(const x of [-2.65,0,2.65]){const pole=cyl(.012,.012,.78,metal,8);pole.position.set(x,.39,-2.35);scene.add(pole);const flag=box(.27,.16,.015,mat(0xc7df83));flag.position.set(x+.13,.66,-2.35);scene.add(flag);flags.push(flag);}
 const person=new THREE.Group();person.position.set(-2.65,0,1.05);person.scale.setScalar(1.12);scene.add(person);
 let mixer=null,actions={},active=null,ready=false,bones={};
 function play(name,fade=.35){if(!mixer)return;const next=actions[name];if(!next)return;if(active&&active!==next)active.fadeOut(fade);next.reset().fadeIn(fade).play();active=next;}
 function findBone(keys){let found=null;person.traverse(o=>{if(!found&&o.isBone){const n=o.name.toLowerCase().replace(/[^a-z]/g,"");if(keys.some(k=>n.includes(k)))found=o;}});return found;}
 const badge=document.querySelector("#scene-status");
 new GLTFLoader().load("https://characters.vinish.dev/h1-base-bodies/man-average.glb",g=>{
  const model=g.scene;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material)o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();}});
  person.add(model);
  // Distinct field-researcher styling: practical vest, sample backpack, cap and field ID.
  const outfit=new THREE.Group();person.add(outfit);
  const vestMat=mat(0x315b3d,.82),trimMat=mat(0xd5b85e,.58),darkMat=mat(0x27382e,.85),fabric=mat(0x4a5544,.9);
  const vest=box(.43,.55,.24,vestMat);vest.position.set(0,1.08,.035);outfit.add(vest);
  const frontPanel=box(.29,.48,.018,mat(0x3e7048));frontPanel.position.set(0,1.08,.164);outfit.add(frontPanel);
  for(const x of [-.17,.17]){const strap=box(.075,.52,.045,vestMat);strap.position.set(x,1.1,.13);outfit.add(strap);const reflective=box(.08,.035,.012,trimMat);reflective.position.set(x,1.04,.158);outfit.add(reflective);}
  for(const x of [-.105,.105]){const pocket=box(.105,.12,.025,mat(0x284b35));pocket.position.set(x,.94,.18);outfit.add(pocket);const flap=box(.11,.025,.03,trimMat);flap.position.set(x,1.005,.19);outfit.add(flap);}
  const pack=box(.34,.42,.17,darkMat);pack.position.set(0,1.08,-.17);outfit.add(pack);
  for(const x of [-.19,.19]){const packStrap=box(.045,.48,.045,trimMat);packStrap.position.set(x,1.1,-.005);outfit.add(packStrap);}
  const capTop=new THREE.Mesh(new THREE.SphereGeometry(.14,18,12,0,Math.PI*2,0,Math.PI/2),mat(0x345c3e));capTop.scale.set(1,.65,1);capTop.position.set(0,1.79,.005);outfit.add(capTop);
  const brim=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.025,24),mat(0x294a33));brim.scale.set(1,.5,.8);brim.position.set(0,1.77,.055);outfit.add(brim);
  const idTag=box(.09,.12,.018,mat(0xe8e5d3));idTag.position.set(-.12,1.22,.17);outfit.add(idTag);
  mixer=new THREE.AnimationMixer(model);
  g.animations.forEach(c=>{actions[c.name.toLowerCase()]=mixer.clipAction(c);});
  bones.spine=findBone(["spine2","spine1","spine"]);bones.head=findBone(["head"]);bones.leftArm=findBone(["leftupperarm","upperarml"]);bones.rightArm=findBone(["rightupperarm","upperarmr"]);bones.leftFore=findBone(["leftlowerarm","lowerarml"]);bones.rightFore=findBone(["rightlowerarm","lowerarmr"]);
  ready=true;play("idle");if(badge)badge.textContent="FIELD STUDY · Researcher on the move";
 },undefined,e=>{console.error("Researcher model load failed",e);if(badge)badge.textContent="3D model unavailable · Check network access";});
 const modes={
  field:{label:"FIELD RESEARCH · Walking crop rows and checking plant health",x:-2.65,z:1.05,look:0},
  lab:{label:"SAMPLE COLLECTION · Taking specimens to the field station",x:2.05,z:.25,look:-1.15},
  review:{label:"FIELD NOTES · Recording observations and comparing crop growth",x:.25,z:1.15,look:-.15}
 };
 const buttons=[...document.querySelectorAll(".scene-mode")];let chosen="field",manualUntil=0,phase=0,phaseTime=0,autoIndex=0;
 const fieldPhases=[
  {x:-2.65,z:1.05,label:"FIELD RESEARCH · Walking between crop plots",duration:5,pose:"walk"},
  {x:-1.65,z:.05,label:"PLANT INSPECTION · Checking leaves and new growth",duration:6,pose:"inspect"},
  {x:.15,z:.15,label:"CROP MONITORING · Comparing plant height and condition",duration:6,pose:"inspect"},
  {x:2.05,z:.2,label:"SAMPLE COLLECTION · Collecting a leaf specimen",duration:7,pose:"sample"},
  {x:-.4,z:1.1,label:"FIELD NOTES · Recording observations in the plot",duration:6,pose:"notes"}
 ];
 function chooseMode(m){chosen=m;manualUntil=performance.now()+15000;buttons.forEach(b=>b.classList.toggle("active",b.dataset.scene===m));if(badge)badge.textContent=modes[m].label;}
 buttons.forEach(b=>b.addEventListener("click",()=>chooseMode(b.dataset.scene)));
 function smoothPose(p,t){
  const lean=p==="inspect"?.19:p==="sample"?.24:p==="notes"?.06:0;
  if(bones.spine)bones.spine.rotation.x=THREE.MathUtils.damp(bones.spine.rotation.x,lean,5,.016);
  if(bones.head){bones.head.rotation.x=THREE.MathUtils.damp(bones.head.rotation.x,p==="walk"?0:.18+Math.sin(t*1.4)*.035,4,.016);bones.head.rotation.y=Math.sin(t*.7)*.06;}
  const reach=p==="sample"?.5:p==="inspect"?.26:p==="notes"?.12:0;
  [bones.leftArm,bones.rightArm].forEach((b,i)=>{if(b){const target=reach*(i===0?1:-.65);b.rotation.z=THREE.MathUtils.damp(b.rotation.z,target,4,.016);b.rotation.x=Math.sin(t*1.2+i)*.035;}});
  [bones.leftFore,bones.rightFore].forEach((b,i)=>{if(b)b.rotation.z=THREE.MathUtils.damp(b.rotation.z,p==="sample"?(i===0?-.42:.2):0,4,.016);});
 }
 const clock=new THREE.Clock();let current=fieldPhases[0],lastPose="";
 const resize=()=>{const w=art.clientWidth,h=art.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
 const ro=new ResizeObserver(resize);ro.observe(art);resize();art.classList.add("scene-ready");
 renderer.setAnimationLoop(()=>{
  const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime,now=performance.now();if(mixer)mixer.update(dt);
  if(now>manualUntil&&chosen==="field"){
   phaseTime+=dt;if(phaseTime>current.duration){phase=(phase+1)%fieldPhases.length;current=fieldPhases[phase];phaseTime=0;if(badge)badge.textContent=current.label;}
   const dx=current.x-person.position.x,dz=current.z-person.position.z,walking=Math.hypot(dx,dz)>.14;
   if(ready){const action=walking?"walk":"idle";if(lastPose!==action){play(action,.3);lastPose=action;}}
   person.position.x=THREE.MathUtils.damp(person.position.x,current.x,walking?1.8:3.2,dt);person.position.z=THREE.MathUtils.damp(person.position.z,current.z,walking?1.8:3.2,dt);
   if(walking)person.rotation.y=THREE.MathUtils.damp(person.rotation.y,Math.atan2(dx,dz),3,dt);
   else {person.rotation.y=THREE.MathUtils.damp(person.rotation.y,.1,2,dt);smoothPose(current.pose,t);}
  }else{
   const m=modes[chosen],dx=m.x-person.position.x,dz=m.z-person.position.z,walking=Math.hypot(dx,dz)>.14;
   if(ready){const action=walking?"walk":"idle";if(lastPose!==action){play(action,.3);lastPose=action;}}
   person.position.x=THREE.MathUtils.damp(person.position.x,m.x,2,dt);person.position.z=THREE.MathUtils.damp(person.position.z,m.z,2,dt);person.rotation.y=THREE.MathUtils.damp(person.rotation.y,m.look,2,dt);smoothPose("inspect",t);
   if(now>manualUntil){chosen="field";phaseTime=0;current=fieldPhases[phase];}
  }
  person.position.y=Math.sin(t*1.8)*.008;
  cropLeaves.forEach(o=>{o.leaf.rotation.z+=Math.sin(t*.8+o.phase)*.0007;});
  flags.forEach((f,i)=>{f.rotation.y=Math.sin(t*1.5+i)*.12;});
  camera.position.x=Math.sin(t*.13)*.12;camera.lookAt(.1,1.05,.05);
  renderer.render(scene,camera);
 });
 document.addEventListener("visibilitychange",()=>{if(document.hidden)clock.stop();else clock.start();});
}catch(e){console.error("3D field scene failed",e);canvas.style.display="none";}
}