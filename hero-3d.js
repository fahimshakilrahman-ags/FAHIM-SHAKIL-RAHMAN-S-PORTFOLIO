import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.172.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/loaders/GLTFLoader.js";

const canvas=document.querySelector("#research-scene");
const art=document.querySelector(".hero-art");
if(canvas&&art&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  try{
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
    renderer.setClearColor(0x000000,0);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.08;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(32,1,.1,80);
    camera.position.set(0,2.35,7.6);
    camera.lookAt(0,1.15,0);
    scene.add(new THREE.HemisphereLight(0xe5f4e9,0x263426,2.1));
    const key=new THREE.DirectionalLight(0xfff2df,3.1);key.position.set(-3,7,5);scene.add(key);
    const rim=new THREE.PointLight(0x9bdc78,48,12);rim.position.set(2.5,4,1);scene.add(rim);
    const fill=new THREE.PointLight(0x83c9e9,20,10);fill.position.set(-4,2,2);scene.add(fill);
    const mat=(color,roughness=.72,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
    const box=(w,h,d,m)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);
    const cylinder=(rt,rb,h,m,n=16)=>new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);
    const sphere=(r,m,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),m);o.scale.set(sx,sy,sz);return o;};
    const green=mat(0x17452b),leaf=mat(0x4eaa43),leaf2=mat(0x8bce51),soil=mat(0x263a20);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(7,64),mat(0x0a2917));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;scene.add(floor);
    const grid=new THREE.GridHelper(13,32,0x3e8c48,0x1d5130);grid.position.y=-.065;grid.material.transparent=true;grid.material.opacity=.2;scene.add(grid);
    for(let row=0;row<6;row++){
      const z=-2.6-row*.52;const bed=box(7.2,.07,.24,soil);bed.position.set(-.25,.01,z);scene.add(bed);
      for(let i=0;i<14;i++){const x=-3.6+i*.52;const stem=cylinder(.014,.022,.25,green,7);stem.position.set(x,.17,z);scene.add(stem);for(let j=0;j<2;j++){const l=sphere(.085,j?leaf:leaf2,.6,1.5,.6);l.position.set(x+(j?-.06:.06),.23,z);l.rotation.z=j?-.5:.5;scene.add(l);}}
    }
    const glass=new THREE.MeshStandardMaterial({color:0x9ee9ff,transparent:true,opacity:.25,roughness:.12});
    const frame=mat(0x75a88a,.35,.45);
    for(let i=0;i<5;i++){const p=cylinder(.018,.018,1.75,frame,6);p.position.set(1.2+i*.7,1.6,-2.5);scene.add(p);}
    const roof=box(3.1,.035,1.5,glass);roof.position.set(2.6,2.48,-2.5);roof.rotation.z=.12;scene.add(roof);
    const bench=new THREE.Group();bench.position.set(2.15,0,.05);scene.add(bench);
    const top=box(1.55,.12,.72,mat(0x805b3a));top.position.y=1.02;bench.add(top);
    for(const x of [-.66,.66])for(const z of [-.27,.27]){const leg=box(.065,.98,.065,mat(0x24382b));leg.position.set(x,.5,z);bench.add(leg);}
    const metal=mat(0x9eb4a2,.32,.65);
    const base=cylinder(.2,.23,.07,metal);base.position.set(.25,1.12,0);bench.add(base);
    const arm=cylinder(.05,.07,.48,metal);arm.position.set(.25,1.37,0);arm.rotation.z=-.28;bench.add(arm);
    const eye=cylinder(.06,.06,.22,mat(0x17231e));eye.position.set(.16,1.59,0);eye.rotation.z=-.28;bench.add(eye);
    const stage=box(.42,.045,.28,metal);stage.position.set(.38,1.25,0);bench.add(stage);
    for(let i=0;i<3;i++){const vial=cylinder(.06,.06,.34,glass);vial.position.set(-.4+i*.18,1.25,.12);bench.add(vial);}
    const plant=new THREE.Group();plant.position.set(1.45,0,1.1);scene.add(plant);
    const pot=cylinder(.24,.31,.38,mat(0x9b6742));pot.position.y=.2;plant.add(pot);
    const stem=cylinder(.02,.03,.85,green,9);stem.position.y=.78;plant.add(stem);
    for(let i=0;i<7;i++){const l=sphere(.13,i%2?leaf:leaf2,.58,1.6,.55),a=i*2.4;l.position.set(Math.cos(a)*.2,.52+i*.1,Math.sin(a)*.12);l.rotation.z=Math.cos(a)*.65;plant.add(l);}
    const flower=sphere(.1,mat(0xd4e88c),.8,.65,.8);flower.position.y=1.3;plant.add(flower);

    // Real rigged human model with authored humanoid motion clips (not procedural cartoon geometry).
    const person=new THREE.Group();person.position.set(-.75,0,.25);person.scale.setScalar(1.18);scene.add(person);
    let mixer=null,actions={},activeAction=null,modelReady=false;
    const loader=new GLTFLoader();
    loader.load("https://characters.vinish.dev/h1-base-bodies/man-average.glb",gltf=>{
      const model=gltf.scene;
      model.rotation.y=0;
      model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();}}});
      person.add(model);
      mixer=new THREE.AnimationMixer(model);
      for(const clip of gltf.animations){const action=mixer.clipAction(clip);actions[clip.name.toLowerCase()]=action;}
      modelReady=true;
      playAction("idle",.25);
      const badge=document.querySelector(".scene-status");if(badge)badge.textContent="HUMAN RESEARCHER · Rigged 3D model loaded";
    },undefined,error=>{console.error("Human 3D model could not load",error);const badge=document.querySelector(".scene-status");if(badge)badge.textContent="3D model unavailable · Check connection";});
    function playAction(name,fade=.3){if(!mixer)return;const next=actions[name];if(!next)return;if(activeAction&&activeAction!==next)activeAction.fadeOut(fade);next.reset().fadeIn(fade).play();activeAction=next;}

    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.7,.012,8,100),new THREE.MeshBasicMaterial({color:0x8fe66b,transparent:true,opacity:.32}));
    ring.position.set(0,1.9,-.7);ring.rotation.x=.2;scene.add(ring);
    const points=[];for(let i=0;i<16;i++){const p=sphere(.022,mat(0x9de76b));p.position.set((Math.random()-.5)*5,Math.random()*3+.3,-1.4-Math.random()*2);scene.add(p);points.push(p);}
    let mode="field",last=performance.now();
    const status=document.querySelector("#scene-status");
    const buttons=[...document.querySelectorAll(".scene-mode")];
    const modes={
      field:{label:"FIELD STUDY · Inspecting crop growth and plant health",x:-.05,action:"idle"},
      lab:{label:"LAB ANALYSIS · Examining specimens beside laboratory equipment",x:.55,action:"idle"},
      review:{label:"RESEARCH REVIEW · Recording observations and reviewing findings",x:-.75,action:"idle"}
    };
    function setMode(next){if(!modes[next])return;mode=next;buttons.forEach(b=>b.classList.toggle("active",b.dataset.scene===next));if(status)status.textContent=modes[next].label;if(modelReady)playAction(modes[next].action,.35);}
    buttons.forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.scene)));
    const resize=()=>{const w=art.clientWidth,h=art.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    new ResizeObserver(resize).observe(art);resize();art.classList.add("scene-ready");
    const clock=new THREE.Clock();
    renderer.setAnimationLoop(()=>{
      const delta=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
      if(mixer)mixer.update(delta);
      const dest=modes[mode].x;
      const travelling=Math.abs(dest-person.position.x)>.09;
      if(modelReady){const wanted=travelling?"walk":"idle";if(activeAction!==actions[wanted])playAction(wanted,.28);}
      person.position.x=THREE.MathUtils.damp(person.position.x,dest,2.2,delta);
      person.position.y=Math.sin(t*1.3)*.008;
      person.rotation.y=THREE.MathUtils.damp(person.rotation.y,mode==="field"?.18:mode==="lab"?-.25:0,2.2,delta);
      if(mode==="field"){plant.rotation.z=Math.sin(t*1.1)*.025;}
      if(mode==="lab"){bench.rotation.y=Math.sin(t*.35)*.008;}
      if(mode==="review"){ring.rotation.z=t*.1;}
      ring.rotation.y=-.25+Math.sin(t*.22)*.1;
      points.forEach((p,i)=>p.position.y=.5+(Math.sin(t*.6+i)*.5+.5)*2.8);
      camera.position.x=Math.sin(t*.12)*.08;camera.lookAt(0,1.2,0);
      renderer.render(scene,camera);
    });
    document.addEventListener("visibilitychange",()=>{if(document.hidden)clock.stop();else clock.start();});
  }catch(error){console.warn("3D scene unavailable; retaining static fallback.",error);canvas.style.display="none";}
}
