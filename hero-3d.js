import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.172.0/build/three.module.js";

const canvas=document.querySelector("#research-scene");
const art=document.querySelector(".hero-art");
if(canvas&&art&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  try{
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
    renderer.setClearColor(0x000000,0);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.12;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(34,1,.1,80);
    camera.position.set(0,3.15,10.8);
    camera.lookAt(0,1.45,0);
    scene.add(new THREE.HemisphereLight(0xdfffe0,0x16351e,2.0));
    const key=new THREE.DirectionalLight(0xfff3d8,3.2);key.position.set(-3,7,5);scene.add(key);
    const rim=new THREE.PointLight(0x8cf36c,95,12);rim.position.set(2.6,4,1.2);scene.add(rim);
    const fill=new THREE.PointLight(0x73cfff,32,10);fill.position.set(-4,2,2);scene.add(fill);

    const mat=(color,roughness=.72,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
    const green=mat(0x123d27), dark=mat(0x092318), coat=mat(0xeaf0e7,.48), coatShade=mat(0xc4d7c6),
      skin=mat(0xc98d68), hair=mat(0x171c1b), pants=mat(0x173b2a), shoe=mat(0x101b16),
      lime=mat(0x9de76b,.35), glass= new THREE.MeshStandardMaterial({color:0x9ee9ff,transparent:true,opacity:.3,roughness:.12,metalness:.1}),
      metal=mat(0x9eb4a2,.32,.65), soil=mat(0x263a20), leaf=mat(0x4eaa43), leaf2=mat(0x8bce51);
    const box=(w,h,d,m)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);
    const sphere=(r,m,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),m);o.scale.set(sx,sy,sz);return o};
    const cylinder=(rt,rb,h,m,n=16)=>new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);
    const capsule=(radius,length,m)=>new THREE.Mesh(new THREE.CapsuleGeometry(radius,length,5,12),m);

    // Ground and greenhouse / crop rows
    const floor=new THREE.Mesh(new THREE.CircleGeometry(7,64),mat(0x0a2917));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;scene.add(floor);
    const grid=new THREE.GridHelper(13,32,0x3e8c48,0x1d5130);grid.position.y=-.065;grid.material.transparent=true;grid.material.opacity=.22;scene.add(grid);
    for(let row=0;row<7;row++){
      const z=-2.8-row*.55;
      const bed=box(8,.08,.26,soil);bed.position.set(-.2,.02,z);scene.add(bed);
      for(let i=0;i<15;i++){
        const x=-3.8+i*.52;
        const stem=cylinder(.018,.025,.27,green,7);stem.position.set(x,.2,z);scene.add(stem);
        const l1=sphere(.095,leaf,.65,1.6,.6);l1.position.set(x-.07,.28,z);l1.rotation.z=.5;scene.add(l1);
        const l2=sphere(.09,leaf2,.65,1.5,.6);l2.position.set(x+.07,.3,z);l2.rotation.z=-.5;scene.add(l2);
      }
    }
    // Distant glasshouse silhouette
    const greenhouse=new THREE.Group();
    const frameMat=mat(0x75a88a,.35,.5);
    const base=box(3.3,.08,1.5,frameMat);base.position.set(2.8,1.1,-2.5);greenhouse.add(base);
    for(let i=0;i<5;i++){const p=cylinder(.018,.018,2.1,frameMat,6);p.position.set(1.2+i*.8,2.05,-2.5);greenhouse.add(p);}
    const roof=box(3.4,.035,1.65,glass);roof.position.set(2.8,2.45,-2.5);roof.rotation.z=.12;greenhouse.add(roof);scene.add(greenhouse);

    // Workbench with microscope, sample bottles and research notes
    const bench=new THREE.Group();bench.position.set(2.25,0,.15);scene.add(bench);
    const top=box(1.65,.13,.78,mat(0x805b3a));top.position.y=1.05;bench.add(top);
    for(const x of [-.7,.7])for(const z of [-.27,.27]){const leg=box(.07,1,.07,dark);leg.position.set(x,.52,z);bench.add(leg);}
    const scopeBase=cylinder(.22,.25,.08,metal);scopeBase.position.set(.28,1.17,0);bench.add(scopeBase);
    const scopeArm=cylinder(.055,.075,.52,metal);scopeArm.position.set(.28,1.43,0);scopeArm.rotation.z=-.28;bench.add(scopeArm);
    const eyepiece=cylinder(.065,.065,.25,dark);eyepiece.position.set(.2,1.67,0);eyepiece.rotation.z=-.28;bench.add(eyepiece);
    const stage=box(.48,.05,.32,metal);stage.position.set(.42,1.3,0);bench.add(stage);
    for(let i=0;i<3;i++){const vial=cylinder(.07,.07,.38,glass);vial.position.set(-.42+i*.19,1.3,.14);bench.add(vial);const cap=cylinder(.075,.075,.06,lime);cap.position.set(-.42+i*.19,1.52,.14);bench.add(cap);}
    const notebook=box(.38,.045,.48,mat(0xdbe7c8));notebook.position.set(-.38,1.16,-.15);notebook.rotation.y=-.2;bench.add(notebook);

    // Potted crop specimen on a low stand
    const plant=new THREE.Group();plant.position.set(1.55,0,1.25);scene.add(plant);
    const pot=cylinder(.25,.34,.42,mat(0x9b6742));pot.position.y=.25;plant.add(pot);
    const stem=cylinder(.025,.04,.95,green,9);stem.position.y=.88;plant.add(stem);
    for(let i=0;i<7;i++){const l=sphere(.14,i%2?leaf:leaf2,.58,1.6,.55);const a=i*2.4;l.position.set(Math.cos(a)*.23, .58+i*.11,Math.sin(a)*.13);l.rotation.z=Math.cos(a)*.7;l.rotation.x=Math.sin(a)*.4;plant.add(l);}
    const flower=sphere(.12,lime,.8,.65,.8);flower.position.y=1.45;plant.add(flower);

    // Stylized 3D agriculturalist, built from articulated meshes (not a flat sprite).
    const person=new THREE.Group();person.position.set(-.8,0,.35);scene.add(person);
    const torso=new THREE.Group();torso.position.y=1.55;person.add(torso);
    const shirt=capsule(.34,.45,green);shirt.position.y=.02;torso.add(shirt);
    const jacket=capsule(.43,.53,coat);jacket.scale.set(1.05,1, .82);jacket.position.y=.03;torso.add(jacket);
    const lapel1=new THREE.Mesh(new THREE.ConeGeometry(.18,.48,4),coatShade);lapel1.position.set(-.19,.27,.27);lapel1.rotation.z=-.28;lapel1.rotation.x=-.2;torso.add(lapel1);
    const lapel2=new THREE.Mesh(new THREE.ConeGeometry(.18,.48,4),coat);lapel2.position.set(.19,.27,.27);lapel2.rotation.z=.28;lapel2.rotation.x=-.2;torso.add(lapel2);
    const badge=box(.16,.2,.025,green);badge.position.set(.24,.02,.37);torso.add(badge);
    const badgeMark=sphere(.045,lime,.8,1,.3);badgeMark.position.set(.24,.04,.4);torso.add(badgeMark);
    const neck=cylinder(.105,.12,.2,skin);neck.position.y=.48;torso.add(neck);
    const head=new THREE.Group();head.position.set(0,.78,.02);torso.add(head);
    const face=sphere(.32,skin,.86,1.05,.82);head.add(face);
    const hairCap=sphere(.33,hair,1.03,.63,.94);hairCap.position.set(0,.2,-.035);head.add(hairCap);
    for(let i=0;i<8;i++){const tuft=sphere(.105,hair,.8,1.2,.7);tuft.position.set(-.25+i*.07,.38+Math.sin(i*1.8)*.055,.04);head.add(tuft);}
    const ear1=sphere(.07,skin);ear1.position.set(-.28,-.01,0);head.add(ear1);const ear2=ear1.clone();ear2.position.x=.28;head.add(ear2);
    const eyeMat=mat(0x101b19,.3), lens= new THREE.MeshStandardMaterial({color:0x111b18,metalness:.65,roughness:.25});
    for(const x of [-.12,.12]){const eye=sphere(.027,eyeMat,.7,.7,.35);eye.position.set(x,.04,.26);head.add(eye);}
    const glasses=new THREE.Group();head.add(glasses);
    for(const x of [-.125,.125]){const ring=new THREE.Mesh(new THREE.TorusGeometry(.105,.012,8,24),lens);ring.position.set(x,.05,.27);glasses.add(ring);}
    const bridge=cylinder(.012,.012,.13,lens,8);bridge.rotation.z=Math.PI/2;bridge.position.set(0,.05,.27);glasses.add(bridge);
    const smile=box(.09,.012,.015,mat(0x754e40));smile.position.set(0,-.16,.265);head.add(smile);
    const arm=(side)=>{
      const pivot=new THREE.Group();pivot.position.set(side*.42,.29,0);torso.add(pivot);
      const upper=capsule(.115,.35,coat);upper.position.y=-.22;pivot.add(upper);
      const elbow=new THREE.Group();elbow.position.y=-.43;pivot.add(elbow);
      const lower=capsule(.095,.34,coat);lower.position.y=-.2;elbow.add(lower);
      const hand=sphere(.105,skin,.8,1,.8);hand.position.y=-.42;elbow.add(hand);
      return {pivot,elbow,hand};
    };
    const leftArm=arm(-1),rightArm=arm(1);
    const legs=[];
    for(const side of [-1,1]){
      const hip=new THREE.Group();hip.position.set(side*.18,-.0,0);person.add(hip);
      const thigh=capsule(.13,.4,pants);thigh.position.y=-.3;hip.add(thigh);
      const foot=sphere(.14,shoe,1.2,.55,1.8);foot.position.set(0,-.56,.08);hip.add(foot);
      legs.push(hip);
    }
    // Tablet / field notebook held in the left hand
    const tablet=box(.34,.46,.045,mat(0x17231e,.3,.4));tablet.position.set(-.56,1.26,.45);tablet.rotation.x=-.12;person.add(tablet);
    const screen=box(.29,.39,.008,glass);screen.position.set(-.56,1.27,.48);person.add(screen);

    // Data callouts float above the real scene
    const ring=new THREE.Mesh(new THREE.TorusGeometry(1.8,.012,8,100),new THREE.MeshBasicMaterial({color:0x8fe66b,transparent:true,opacity:.42}));
    ring.position.set(0,2.05,-.7);ring.rotation.x=.2;ring.rotation.y=-.25;scene.add(ring);
    const dataPoints=[];
    for(let i=0;i<22;i++){const p=sphere(.025,lime);p.position.set((Math.random()-.5)*6,Math.random()*3.7+.3,-1.3-Math.random()*2);scene.add(p);dataPoints.push(p);}

    let mode="field",modeStart=performance.now(),last=modeStart;
    const status=document.querySelector("#scene-status");
    const modeButtons=[...document.querySelectorAll(".scene-mode")];
    const modes={
      field:{label:"FIELD STUDY · Walking through crop plots to inspect growth",pose:"inspect",x:.05},
      lab:{label:"LAB ANALYSIS · Moving to the bench to examine samples",pose:"lab",x:.48},
      review:{label:"RESEARCH REVIEW · Recording observations on the field tablet",pose:"review",x:-.8}
    };
    function setMode(next){if(!modes[next])return;mode=next;modeStart=performance.now();modeButtons.forEach(b=>b.classList.toggle("active",b.dataset.scene===next));if(status)status.textContent=modes[next].label;}
    modeButtons.forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.scene)));
    const resize=()=>{const w=art.clientWidth,h=art.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    new ResizeObserver(resize).observe(art);resize();
    art.classList.add("scene-ready");
    const clock=new THREE.Clock();
    function animate(){
      requestAnimationFrame(animate);
      const t=clock.getElapsedTime(),elapsed=(performance.now()-modeStart)/1000;
      const sway=Math.sin(t*1.4)*.025;
      const destination=modes[mode].x;
      const distance=destination-person.position.x;
      const walking=Math.abs(distance)>.055;
      person.position.x=THREE.MathUtils.damp(person.position.x,destination,walking?1.35:3.5,clock.getDelta());
      person.position.y=walking?Math.abs(Math.sin(t*8))*.075:Math.max(0,Math.sin(t*1.2)*.025);
      person.rotation.y=THREE.MathUtils.damp(person.rotation.y,walking?(distance>0?-.28:.28):(mode==="field"?.24:mode==="lab"?-.32:0),3,clock.getDelta());
      torso.rotation.x=THREE.MathUtils.lerp(torso.rotation.x,mode==="field"?.18:mode==="lab"?.1:-.02,.035);
      head.rotation.x=THREE.MathUtils.lerp(head.rotation.x,mode==="field"?.22:mode==="lab"?.28:0,.035);
      head.rotation.y=Math.sin(t*.75)*.08;
      leftArm.pivot.rotation.z=THREE.MathUtils.lerp(leftArm.pivot.rotation.z,mode==="field"?-.45:mode==="lab"?-.22:-.12,.035);
      leftArm.elbow.rotation.z=Math.sin(t*1.1)*.08;
      rightArm.pivot.rotation.z=THREE.MathUtils.lerp(rightArm.pivot.rotation.z,mode==="field"?-.12:mode==="lab"?-.95:-.65,.035);
      rightArm.elbow.rotation.z=THREE.MathUtils.lerp(rightArm.elbow.rotation.z,mode==="field"?-.4:mode==="lab"?-.35:-.25,.035);
      if(mode==="field"){plant.rotation.z=Math.sin(t*1.5)*.035;plant.scale.y=1+Math.sin(t*2)*.012;rightArm.pivot.rotation.x=Math.sin(t*1.3)*.12;}
      if(mode==="lab"){bench.rotation.y=Math.sin(t*.4)*.018;rightArm.elbow.rotation.x=Math.sin(t*1.7)*.18;}
      if(mode==="review"){tablet.rotation.y=Math.sin(t*1.2)*.05;head.rotation.x=.08+Math.sin(t*1.6)*.05;}
      const stride=walking?Math.sin(t*8)*.42:Math.sin(t*1.4)*.035;
      legs[0].rotation.x=stride;legs[1].rotation.x=-stride;
      ring.rotation.z=t*.12;ring.rotation.y=-.25+Math.sin(t*.25)*.12;
      dataPoints.forEach((p,i)=>{p.position.y=.5+(Math.sin(t*.7+i)*.5+.5)*3.2;p.material=lime;});
      camera.position.x=Math.sin(t*.16)*.12;camera.lookAt(0,1.5,0);
      renderer.render(scene,camera);
    }
    animate();
    document.addEventListener("visibilitychange",()=>{if(document.hidden)clock.stop();else clock.start();});
  }catch(error){console.warn("3D scene unavailable; keeping illustrated fallback.",error);canvas.style.display="none";}
}
