"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

function makeWatermelon() {
  const group = new THREE.Group();
  function halfDisc(radius: number, depth: number, color: number, z: number) {
    const shape = new THREE.Shape();
    shape.moveTo(-radius, 0);
    shape.absarc(0, 0, radius, Math.PI, Math.PI * 2, false);
    shape.lineTo(-radius, 0);
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled:true, bevelThickness:.025, bevelSize:.025, bevelSegments:3, curveSegments:48 });
    const mesh = new THREE.Mesh(geometry, new THREE.MeshPhysicalMaterial({color, roughness:.38, clearcoat:.35}));
    mesh.position.z = z;
    group.add(mesh);
  }
  halfDisc(1, .30, 0x326e39, -.15);
  halfDisc(.92, .045, 0xe7d59b, .16);
  halfDisc(.85, .045, 0xe9454b, .22);
  const seedGeometry = new THREE.SphereGeometry(1, 12, 8);
  const seedMaterial = new THREE.MeshPhysicalMaterial({color:0x321321, roughness:.23, clearcoat:1});
  [[-.55,-.15],[-.27,-.23],[.08,-.15],[.4,-.23],[-.35,-.49],[0,-.55],[.29,-.48]].forEach(([x,y],i)=>{
    const seed = new THREE.Mesh(seedGeometry,seedMaterial);
    seed.scale.set(.045,.09,.032); seed.position.set(x,y,.30); seed.rotation.z=(i%3-1)*.35; group.add(seed);
  });
  return group;
}

function makePomegranate() {
  const group = new THREE.Group();
  const skin = new THREE.MeshPhysicalMaterial({color:0xb51b36, roughness:.28, metalness:.05, clearcoat:1, clearcoatRoughness:.18});
  const body = new THREE.Mesh(new THREE.SphereGeometry(.83,40,32),skin);
  body.scale.y=.94; group.add(body);
  const crownMat = new THREE.MeshPhysicalMaterial({color:0x9f2738,roughness:.48,clearcoat:.4});
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(.24,.18,.18,12),crownMat);
  crown.position.y=.78; group.add(crown);
  for(let i=0;i<5;i++){
    const angle=i*Math.PI*2/5;
    const tip=new THREE.Mesh(new THREE.ConeGeometry(.105,.32,4),crownMat);
    tip.position.set(Math.cos(angle)*.18,.94,Math.sin(angle)*.18);
    tip.rotation.z=-Math.cos(angle)*.3; tip.rotation.x=Math.sin(angle)*.3; group.add(tip);
  }
  return group;
}

export default function YaldaScene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=host.current;
    if(!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"low-power"});
    } catch { el.dataset.fallback="true"; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.5));
    renderer.setClearColor(0x000000,0);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.35;
    el.appendChild(renderer.domElement);
    const scene=new THREE.Scene();
    const camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,50);
    camera.position.set(0,0,12);
    scene.add(new THREE.AmbientLight(0xffe6c1,2.1));
    const key=new THREE.DirectionalLight(0xffe1ad,3.8); key.position.set(-4,7,8); scene.add(key);
    const rim=new THREE.DirectionalLight(0xff4c68,3); rim.position.set(5,2,-3); scene.add(rim);
    const fill=new THREE.DirectionalLight(0x8dbfff,1.8); fill.position.set(-5,-1,3); scene.add(fill);
    const melon=makeWatermelon(), pom=makePomegranate(), smallMelon=makeWatermelon(), smallPom=makePomegranate();
    const fruit=[melon,pom,smallMelon,smallPom];
    fruit.forEach(o=>scene.add(o));
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animations: gsap.core.Tween[]=[];
    const bases=[.65,.55,-1.7,-1.55];
    if(!reduce) fruit.forEach((o,i)=>{
      animations.push(gsap.to(o.position,{y:bases[i]+.23,duration:2.5+i*.45,repeat:-1,yoyo:true,ease:"sine.inOut"}));
      animations.push(gsap.to(o.rotation,{y:(i%2?1:-1)*.42,duration:4+i*.5,repeat:-1,yoyo:true,ease:"sine.inOut"}));
    });
    function resize(){
      if(!el) return;
      const w=el.clientWidth,h=el.clientHeight;
      if(!w||!h) return;
      const aspect=w/h, half=4.4, width=half*aspect;
      camera.left=-width; camera.right=width; camera.top=half; camera.bottom=-half; camera.updateProjectionMatrix();
      renderer.setSize(w,h,false);
      const compact=aspect<1.65;
      const side=compact?Math.max(1.7,width-.65):Math.min(5.1,width-1.0);
      const scale=compact?.36:1;
      melon.position.set(-side,bases[0],0); melon.scale.setScalar(scale*1.12); melon.rotation.z=.25;
      pom.position.set(side,bases[1],0); pom.scale.setScalar(scale*1.15); pom.rotation.z=-.12;
      smallMelon.position.set(side*.91,bases[2],-1); smallMelon.scale.setScalar(scale*.53); smallMelon.rotation.z=-.5;
      smallPom.position.set(-side*.91,bases[3],-1); smallPom.scale.setScalar(scale*.5);
      smallMelon.visible=smallPom.visible=!compact;
      melon.visible=pom.visible=true;
    }
    const observer=new ResizeObserver(resize); observer.observe(el); resize();
    const render=()=>renderer.render(scene,camera);
    let active=false;
    const intersection=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting&&!active){active=true; gsap.ticker.add(render);}
      else if(!entry.isIntersecting&&active){active=false; gsap.ticker.remove(render);}
    });
    intersection.observe(el); render();
    return ()=>{
      intersection.disconnect(); observer.disconnect(); gsap.ticker.remove(render); animations.forEach(a=>a.kill());
      const geometries=new Set<THREE.BufferGeometry>(), materials=new Set<THREE.Material>();
      scene.traverse(o=>{if(o instanceof THREE.Mesh){geometries.add(o.geometry); const mats=Array.isArray(o.material)?o.material:[o.material]; mats.forEach(m=>materials.add(m));}});
      geometries.forEach(g=>g.dispose()); materials.forEach(m=>m.dispose()); renderer.dispose(); renderer.domElement.remove();
    };
  },[]);
  return <div ref={host} className="yalda-three-scene" aria-hidden="true"/>;
}

