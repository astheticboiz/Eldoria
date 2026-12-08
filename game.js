
// import * as THREE from 'three';

// const world = document.querySelector('#world');

// const scene = new THREE.Scene();
// scene.background = new THREE.Color(0x9fb9c0);
// scene.fog = new THREE.FogExp2(0xa9c2bd, 0.00082);

// const camera = new THREE.PerspectiveCamera(
//   62,
//   innerWidth / innerHeight,
//   0.1,
//   1800
// );

// const renderer = new THREE.WebGLRenderer({
//   antialias: true,
//   powerPreference: 'high-performance'
// });

// renderer.setPixelRatio(Math.min(devicePixelRatio, 1.05));
// renderer.setSize(innerWidth, innerHeight);
// renderer.shadowMap.enabled = true;
// renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// renderer.outputColorSpace = THREE.SRGBColorSpace;
// renderer.toneMapping = THREE.ACESFilmicToneMapping;
// renderer.toneMappingExposure = 1.28;
// renderer.outputColorSpace = THREE.SRGBColorSpace;

// world.appendChild(renderer.domElement);

// // LIGHTING
// scene.add(new THREE.HemisphereLight(0xd9efff, 0x46543c, 2.15));
// scene.add(new THREE.AmbientLight(0xd6e4d8, 0.38));

// const sun = new THREE.DirectionalLight(0xffe2bd, 3.0);
// sun.position.set(-55, 90, 45);
// sun.castShadow = true;
// sun.shadow.mapSize.set(1024, 1024);
// sun.shadow.camera.left = -180;
// sun.shadow.camera.right = 180;
// sun.shadow.camera.top = 180;
// sun.shadow.camera.bottom = -180;
// sun.shadow.bias = -0.00025;

// scene.add(sun);

// // GROUND SURFACES — subtle procedural albedo keeps large surfaces from looking flat.
// function makeSurfaceTexture(base, variation, repeatX, repeatY) {
//   const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
//   const ctx=canvas.getContext('2d'),img=ctx.createImageData(256,256);
//   for(let i=0;i<img.data.length;i+=4){const n=(Math.random()-.5)*variation;img.data[i]=Math.max(0,Math.min(255,base[0]+n));img.data[i+1]=Math.max(0,Math.min(255,base[1]+n));img.data[i+2]=Math.max(0,Math.min(255,base[2]+n));img.data[i+3]=255;}
//   ctx.putImageData(img,0,0);
//   for(let i=0;i<1800;i++){ctx.globalAlpha=.08+Math.random()*.12;ctx.fillStyle=Math.random()>.5?'#d8d0a0':'#243c2a';ctx.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*2,1+Math.random()*2);}
//   const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(repeatX,repeatY);tex.anisotropy=4;return tex;
// }
// const grassTexture=makeSurfaceTexture([230,235,218],16,74,74);
// const dirtTexture=makeSurfaceTexture([112,82,54],34,3,80);
// const groundMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map:grassTexture, roughness: 0.96, vertexColors: true });

// const ground = new THREE.Mesh(
//   new THREE.PlaneGeometry(1800, 1800),
//   groundMat
// );

// ground.rotation.x = -Math.PI / 2;
// ground.receiveShadow = true;
// scene.add(ground);

// // Water is generated locally around lakes; no giant water plane under the entire map.

// // MATERIAL HELPER

// const mat = (color, extra = {}) =>
//   new THREE.MeshStandardMaterial({
//     color,
//     roughness: 1,
//     flatShading: true,
//     ...extra
//   });

// // PLAYER CHARACTER — a proper stylised adventurer silhouette with articulated limbs.
// const hero = new THREE.Group();
// const armor = mat(0x344c57, { metalness: .24, roughness: .62 });
// const armorLight = mat(0x6f8790, { metalness: .48, roughness: .34 });
// const leather = mat(0x4b3025, { roughness: .82 });
// const gold = mat(0xc6a15c, { metalness: .62, roughness: .32 });
// const skin = mat(0xc99470, { roughness: .88 });
// const dark = mat(0x20282b, { roughness: .8 });
// function addPart(parent, geo, material, pos) {
//   const mesh = new THREE.Mesh(geo, material);
//   mesh.position.set(...pos); mesh.castShadow = true; mesh.receiveShadow = true;
//   parent.add(mesh); return mesh;
// }
// const torso = addPart(hero, new THREE.CapsuleGeometry(.47, .72, 5, 10), armor, [0,1.52,0]);
// torso.scale.set(1.05,1.0,.72);
// addPart(hero,new THREE.BoxGeometry(.82,.16,.62),gold,[0,1.15,.02]);
// addPart(hero,new THREE.BoxGeometry(.18,.18,.12),dark,[0,1.15,.38]);
// // Layered shoulder plates and chest insignia.
// for (const side of [-1,1]) {
//   const pauldron=addPart(hero,new THREE.SphereGeometry(.34,12,9),armorLight,[side*.52,1.93,0]);
//   pauldron.scale.set(1.2,.78,1.0);
//   addPart(hero,new THREE.BoxGeometry(.12,.56,.14),gold,[side*.51,1.58,.34]);
// }
// const neck=addPart(hero,new THREE.CylinderGeometry(.16,.19,.22,10),skin,[0,2.05,0]);
// const head=addPart(hero,new THREE.SphereGeometry(.31,16,12),skin,[0,2.34,.015]);
// head.scale.set(.92,1.12,.88);
// // Hair, brow line and a practical traveler's hood/cowl.
// addPart(hero,new THREE.SphereGeometry(.33,12,8,0,Math.PI*2,0,Math.PI*.52),dark,[0,2.49,-.035]);
// addPart(hero,new THREE.BoxGeometry(.62,.12,.48),armor,[0,2.59,.02]);
// addPart(hero,new THREE.BoxGeometry(.67,.09,.52),gold,[0,2.55,.03]);
// for (const side of [-1,1]) addPart(hero,new THREE.SphereGeometry(.035,8,6),dark,[side*.115,2.35,.286]);
// // Cape, hanging behind the shoulders.
// const capeGeo=new THREE.BufferGeometry();
// const capeVerts=new Float32Array([-.35,1.95,-.28,.35,1.95,-.28,-.48,.42,-.42,.48,.42,-.42]);
//  capeGeo.setAttribute('position',new THREE.BufferAttribute(capeVerts,3)); capeGeo.setIndex([0,2,1,1,2,3]); capeGeo.computeVertexNormals();
// const cape=new THREE.Mesh(capeGeo,new THREE.MeshStandardMaterial({color:0x7a302b,side:THREE.DoubleSide,roughness:.95})); cape.castShadow=true; hero.add(cape);
// // Pivoted arms and legs animate naturally while moving.
// const limbs={};
// for (const side of [-1,1]) {
//   const arm=new THREE.Group(); arm.position.set(side*.52,1.91,0); hero.add(arm); limbs[side<0?'leftArm':'rightArm']=arm;
//   addPart(arm,new THREE.CapsuleGeometry(.145,.48,4,8),armor,[0,-.32,0]);
//   addPart(arm,new THREE.SphereGeometry(.17,10,8),armorLight,[0,-.06,0]);
//   addPart(arm,new THREE.CapsuleGeometry(.115,.34,4,8),leather,[0,-.72,.02]);
//   addPart(arm,new THREE.SphereGeometry(.13,9,7),skin,[0,-.98,.06]);
//   const leg=new THREE.Group(); leg.position.set(side*.22,1.0,0); hero.add(leg); limbs[side<0?'leftLeg':'rightLeg']=leg;
//   addPart(leg,new THREE.CapsuleGeometry(.18,.48,4,8),leather,[0,-.34,0]);
//   addPart(leg,new THREE.CapsuleGeometry(.16,.42,4,8),armor,[0,-.78,0]);
//   addPart(leg,new THREE.BoxGeometry(.34,.18,.54),dark,[0,-1.02,.12]);
//   addPart(leg,new THREE.BoxGeometry(.36,.07,.56),gold,[0,-.94,.12]);
// }
// // Sword is attached to the right hand; the blade is tapered rather than a plain cube.
// const sword = new THREE.Group();
// const bladeShape=new THREE.Shape(); bladeShape.moveTo(-.09,0); bladeShape.lineTo(.09,0); bladeShape.lineTo(.065,1.02); bladeShape.lineTo(0,1.28); bladeShape.lineTo(-.065,1.02); bladeShape.close();
// const blade=new THREE.Mesh(new THREE.ExtrudeGeometry(bladeShape,{depth:.045,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.025,bevelThickness:.025}),armorLight); blade.castShadow=true; sword.add(blade);
// const guard=addPart(sword,new THREE.BoxGeometry(.48,.085,.13),gold,[0,.12,.02]);
// addPart(sword,new THREE.CylinderGeometry(.055,.07,.34,8),leather,[0,-.12,.02]);
// addPart(sword,new THREE.SphereGeometry(.09,8,8),gold,[0,-.31,.02]);
// sword.position.set(.02,-.88,.05); sword.rotation.z=-.12; limbs.rightArm.add(sword);
// scene.add(hero);
// hero.rotation.y=Math.PI;

// // RANDOM WORLD GENERATION
// let seed = 90210;

// function random() {
//   seed = (seed * 1664525 + 1013904223) >>> 0;
//   return seed / 4294967296;
// }

// // ===================================
// // WINDING FOREST DIRT PATH
// // ===================================

// const pathMaterial = new THREE.MeshStandardMaterial({
//   color: 0xffffff, map:dirtTexture, roughness: 1,
//   side: THREE.DoubleSide
// });

// const pathEdgeMaterial = new THREE.MeshStandardMaterial({
//   color: 0x493a2b,
//   roughness: 1,
//   side: THREE.DoubleSide
// });

// const pathPoints = [
//   new THREE.Vector3(0, 0.025, 5),
//   new THREE.Vector3(-2, 0.025, -12),
//   new THREE.Vector3(4, 0.025, -28),
//   new THREE.Vector3(13, 0.025, -45),
//   new THREE.Vector3(16, 0.025, -62),
//   new THREE.Vector3(7, 0.025, -80),
//   new THREE.Vector3(-9, 0.025, -99),
//   new THREE.Vector3(-15, 0.025, -120),
//   new THREE.Vector3(-7, 0.025, -145),
//   new THREE.Vector3(3, 0.025, -165),
//   new THREE.Vector3(8, 0.025, -185),
//   new THREE.Vector3(5, 0.025, -205),
//   new THREE.Vector3(5, 0.025, -225)
// ];

// const roadCurve = new THREE.CatmullRomCurve3(pathPoints);

// function createRoad(curve, width, material, heightOffset = 0) {
//   const segments = 220;
//   const positions = [];
//   const uvs = [];
//   const indices = [];

//   for (let i = 0; i <= segments; i++) {
//     const t = i / segments;
//     const point = curve.getPointAt(t);
//     const tangent = curve.getTangentAt(t).normalize();

//     const side = new THREE.Vector3()
//       .crossVectors(tangent, new THREE.Vector3(0, 1, 0))
//       .normalize();

//     const left = point.clone().addScaledVector(side, width / 2);
//     const right = point.clone().addScaledVector(side, -width / 2);

//     left.y = heightOffset;
//     right.y = heightOffset;

//     positions.push(
//       left.x, left.y, left.z,
//       right.x, right.y, right.z
//     );

//     uvs.push(0, t * 18, 1, t * 18);

//     if (i < segments) {
//       const a = i * 2;

//       indices.push(
//         a, a + 2, a + 1,
//         a + 1, a + 2, a + 3
//       );
//     }
//   }

//   const geometry = new THREE.BufferGeometry();

//   geometry.setAttribute(
//     'position',
//     new THREE.Float32BufferAttribute(positions, 3)
//   );

//   geometry.setAttribute(
//     'uv',
//     new THREE.Float32BufferAttribute(uvs, 2)
//   );

//   geometry.setIndex(indices);
//   geometry.computeVertexNormals();

//   const road = new THREE.Mesh(geometry, material);

//   road.receiveShadow = true;
//   road.frustumCulled = true;

//   scene.add(road);

//   return road;
// }

// createRoad(roadCurve, 8.6, pathEdgeMaterial, 0.075);
// createRoad(roadCurve, 6.8, pathMaterial, 0.095);

// // A second long trail branches east into the highlands.
// const eastTrail = new THREE.CatmullRomCurve3([
//   new THREE.Vector3(5, 0.03, -28),
//   new THREE.Vector3(45, 0.03, -10),
//   new THREE.Vector3(105, 0.03, 12),
//   new THREE.Vector3(190, 0.03, 28),
//   new THREE.Vector3(285, 0.03, 65),
//   new THREE.Vector3(390, 0.03, 125),
//   new THREE.Vector3(505, 0.03, 205),
//   new THREE.Vector3(625, 0.03, 300)
// ]);
// createRoad(eastTrail, 7.5, pathEdgeMaterial, 0.075);
// createRoad(eastTrail, 5.8, pathMaterial, 0.095);

// // A rolling, vertex-painted landscape. The old road corridor is deliberately flattened
// // so paths sit naturally on the terrain rather than floating above it.
// const terrainRoadSamples = [roadCurve,eastTrail].flatMap(curve => Array.from({length:61},(_,i)=>curve.getPointAt(i/60)));
// function terrainRoadDistance(x, z) {
//   let best = 1e9;
//   for (const pt of terrainRoadSamples) {
//     const dx = x - pt.x, dz = z - pt.z;
//     const d = dx * dx + dz * dz;
//     if (d < best) best = d;
//   }
//   return Math.sqrt(best);
// }
// function heightAt(x, z) {
//   const ridge = Math.sin(x * 0.008 + Math.sin(z * 0.004) * 1.7) * 1.25
//     + Math.cos(z * 0.010 - x * 0.003) * 1.0
//     + Math.sin((x + z) * 0.021) * 0.32;
//   const hills = Math.max(0, Math.sin(x * 0.0032 + 1.1) * Math.cos(z * 0.0038 - 0.6)) * 2.0;
//   const d = terrainRoadDistance(x, z);
//   const flatten = THREE.MathUtils.smoothstep(d, 5, 23);
//   return Math.max(-0.25, (ridge + hills) * flatten);
// }
// {
//   const segments = 180, size = 1800, half = size / 2;
//   const geo = new THREE.PlaneGeometry(size, size, segments, segments);
//   geo.rotateX(-Math.PI / 2);
//   const pos = geo.attributes.position;
//   const colors = [];
//   const low = new THREE.Color().setRGB(.40,.54,.32), mid = new THREE.Color().setRGB(.64,.75,.45);
//   const high = new THREE.Color().setRGB(.76,.75,.56), stone = new THREE.Color().setRGB(.55,.52,.43);
//   for (let i = 0; i < pos.count; i++) {
//     const x = pos.getX(i), z = pos.getZ(i);
//     const h = heightAt(x, z);
//     pos.setY(i, h - 0.04);
//     const n = (Math.sin(x * .017) * Math.cos(z * .014) + 1) * .5;
//     const c = low.clone().lerp(mid, THREE.MathUtils.clamp(.34 + n * .5 + h * .025, 0, 1));
//     if (h > 1.7) c.lerp(high, Math.min(.38, (h - 1.7) * .11));
//     if (n < .13 && h > .7) c.lerp(stone, .25);
//     colors.push(c.r, c.g, c.b);
//   }
//   geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
//   geo.computeVertexNormals();
//   ground.geometry.dispose();
//   ground.geometry = geo;
//   ground.rotation.x = 0;
//   ground.position.y = 0;
//   ground.receiveShadow = true;
// }

// // Distant atmospheric sky, a warm sun disc and high cloud banks.
// {
//   const sky = new THREE.Mesh(new THREE.SphereGeometry(1700, 32, 18), new THREE.ShaderMaterial({
//     side: THREE.BackSide, depthWrite: false,
//     vertexShader: `varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
//     fragmentShader: `varying vec3 vP; void main(){ float h=normalize(vP).y; vec3 low=vec3(0.72,0.82,0.78); vec3 high=vec3(0.19,0.34,0.39); vec3 c=mix(low,high,smoothstep(-0.12,0.72,h)); gl_FragColor=vec4(c,1.0); }`
//   }));
//   scene.add(sky);
//   const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(18, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe1ac }));
//   sunDisc.position.set(-470, 330, -900); scene.add(sunDisc);
//   const cloudMat = new THREE.MeshStandardMaterial({ color: 0xe6eee6, roughness: 1, transparent: true, opacity: .34, depthWrite: false });
//   for (let i=0;i<22;i++) {
//     const cloud = new THREE.Group();
//     const count = 4 + Math.floor(random()*4);
//     for(let j=0;j<count;j++) {
//       const puff = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 7), cloudMat);
//       puff.position.set((j-(count-1)/2)*13, random()*4, random()*7);
//       puff.scale.set(10+random()*9, 3+random()*3, 5+random()*5);
//       cloud.add(puff);
//     }
//     cloud.position.set((random()-.5)*1450, 125+random()*95, (random()-.5)*1450);
//     scene.add(cloud);
//   }
// }

// function isNearRoad(x, z, clearance = 5.5) {
//   for (let i = 0; i <= 140; i++) {
//     const t = i / 140;
//     for (const curve of [roadCurve, eastTrail]) {
//       const point = curve.getPointAt(t);
//       const dx = x - point.x;
//       const dz = z - point.z;
//       if (dx * dx + dz * dz < clearance * clearance) return true;
//     }
//   }

//   return false;
// }


// // NATURAL GRASS CLUSTERS
// const grassGeometry = new THREE.ConeGeometry(0.045, 0.28, 3);

// const grassColors = [
//   0x66894c,
//   0x789b56,
//   0x91a86c,
//   0x587b43
// ];

// const grassMeshes = grassColors.map(color => {
//   const mesh = new THREE.InstancedMesh(
//     grassGeometry,
//     mat(color),
//     6500
//   );

//   mesh.castShadow = false;
//   mesh.receiveShadow = false;

//   scene.add(mesh);

//   return mesh;
// });

// const grassCounts = [0, 0, 0, 0];
// const dummy = new THREE.Object3D();

// for (let i = 0; i < 14000; i++) {
//   const x = (random() - 0.5) * 1450;
//   const z = (random() - 0.5) * 1450;

//   // Keep the starting area clear
//   if (
//   Math.hypot(x, z) < 10 ||
//   isNearRoad(x, z, 4.5)
// ) continue;

//   const colorIndex = Math.floor(random() * 4);
//   const mesh = grassMeshes[colorIndex];

//   const index = grassCounts[colorIndex]++;

//   if (index >= 6500) continue;

//   dummy.position.set(
//     x,
//     heightAt(x,z) + 0.12,
//     z
//   );

//   dummy.rotation.set(
//     0,
//     random() * Math.PI * 2,
//     (random() - 0.5) * 0.3
//   );

//   const scale = 0.65 + random() * 0.8;

//   dummy.scale.set(scale, scale, scale);

//   dummy.updateMatrix();

//   mesh.setMatrixAt(index, dummy.matrix);
// }

// grassMeshes.forEach((mesh, index) => {
//   mesh.count = grassCounts[index];
//   mesh.instanceMatrix.needsUpdate = true;
// });




// const obstacles = [];
// const enemies = [];
// const herbs = [];
// const landmarks = [];
// const npcs = [];

// // TREES
// // Build one detailed tree mesh and instance it across the entire forest. This keeps
// // draw calls low enough for integrated graphics while retaining rich silhouettes.
// function combineParts(parts) {
//   const positions=[], colors=[];
//   for(const part of parts) {
//     const g=part.geometry.toNonIndexed();
//     g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...part.position),new THREE.Quaternion().setFromEuler(new THREE.Euler(...(part.rotation||[0,0,0]))),new THREE.Vector3(...(part.scale||[1,1,1]))));
//     const a=g.attributes.position;
//     for(let i=0;i<a.count;i++) {positions.push(a.getX(i),a.getY(i),a.getZ(i));colors.push(part.color[0],part.color[1],part.color[2]);}
//     g.dispose();
//   }
//   const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));out.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));out.computeVertexNormals();return out;
// }
// const barkParts=[
//   {geometry:new THREE.CylinderGeometry(.38,.52,5.6,9),position:[0,2.8,0],color:[.43,.29,.19]},
//   ...Array.from({length:4},(_,i)=>{const a=i*Math.PI/2+.3;return {geometry:new THREE.CylinderGeometry(.08,.17,2.45,7),position:[Math.cos(a)*.78,3.55,Math.sin(a)*.78],rotation:[Math.sin(a)*.72,0,Math.cos(a)*-.72],color:[.52,.36,.23]};}),
//   ...Array.from({length:4},(_,i)=>{const a=i*Math.PI/2;return {geometry:new THREE.ConeGeometry(.34,1.25,6),position:[Math.cos(a)*.38,.48,Math.sin(a)*.38],rotation:[Math.sin(a)*.48,0,Math.cos(a)*-.48],color:[.48,.32,.21]};})
// ];
// const leafPalette=[[.19,.36,.23],[.24,.42,.25],[.31,.47,.27],[.38,.51,.30],[.21,.36,.29]];
// const leafParts=Array.from({length:9},(_,i)=>{const a=i*Math.PI*2/8;return {geometry:new THREE.IcosahedronGeometry(1.5+(i%3)*.13,1),position:[Math.cos(a)*(i===8?0:1.18),i===8?6.25:4.75+(i%3)*.46,Math.sin(a)*(i===8?0:1.12)],scale:[1.15,1.0+(i%2)*.2,1.08],rotation:[0,a,0],color:leafPalette[i%leafPalette.length]};});
// const treeTrunkGeometry=combineParts(barkParts), treeLeafGeometry=combineParts(leafParts);
// const treeTrunks=new THREE.InstancedMesh(treeTrunkGeometry,new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:1}),420);
// const treeLeaves=new THREE.InstancedMesh(treeLeafGeometry,new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:1}),420);
// treeTrunks.castShadow=true;treeTrunks.receiveShadow=true;treeLeaves.castShadow=true;treeLeaves.receiveShadow=true;
// const treeDummy=new THREE.Object3D();let treeCount=0;
// function makeTree(x,z,s=1) {
//   if(treeCount>=420)return;
//   const y=heightAt(x,z);treeDummy.position.set(x,y,z);treeDummy.rotation.set(0,random()*Math.PI*2,0);treeDummy.scale.setScalar(s);treeDummy.updateMatrix();
//   treeTrunks.setMatrixAt(treeCount,treeDummy.matrix);treeLeaves.setMatrixAt(treeCount,treeDummy.matrix);
//   const shade=.88+random()*.22;treeLeaves.setColorAt(treeCount,new THREE.Color(shade,shade,shade));
//   treeCount++;obstacles.push({x,z,r:1.55*s});
// }

// // ROCKS
// function makeRock(x, z, s = 1) {
//   const rock = addPart(
//     scene,
//     new THREE.DodecahedronGeometry(1.4 * s, 0),
//     mat(random() > 0.5 ? 0x777b75 : 0x8c887d),
//     [x, heightAt(x,z) + 0.65 * s, z]
//   );

//   rock.scale.y = 0.7;
//   rock.rotation.set(random(), random() * 3, random());

//   obstacles.push({
//     x,
//     z,
//     r: 1.2 * s
//   });
// }

// // GENERATE FOREST
// for (let i = 0; i < 420; i++) {
//   const x = (random() - 0.5) * 1450;
//   const z = (random() - 0.5) * 1450;

//   if (
//     Math.hypot(x, z) < 13 ||
//     isNearRoad(x, z, 6)
//   ) continue;

//   makeTree(x, z, 0.8 + random() * 0.9);
// }
// treeTrunks.count=treeCount;treeLeaves.count=treeCount;treeTrunks.instanceMatrix.needsUpdate=true;treeLeaves.instanceMatrix.needsUpdate=true;if(treeLeaves.instanceColor)treeLeaves.instanceColor.needsUpdate=true;scene.add(treeTrunks,treeLeaves);

// for (let i = 0; i < 160; i++) {
//   const x = (random() - 0.5) * 1450;
//   const z = (random() - 0.5) * 1450;

//   if (
//     Math.hypot(x, z) < 12 ||
//     isNearRoad(x, z, 4.5)
//   ) continue;

//   makeRock(x, z, 0.55 + random() * 0.8);
// }

// const bushMaterials = [
//   mat(0x355f3b),
//   mat(0x426f43),
//   mat(0x587d49)
// ];

// const flowerMaterials = [
//   mat(0xe7d28a),
//   mat(0xd9a6a0),
//   mat(0xe8e3c7)
// ];

// function makeBush(x, z, scale = 1) {
//   const bush = new THREE.Group();

//   for (let i = 0; i < 3; i++) {
//     const puff = new THREE.Mesh(
//       new THREE.IcosahedronGeometry(0.75, 1),
//       bushMaterials[i]
//     );

//     puff.position.set(
//       (i - 1) * 0.48,
//       0.55 + (i % 2) * 0.12,
//       (i % 2) * 0.22
//     );

//     puff.scale.set(1.1, 0.8, 0.9);
//     puff.castShadow = true;

//     bush.add(puff);
//   }

//   bush.position.set(x, heightAt(x,z), z);
//   bush.scale.setScalar(scale);

//   scene.add(bush);
// }

// for (let i = 0; i < 150; i++) {
//   const x = (random() - 0.5) * 1400;
//   const z = (random() - 0.5) * 1400;

//   if (
//     Math.hypot(x, z) < 13 ||
//     isNearRoad(x, z, 7)
//   ) continue;

//   makeBush(x, z, 0.55 + random() * 0.65);
// }

// // DISTANT OPEN-WORLD BIOMES. Instancing keeps the large world playable on integrated graphics.
// const distantTrunk = new THREE.CylinderGeometry(0.18, 0.3, 3.4, 7);
// const distantCrown = new THREE.ConeGeometry(2.0, 5.2, 7);
// const trunkInstances = new THREE.InstancedMesh(distantTrunk, mat(0x64452f), 1800);
// const crownInstances = new THREE.InstancedMesh(distantCrown, mat(0x315b3d), 1800);
// trunkInstances.castShadow = false; crownInstances.castShadow = false;
// const farDummy = new THREE.Object3D();
// let farCount = 0;
// for (let i = 0; i < 1800; i++) {
//   const angle = random() * Math.PI * 2;
//   const radius = 285 + random() * 500;
//   const x = Math.cos(angle) * radius + (random() - .5) * 90;
//   const z = Math.sin(angle) * radius + (random() - .5) * 90;
//   if (Math.abs(x) > 850 || Math.abs(z) > 850 || isNearRoad(x, z, 7)) continue;
//   const scale = .65 + random() * 1.05;
//   farDummy.position.set(x, heightAt(x,z) + 1.7 * scale, z);
//   farDummy.rotation.y = random() * Math.PI * 2;
//   farDummy.scale.setScalar(scale);
//   farDummy.updateMatrix();
//   trunkInstances.setMatrixAt(farCount, farDummy.matrix);
//   farDummy.position.y = heightAt(x,z) + 5.2 * scale;
//   farDummy.scale.setScalar(scale);
//   farDummy.updateMatrix();
//   crownInstances.setMatrixAt(farCount, farDummy.matrix);
//   obstacles.push({ x, z, r: 1.15 * scale });
//   farCount++;
// }
// trunkInstances.count = farCount; crownInstances.count = farCount;
// scene.add(trunkInstances, crownInstances);

// // Mountain silhouettes and a ruined frontier settlement give distant destinations a skyline.
// const mountainMat = mat(0x65736d, { roughness: 1 });
// for (let i = 0; i < 26; i++) {
//   const a = (i / 26) * Math.PI * 2;
//   const r = 760 + random() * 65;
//   const h = 85 + random() * 95;
//   const mountain = new THREE.Mesh(new THREE.ConeGeometry(55 + random()*35, h, 7), mountainMat);
//   mountain.position.set(Math.cos(a)*r, h/2 - 9, Math.sin(a)*r);
//   mountain.rotation.y = random()*Math.PI;
//   mountain.castShadow = false;
//   scene.add(mountain);
// }

// function buildOutpost(x, z, name) {
//   const site = new THREE.Group();
//   const stone = mat(0x77766a), timber = mat(0x4b3528), roof = mat(0x684638);
//   const base = new THREE.Mesh(new THREE.CylinderGeometry(8, 9, 1.1, 8), stone); base.position.y=.55; site.add(base);
//   const tower = new THREE.Mesh(new THREE.BoxGeometry(5, 10, 5), timber); tower.position.set(0,5.5,0); tower.castShadow=true; site.add(tower);
//   const cap = new THREE.Mesh(new THREE.ConeGeometry(4.5, 4, 4), roof); cap.position.set(0,12,0); cap.rotation.y=Math.PI/4; site.add(cap);
//   const beacon = new THREE.PointLight(0xffbd72, 1.4, 32); beacon.position.set(0,7,0); site.add(beacon);
//   site.position.set(x,heightAt(x,z),z); scene.add(site);
//   landmarks.push({ mesh: site, discovered: false, name });
// }
// buildOutpost(310, -210, 'Ashenwatch Outpost');
// buildOutpost(-360, 240, 'The Broken Watch');
// buildOutpost(180, 510, 'Northwind Beacon');

// // THE STARTING SETTLEMENT — timber-and-stone cottages, lanterns, market stalls and a square.
// const village = new THREE.Group();
// const stoneWall = mat(0x77766a,{roughness:.94}), timberWall=mat(0x684832,{roughness:.92});
// const plaster=mat(0xc8b58e,{roughness:.96}), roofMat=mat(0x493b36,{roughness:.92});
// const iron=mat(0x30383a,{metalness:.65,roughness:.42});
// function makeHouse(x,z,scale=1,variant=0) {
//   const h=new THREE.Group();
//   const w=variant===0?7:variant===1?9:6, d=variant===0?6:7;
//   const base=new THREE.Mesh(new THREE.BoxGeometry(w+.45,.65,d+.45),stoneWall); base.position.y=.34; base.castShadow=true; base.receiveShadow=true; h.add(base);
//   const walls=new THREE.Mesh(new THREE.BoxGeometry(w,4.2,d),plaster); walls.position.y=2.65; walls.castShadow=true; h.add(walls);
//   const roof1=new THREE.Mesh(new THREE.BoxGeometry(w*.58,.28,d+1.1),roofMat); roof1.position.set(-w*.25,5.0,0); roof1.rotation.z=-.58; roof1.castShadow=true; h.add(roof1);
//   const roof2=new THREE.Mesh(new THREE.BoxGeometry(w*.58,.28,d+1.1),roofMat); roof2.position.set(w*.25,5.0,0); roof2.rotation.z=.58; roof2.castShadow=true; h.add(roof2);
//   // Exposed timber framing and a warm front door.
//   for(const side of [-1,1]) {
//     const beam=new THREE.Mesh(new THREE.BoxGeometry(.22,4.1,.24),timberWall); beam.position.set(side*(w/2-.35),2.65,d/2+.035); h.add(beam);
//   }
//   const cross=new THREE.Mesh(new THREE.BoxGeometry(w-.4,.22,.24),timberWall); cross.position.set(0,4.25,d/2+.04); h.add(cross);
//   const door=new THREE.Mesh(new THREE.BoxGeometry(1.25,2.5,.18),timberWall); door.position.set(0,1.58,d/2+.13); h.add(door);
//   const knob=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),gold); knob.position.set(.42,1.55,d/2+.25); h.add(knob);
//   for(const side of [-1,1]) {
//     const win=new THREE.Mesh(new THREE.BoxGeometry(1.05,1.0,.16),iron); win.position.set(side*w*.29,2.85,d/2+.12); h.add(win);
//     const glow=new THREE.Mesh(new THREE.PlaneGeometry(.8,.76),new THREE.MeshBasicMaterial({color:0xffd58b})); glow.position.set(side*w*.29,2.85,d/2+.215); h.add(glow);
//     const mullion=new THREE.Mesh(new THREE.BoxGeometry(.07,1.05,.08),timberWall); mullion.position.set(side*w*.29,2.85,d/2+.27); h.add(mullion);
//   }
//   const chimney=new THREE.Mesh(new THREE.BoxGeometry(.9,2.2,.9),stoneWall); chimney.position.set(w*.28,6.1,-d*.18); h.add(chimney);
//   const chimneyCap=new THREE.Mesh(new THREE.BoxGeometry(1.15,.2,1.15),roofMat); chimneyCap.position.set(w*.28,7.25,-d*.18); h.add(chimneyCap);
//   // hanging lantern by the entrance
//   const post=new THREE.Mesh(new THREE.CylinderGeometry(.045,.06,1.0,7),iron); post.position.set(-1.05,3.25,d/2+.18); h.add(post);
//   const lamp=new THREE.Mesh(new THREE.BoxGeometry(.38,.48,.38),new THREE.MeshStandardMaterial({color:0xffc56f,emissive:0xff9d37,emissiveIntensity:1.4})); lamp.position.set(-1.05,3.0,d/2+.2); h.add(lamp);
//   h.position.set(x,heightAt(x,z),z); h.scale.setScalar(scale); h.rotation.y=variant*.37; village.add(h);
// }
// makeHouse(23,-14,1.05,0); makeHouse(-25,-26,.9,1); makeHouse(36,25,.82,2); makeHouse(-42,24,.95,0); makeHouse(8,48,.78,1);
// // Market canopy, stalls, barrels and stacked crates.
// const stall=new THREE.Group();
// const stallTop=new THREE.Mesh(new THREE.BoxGeometry(8,.22,5),timberWall); stallTop.position.y=2.4; stall.add(stallTop);
// const canopy=new THREE.Mesh(new THREE.BoxGeometry(8,.18,5),mat(0x9b5140)); canopy.position.y=3.6; stall.add(canopy);
// for(const x of [-3.6,3.6]) for(const z of [-2.1,2.1]) {const pole=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,3.5,8),timberWall); pole.position.set(x,1.75,z); stall.add(pole);}
// stall.position.set(-3,heightAt(-3,-6),-6); village.add(stall);
// for(let i=0;i<6;i++) {const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.45,.5,1.1,10),timberWall); barrel.position.set(13+(i%3)*2,heightAt(13+(i%3)*2,7+Math.floor(i/3)*2)+.55,7+Math.floor(i/3)*2); village.add(barrel);}
// for(let i=0;i<4;i++) {const crate=new THREE.Mesh(new THREE.BoxGeometry(.9,.9,.9),timberWall); crate.position.set(-14+i*1.1,heightAt(-14+i*1.1,8)+.45,8); village.add(crate);}
// scene.add(village);
// function makeVillager(x,z,role) {
//   const npc=new THREE.Group();
//   addPart(npc,new THREE.CapsuleGeometry(.34,.68,4,8),mat(role==='Merchant'?0x42636a:0x74543b),[0,1.25,0]);
//   addPart(npc,new THREE.SphereGeometry(.25,12,10),mat(0xc99572),[0,1.98,0]);
//   addPart(npc,new THREE.ConeGeometry(.32,.35,8),mat(role==='Merchant'?0x8d573b:0x40563f),[0,2.28,0]);
//   addPart(npc,new THREE.BoxGeometry(.72,.12,.48),gold,[0,.92,0]);
//   for(const side of [-1,1]) {addPart(npc,new THREE.CapsuleGeometry(.1,.48,3,7),mat(0x604b39),[side*.43,1.25,0]);addPart(npc,new THREE.BoxGeometry(.22,.68,.24),mat(0x453a30),[side*.18,.4,0]);}
//   npc.position.set(x,heightAt(x,z),z);scene.add(npc);npcs.push({mesh:npc,role,name:role==='Merchant'?'Mira the Trader':'Elder Rowan'});
// }
// makeVillager(-7,-15,'Merchant'); makeVillager(18,14,'Elder');
// // A winding creek through the meadow with a hand-built ribbon surface and pebble banks.
// {
//   const creekCurve=new THREE.CatmullRomCurve3([new THREE.Vector3(-170,0,-330),new THREE.Vector3(-145,0,-270),new THREE.Vector3(-110,0,-220),new THREE.Vector3(-80,0,-160),new THREE.Vector3(-35,0,-110),new THREE.Vector3(15,0,-70)]);
//   const verts=[],uv=[],idx=[],steps=120;
//   for(let i=0;i<=steps;i++) {
//     const t=i/steps, pt=creekCurve.getPointAt(t), tan=creekCurve.getTangentAt(t).normalize();
//     const side=new THREE.Vector3().crossVectors(tan,new THREE.Vector3(0,1,0)).normalize();
//     const width=5.5+Math.sin(t*Math.PI*8)*.8;
//     for(const sign of [-1,1]) {const v=pt.clone().addScaledVector(side,sign*width); v.y=heightAt(v.x,v.z)+.035; verts.push(v.x,v.y,v.z); uv.push(sign*.5,t*8);}
//     if(i<steps){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}
//   }
//   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
//   const water=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:0x4b9c9c,roughness:.16,metalness:.18,clearcoat:1,clearcoatRoughness:.12,transparent:true,opacity:.9,side:THREE.DoubleSide}));scene.add(water);
//   const pebbleMat=mat(0x777d73); for(let i=0;i<150;i++){const t=random(),pt=creekCurve.getPointAt(t),tan=creekCurve.getTangentAt(t),side=new THREE.Vector3().crossVectors(tan,new THREE.Vector3(0,1,0)).normalize(),sgn=random()>.5?1:-1;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.35+random()*.8,0),pebbleMat);rock.position.set(pt.x+side.x*sgn*(6+random()*2),heightAt(pt.x+side.x*sgn*7,pt.z+side.z*sgn*7)+.25,pt.z+side.z*sgn*(6+random()*2));rock.scale.y=.55;scene.add(rock);}
// }

// // FLOWERS

// function makeFlower(x, z, material) {
//   const stem = new THREE.Mesh(
//     new THREE.CylinderGeometry(0.025, 0.035, 0.32, 5),
//     mat(0x527746)
//   );

//   stem.position.set(x, heightAt(x,z) + 0.16, z);
//   scene.add(stem);

//   const bloom = new THREE.Mesh(
//     new THREE.SphereGeometry(0.12, 7, 6),
//     material
//   );

//   bloom.position.set(x, heightAt(x,z) + 0.36, z);
//   bloom.castShadow = true;

//   scene.add(bloom);
// }

// for (let i = 0; i < 120; i++) {
//   const x = (random() - 0.5) * 1300;
//   const z = (random() - 0.5) * 1300;

//   if (
//     Math.hypot(x, z) < 12 ||
//     isNearRoad(x, z, 5.5)
//   ) continue;

//   const flowerMaterial =
//     flowerMaterials[Math.floor(random() * flowerMaterials.length)];

//   makeFlower(x, z, flowerMaterial);
// }

// function createCave() {
//   const cave = new THREE.Group();

//   const rockMaterial = new THREE.MeshStandardMaterial({
//     color: 0x51483d,
//     roughness: 1,
//     flatShading: true
//   });

//   const darkMaterial = new THREE.MeshBasicMaterial({
//     color: 0x050607,
//     side: THREE.DoubleSide
//   });

//   // MAIN ROCK FORMATIONS
//   function addCaveRock(x, y, z, sx, sy, sz) {
//     const rock = new THREE.Mesh(
//       new THREE.DodecahedronGeometry(2.2, 1),
//       rockMaterial
//     );

//     rock.position.set(x, y, z);
//     rock.scale.set(sx, sy, sz);

//     rock.rotation.set(
//       random() * 0.3,
//       random() * Math.PI,
//       random() * 0.2
//     );

//     rock.castShadow = true;
//     rock.receiveShadow = true;

//     cave.add(rock);
//   }

//   // MOUNTAIN SIDES
//   addCaveRock(-7, 3, -3, 2.2, 2.5, 2.5);
//   addCaveRock(-8, 6, -5, 2.4, 2.5, 2.8);
//   addCaveRock(-6, 9, -6, 2.8, 2, 3);

//   addCaveRock(7, 3, -3, 2.2, 2.5, 2.5);
//   addCaveRock(8, 6, -5, 2.4, 2.5, 2.8);
//   addCaveRock(6, 9, -6, 2.8, 2, 3);

//   // TOP OF THE MOUNTAIN
//   addCaveRock(-3, 11, -6, 2.5, 2, 3);
//   addCaveRock(0, 12, -7, 3, 2.2, 3);
//   addCaveRock(3, 11, -6, 2.5, 2, 3);

//   // LOWER ROCKS
//   addCaveRock(-6, 0.8, -2, 2, 1.2, 2);
//   addCaveRock(6, 0.8, -2, 2, 1.2, 2);

//   // DARK CAVE OPENING
//   const entrance = new THREE.Mesh(
//     new THREE.CircleGeometry(5, 16),
//     darkMaterial
//   );

//   entrance.position.set(0, 4.5, 0);
//   cave.add(entrance);

//   // INNER TUNNEL
//   const tunnel = new THREE.Mesh(
//     new THREE.CylinderGeometry(
//       4.1, 4.1, 18, 16, 1, true
//     ),
//     darkMaterial
//   );

//   tunnel.rotation.x = Math.PI / 2;
//   tunnel.position.set(0, 4.5, -9);

//   cave.add(tunnel);

//   // DARK END OF THE TUNNEL
//   const tunnelEnd = new THREE.Mesh(
//     new THREE.CircleGeometry(4.1, 16),
//     darkMaterial
//   );

//   tunnelEnd.position.set(0, 4.5, -18);
//   cave.add(tunnelEnd);

//   // TORCHES
//   const torchMaterial = new THREE.MeshStandardMaterial({
//     color: 0xffa34d,
//     emissive: 0xff6b16,
//     emissiveIntensity: 2
//   });

//   [-5.3, 5.3].forEach(x => {
//     const torch = new THREE.Mesh(
//       new THREE.SphereGeometry(0.3, 8, 8),
//       torchMaterial
//     );

//     torch.position.set(x, 3, 0.5);
//     cave.add(torch);

//     const light = new THREE.PointLight(
//       0xff8a36,
//       2.5,
//       15
//     );

//     light.position.set(x, 3, 1);
//     cave.add(light);
//   });

//   // CAVE CRYSTALS
//   const crystalMaterial = new THREE.MeshStandardMaterial({
//     color: 0x35bde0,
//     emissive: 0x087ba5,
//     emissiveIntensity: 1.5,
//     roughness: 0.35
//   });

//   for (let i = 0; i < 7; i++) {
//     const crystal = new THREE.Mesh(
//       new THREE.OctahedronGeometry(0.55 + random() * 0.5),
//       crystalMaterial
//     );

//     crystal.position.set(
//       (random() - 0.5) * 6,
//       1 + random() * 5,
//       -5 - random() * 10
//     );

//     crystal.rotation.z = random();
//     cave.add(crystal);
//   }

//   // FINAL CAVE POSITION
//   cave.position.set(5, 0, -225);

//   scene.add(cave);
// }

// createCave();

// // ENEMIES
// function makeEnemy(x, z, index, boss = false) {
//   const group=new THREE.Group();
//   const hide=mat(boss?0x302a39:(index%2?0x53664a:0x77503e),{roughness:.86});
//   const hideLight=mat(boss?0x66506f:(index%2?0x809064:0xa36d4c),{roughness:.72});
//   const bone=mat(0xd0c49d,{roughness:.9});
//   const eyeMat=mat(0xffb05c,{emissive:0xff5b18,emissiveIntensity:2.4});
//   const scale=boss?1.9:1;
//   const torso=addPart(group,new THREE.CapsuleGeometry(.48,.72,5,10),hide,[0,1.42,0]);
//   torso.scale.set(1.2,1,.85);
//   addPart(group,new THREE.SphereGeometry(.42,12,10),hideLight,[0,2.18,.02]);
//   // Brow ridge, tusks and luminous eyes.
//   addPart(group,new THREE.BoxGeometry(.65,.17,.32),hide,[0,2.43,.22]);
//   for(const side of [-1,1]) {
//     addPart(group,new THREE.SphereGeometry(boss?.095:.075,9,7),eyeMat,[side*.16,2.22,.39]);
//     const tusk=addPart(group,new THREE.ConeGeometry(.09,.38,7),bone,[side*.28,1.96,.34]); tusk.rotation.x=Math.PI;
//   }
//   const limbs={};
//   for(const side of [-1,1]) {
//     const arm=new THREE.Group(); arm.position.set(side*.53,1.82,0); group.add(arm); limbs[side<0?'leftArm':'rightArm']=arm;
//     addPart(arm,new THREE.CapsuleGeometry(.18,.62,4,8),hideLight,[0,-.39,0]);
//     addPart(arm,new THREE.SphereGeometry(.2,9,7),hide,[0,-.78,.08]);
//     const leg=new THREE.Group(); leg.position.set(side*.24,.95,0); group.add(leg); limbs[side<0?'leftLeg':'rightLeg']=leg;
//     addPart(leg,new THREE.CapsuleGeometry(.2,.62,4,8),hide,[0,-.42,0]);
//     addPart(leg,new THREE.BoxGeometry(.34,.22,.48),bone,[0,-.79,.12]);
//   }
//   if(boss) {
//     const mantle=addPart(group,new THREE.SphereGeometry(.82,12,9),mat(0x171b27),[0,1.8,-.15]); mantle.scale.set(1.3,1.05,.75);
//     for(const side of [-1,1]) {
//       const horn=addPart(group,new THREE.ConeGeometry(.18,1.25,8),bone,[side*.42,2.9,-.02]); horn.rotation.z=side*-.52;
//     }
//     addPart(group,new THREE.BoxGeometry(1.1,.13,.18),mat(0x8e6b43,{metalness:.6}),[0,1.35,.42]);
//   }
//   group.scale.setScalar(scale); group.position.set(x,heightAt(x,z),z);
//   group.userData={hp:boss?1100:80,maxHp:boss?1100:80,alive:true,name:boss?'The Hollow King':(index%2?'Mossback':'Wild Stalker'),attackAt:0,limbs,boss,phase:random()*6};
//   scene.add(group); enemies.push(group); return group;
// }

// function createCaveInterior() {
//   const caveGroup = new THREE.Group();

//   const stoneMaterial = mat(0x343a40);
//   const floorMaterial = mat(0x252a2e);

//   // CAVE FLOOR
//   const floor = new THREE.Mesh(
//     new THREE.PlaneGeometry(100, 100),
//     floorMaterial
//   );

//   floor.rotation.x = -Math.PI / 2;
//   floor.position.set(400, -0.1, 400);
//   floor.receiveShadow = true;

//   caveGroup.add(floor);

//   // ROCKY WALLS
//   const walls = [
//     [400, 6, 350, 100, 12, 3],
//     [400, 6, 450, 100, 12, 3],
//     [350, 6, 400, 3, 12, 100],
//     [450, 6, 400, 3, 12, 100]
//   ];

//   walls.forEach(([x, y, z, sx, sy, sz]) => {
//     const wall = new THREE.Mesh(
//       new THREE.BoxGeometry(sx, sy, sz),
//       stoneMaterial
//     );

//     wall.position.set(x, y, z);
//     wall.castShadow = true;
//     wall.receiveShadow = true;

//     caveGroup.add(wall);
//   });

//   // GLOWING CRYSTALS
//   const crystalMaterial = new THREE.MeshStandardMaterial({
//     color: 0x42c9ed,
//     emissive: 0x087ba5,
//     emissiveIntensity: 2,
//     roughness: 0.3
//   });

//   for (let i = 0; i < 18; i++) {
//     const crystal = new THREE.Mesh(
//       new THREE.OctahedronGeometry(0.7 + random() * 0.8),
//       crystalMaterial
//     );

//     crystal.position.set(
//       365 + random() * 70,
//       1 + random() * 7,
//       365 + random() * 70
//     );

//     crystal.rotation.set(
//       random(),
//       random(),
//       random()
//     );

//     caveGroup.add(crystal);

//     const glow = new THREE.PointLight(0x28bde8, 1.2, 9);
//     glow.position.copy(crystal.position);
//     caveGroup.add(glow);
//   }

//   // AMBIENT CAVE LIGHT
//   const caveLight = new THREE.PointLight(
//     0x7ca9c9,
//     3,
//     75
//   );

//   caveLight.position.set(400, 10, 400);
//   caveGroup.add(caveLight);

//   scene.add(caveGroup);
// }

// // CREATE THE CAVE INTERIOR
// createCaveInterior();
// const caveExitGlow = new THREE.Mesh(new THREE.TorusGeometry(3.2, .28, 10, 36), new THREE.MeshStandardMaterial({ color: 0x62d8e8, emissive: 0x159db9, emissiveIntensity: 2.2, metalness: .25 }));
// caveExitGlow.position.set(400, 3.4, 430); caveExitGlow.rotation.x = Math.PI/2; scene.add(caveExitGlow);
// const caveExitLight = new THREE.PointLight(0x43cce4, 2.1, 22); caveExitLight.position.set(400,4,430); scene.add(caveExitLight);

// // Portal marker at the cave mouth. Press E nearby to travel between the wilds and cavern.
// const portalRing = new THREE.Mesh(
//   new THREE.TorusGeometry(3.1, 0.22, 10, 36),
//   new THREE.MeshStandardMaterial({ color: 0x5ed5e8, emissive: 0x168ca5, emissiveIntensity: 1.8, metalness: 0.25, roughness: 0.3 })
// );
// portalRing.position.set(5, 3.1, -224.5);
// portalRing.rotation.y = Math.PI / 2;
// scene.add(portalRing);
// const portalLight = new THREE.PointLight(0x3ec9e8, 2.2, 18);
// portalLight.position.set(5, 3, -224);
// scene.add(portalLight);

// // ===================================
// // CAVE TREASURE CHEST
// // ===================================

// const caveChest = new THREE.Group();

// const chestWood = mat(0x754326);
// const chestGold = mat(0xd5a63c);

// // CHEST BODY
// const chestBody = new THREE.Mesh(
//   new THREE.BoxGeometry(2, 1.2, 1.4),
//   chestWood
// );

// chestBody.position.y = 0.8;
// chestBody.castShadow = true;

// caveChest.add(chestBody);

// // CHEST LID
// const chestLid = new THREE.Mesh(
//   new THREE.BoxGeometry(2.05, 0.4, 1.45),
//   chestGold
// );

// chestLid.position.set(0, 1.6, 0);
// chestLid.castShadow = true;

// caveChest.add(chestLid);

// // CHEST LOCK
// const lock = new THREE.Mesh(
//   new THREE.BoxGeometry(0.3, 0.4, 0.15),
//   chestGold
// );

// lock.position.set(0, 1.15, 0.76);
// caveChest.add(lock);

// caveChest.position.set(410, 0, 400);

// scene.add(caveChest);

// for (let i = 0; i < 34; i++) {
//   const angle = random() * Math.PI * 2;
//   const distance = 28 + random() * 650;

//   makeEnemy(
//     Math.cos(angle) * distance,
//     Math.sin(angle) * distance,
//     i
//   );
// }
// // The campaign's final guardian lives at the Ashen Crown, not as a missing quest placeholder.
// makeEnemy(560, -500, 99, true);

// // COLLECTIBLE HERBS
// function makeHerb(x, z) {
//   const group = new THREE.Group();

//   addPart(
//     group,
//     new THREE.CylinderGeometry(0.035, 0.05, 0.65, 5),
//     mat(0x79a85a),
//     [0, 0.32, 0]
//   );

//   for (let i = 0; i < 3; i++) {
//     const leaf = addPart(
//       group,
//       new THREE.SphereGeometry(0.18, 6, 5),
//       mat(0x9dc86a, {
//         emissive: 0x31551b,
//         emissiveIntensity: 0.35
//       }),
//       [(i - 1) * 0.17, 0.42, i % 2 ? 0.08 : -0.08]
//     );

//     leaf.scale.set(1, 0.35, 0.55);
//   }

//   const glow = new THREE.PointLight(0x9be67a, 0.45, 3);
//   glow.position.y = 0.5;

//   group.add(glow);
//   group.position.set(x, heightAt(x,z), z);

//   scene.add(group);
//   herbs.push(group);
// }

// for (let i = 0; i < 85; i++) {
//   const angle = random() * Math.PI * 2;
//   const distance = 12 + random() * 650;

//   makeHerb(
//     Math.cos(angle) * distance,
//     Math.sin(angle) * distance
//   );
// }

// // LANDMARKS
// function makeLandmark(x, z) {
//   const group = new THREE.Group();

//   addPart(
//     group,
//     new THREE.CylinderGeometry(3.5, 4.2, 1.1, 7),
//     mat(0x817b69),
//     [0, 0.55, 0]
//   );

//   addPart(
//     group,
//     new THREE.CylinderGeometry(0.75, 1, 6, 5),
//     mat(0x9a927b),
//     [0, 4, 0]
//   );

//   addPart(
//     group,
//     new THREE.DodecahedronGeometry(1.5),
//     mat(0x8e8b7c),
//     [0, 7.2, 0]
//   );

//   group.position.set(x, heightAt(x,z), z);
//   scene.add(group);

//   landmarks.push({
//     mesh: group,
//     discovered: false
//   });
// }

// makeLandmark(42, -34);
// makeLandmark(-310, 245);
// makeLandmark(510, 390);

// let caveMode = false;
// let caveChestOpened = false;

// const caveExitPosition = new THREE.Vector3(400, 0, 430);

// // PLAYER DATA
// const player = {
//   hp: 100,
//   maxHp: 100,
//   xp: 0,
//   xpNext: 100,
//   gold: 100,
//   level: 1,
//   herbs: 0,
//   potions: 3
// };

// // WEAPONS
// const weapons = [
//   {
//     id: 'sword',
//     name: 'Iron Sword',
//     damage: 35,
//     range: 5,
//     price: 0,
//     icon: '⚔'
//   },
//   {
//     id: 'bow',
//     name: 'Hunter Bow',
//     damage: 25,
//     range: 35,
//     price: 180,
//     icon: '🏹'
//   },
//   {
//     id: 'pistol',
//     name: 'Ember Wand',
//     damage: 42,
//     range: 38,
//     price: 350,
//     icon: '✧'
//   },
//   {
//     id: 'rifle',
//     name: 'Moonsteel Greatsword',
//     damage: 78,
//     range: 6,
//     price: 650,
//     icon: '⚔',
//   }
// ];

// let weapon = 'sword';

// const owned = new Set(['sword']);

// const inventory = [
//   { name: "Traveler's Pack", icon: '🎒' },
//   { name: 'Small Potion', icon: '🧪' }
// ];

// // QUESTS
// const quests = [
//   {
//     id: 1,
//     title: 'A Quiet Clearing',
//     description: 'Defeat 3 wild creatures.',
//     kind: 'enemy',
//     target: 3,
//     progress: 0,
//     reward: 120,
//     status: 'Available'
//   },
//   {
//     id: 2,
//     title: "Herbalist's Request",
//     description: 'Collect 5 glowing herbs.',
//     kind: 'herb',
//     target: 5,
//     progress: 0,
//     reward: 160,
//     status: 'Available'
//   },
//   {
//     id: 3,
//     title: 'The Old Trail',
//     description: 'Discover 6 forgotten landmarks across the wilds.',
//     kind: 'discover',
//     target: 6,
//     progress: 0,
//     reward: 320,
//     status: 'Available'
//   },
//   { id: 4, title: 'The Ashen Crown', description: 'Travel to the Ashen Crown and defeat the Hollow King.', kind: 'boss', target: 1, progress: 0, reward: 1000, status: 'Available' }
// ];

// quests[0].status = 'Active';
// let activeQuest = 0;
// let discovered = 0;
// let toastTimer;
// let nearby = null;
// let lastAttack = 0;
// let worldClock = 0;

// const keys = {};

// const $ = selector => document.querySelector(selector);

// // NOTIFICATION
// function toast(message) {
//   const element = $('#toast');

//   element.textContent = message;
//   element.classList.add('visible');

//   clearTimeout(toastTimer);

//   toastTimer = setTimeout(() => {
//     element.classList.remove('visible');
//   }, 2600);
// }

// // UPDATE HUD
// function updateUI() {
//   $('#level').textContent = player.level;
//   $('#level-badge').textContent = `LV ${player.level}`;

//   $('#hp-text').textContent =
//     `${Math.ceil(player.hp)} / ${player.maxHp}`;

//   $('#hp-bar').style.width =
//     `${player.hp / player.maxHp * 100}%`;

//   $('#xp-text').textContent =
//     `${player.xp} / ${player.xpNext} XP`;

//   $('#xp-bar').style.width =
//     `${player.xp / player.xpNext * 100}%`;

//   $('#gold').textContent = player.gold;
//   $('#herb-count').textContent = player.herbs;
//   if (typeof saveGame === 'function') saveGame();

//   const quest = quests[activeQuest];

//   if (quest) {
//     $('#quest-title').textContent = quest.title;
//     $('#quest-description').textContent = quest.description;

//     $('#quest-progress-text').textContent =
//       `${quest.progress} / ${quest.target}`;

//     $('#quest-progress-bar').style.width =
//       `${quest.progress / quest.target * 100}%`;
//   }
// }

// // QUEST PROGRESS
// function progressQuest(kind) {
//   const quest = quests.find(
//     q => q.kind === kind && q.status === 'Active'
//   );

//   if (!quest) return;

//   quest.progress = Math.min(
//     quest.target,
//     quest.progress + 1
//   );

//   if (quest.progress >= quest.target) {
//     quest.status = 'Completed';

//     player.gold += quest.reward;
//     player.xp += 50;

//     toast(
//       `Quest completed: ${quest.title} · +${quest.reward} gold`
//     );

//     const next = quests.findIndex(
//       q => q.status === 'Available'
//     );

//     if (next >= 0) {
//       quests[next].status = 'Active';
//       activeQuest = next;
//     }
//   }

//   updateUI();
// }

// // EXPERIENCE AND LEVEL U
// function gainXP(amount) {
//   player.xp += amount;

//   while (player.xp >= player.xpNext) {
//     player.xp -= player.xpNext;
//     player.level++;

//     player.xpNext = Math.round(player.xpNext * 1.35);

//     player.maxHp += 15;
//     player.hp = player.maxHp;

//     toast(
//       `Level up! You are now level ${player.level}.`
//     );
//   }

//   updateUI();
// }

// // CONSUMABLES
// function usePotion() {
//   if (player.potions <= 0) { toast('No healing potions left.'); return; }
//   if (player.hp >= player.maxHp) { toast('Your vitality is already full.'); return; }
//   player.potions--;
//   player.hp = Math.min(player.maxHp, player.hp + 45);
//   inventory.push({ name: 'Used Healing Potion', icon: '🧪' });
//   toast('Healing potion used · restored 45 vitality.');
//   updateUI();
// }

// // WEAPON SELECTION
// function selectWeapon(id) {
//   if (!owned.has(id)) {
//     toast('Visit the armory to unlock this weapon.');
//     return;
//   }

//   weapon = id;

//   document.querySelectorAll('.weapon-slot').forEach(button => {
//     button.classList.toggle(
//       'selected',
//       button.dataset.weapon === id
//     );
//   });

//   toast(
//     `${weapons.find(w => w.id === id).name} equipped.`
//   );
// }

// // COMBAT
// function attack() {
//   const now = performance.now();

//   if (now - lastAttack < 550) return;

//   lastAttack = now;
//   hero.userData.attackUntil = now + 330;
//   limbs.rightArm.rotation.x = -2.0;
//   limbs.rightArm.rotation.z = -.55;

//   const currentWeapon = weapons.find(
//     w => w.id === weapon
//   );

//   let target = null;
//   let bestDistance = currentWeapon.range;

//   for (const enemy of enemies) {
//     if (!enemy.userData.alive) continue;
//     if (enemy.userData.boss && quests[3].status !== 'Active') continue;

//     const distance = hero.position.distanceTo(enemy.position);

//     const toEnemy = enemy.position.clone().sub(hero.position).setY(0).normalize();
//     const facing = new THREE.Vector3(Math.sin(hero.rotation.y), 0, Math.cos(hero.rotation.y));
//     if (distance < bestDistance && facing.dot(toEnemy) > (weapon === 'sword' ? -0.05 : 0.25)) {
//       const blocked = obstacles.some(o => {
//         const a = new THREE.Vector2(hero.position.x, hero.position.z);
//         const b = new THREE.Vector2(enemy.position.x, enemy.position.z);
//         const p = new THREE.Vector2(o.x, o.z);
//         const ab = b.clone().sub(a);
//         const t = THREE.MathUtils.clamp(p.clone().sub(a).dot(ab) / Math.max(ab.lengthSq(), 0.001), 0, 1);
//         const closest = a.clone().add(ab.multiplyScalar(t));
//         return closest.distanceTo(p) < o.r * 0.72;
//       });
//       if (!blocked) {
//         bestDistance = distance;
//         target = enemy;
//       }
//     }
//   }

//   if (!target) {
//     toast('No enemy in range.');
//     return;
//   }

//   if (currentWeapon.range > 8) {
//     const start = hero.position.clone().add(new THREE.Vector3(0,1.65,0));
//     const finish = target.position.clone().add(new THREE.Vector3(0,1.35,0));
//     const tracer = new THREE.Mesh(new THREE.SphereGeometry(weapon==='pistol'?.16:.11,8,7), new THREE.MeshBasicMaterial({color:weapon==='pistol'?0x83e5ff:0xf0d28b}));
//     tracer.position.copy(start); scene.add(tracer);
//     const travel = finish.clone().sub(start); const began=performance.now();
//     const fly=()=>{const t=Math.min(1,(performance.now()-began)/125);tracer.position.copy(start).addScaledVector(travel,t);if(t<1)requestAnimationFrame(fly);else scene.remove(tracer);}; requestAnimationFrame(fly);
//   } else {
//     const slash = new THREE.Mesh(new THREE.TorusGeometry(1.5,.045,5,24,Math.PI*.9),new THREE.MeshBasicMaterial({color:0xe7d5a6,transparent:true,opacity:.7}));
//     slash.position.copy(hero.position).add(new THREE.Vector3(0,1.25,0));slash.rotation.set(Math.PI/2,hero.rotation.y,0);scene.add(slash);setTimeout(()=>scene.remove(slash),150);
//   }
//   target.userData.hp -= currentWeapon.damage;
//   target.userData.hitAt = now;
//   const hitFlash = target.children[0];
//   if (hitFlash && hitFlash.material && hitFlash.material.emissive) { hitFlash.material.emissive.setHex(0x552211); setTimeout(() => hitFlash.material.emissive.setHex(0x000000), 130); }

//   target.scale.setScalar(0.92);

//   setTimeout(() => {
//     target.scale.setScalar(1);
//   }, 100);

//   if (target.userData.hp <= 0) {
//     target.userData.alive = false;

//     scene.remove(target);

//     player.gold += target.userData.name === 'The Hollow King' ? 500 : 18;

//     gainXP(target.userData.name === 'The Hollow King' ? 500 : 35);
//     if (target.userData.name === 'The Hollow King') { progressQuest('boss'); toast('THE HOLLOW KING HAS FALLEN. ELDORIA IS FREE!'); }
//     else progressQuest('enemy');

//     toast(
//       `${target.userData.name} defeated · +${target.userData.boss ? 500 : 18} gold`
//     );
//   } else {
//     toast(
//       `${target.userData.name}: ${target.userData.hp} health remaining`
//     );
//   }

//   updateUI();
// }

// // NEAREST INTERACTION
// function nearestInteractable() {
//   let item = null;
//   let distance = 4.2;

//   const portalPosition = caveMode ? caveExitPosition : new THREE.Vector3(5, 0, -225);
//   const portalDistance = hero.position.distanceTo(portalPosition);
//   if (portalDistance < 8) {
//     item = { type: 'cave', object: null };
//     distance = portalDistance;
//   }

//   if (caveMode && !caveChestOpened) {
//     const chestDistance = hero.position.distanceTo(caveChest.position);
//     if (chestDistance < distance && chestDistance < 5) {
//       item = { type: 'chest', object: caveChest };
//       distance = chestDistance;
//     }
//   }

//   for (const herb of herbs) {
//     if (!herb.visible) continue;

//     const d = hero.position.distanceTo(herb.position);

//     if (d < distance) {
//       distance = d;

//       item = {
//         type: 'herb',
//         object: herb
//       };
//     }
//   }

//   for (const npc of npcs) {
//     const d=hero.position.distanceTo(npc.mesh.position);
//     if(d<distance){distance=d;item={type:'npc',object:npc};}
//   }

//   for (const landmark of landmarks) {
//     if (landmark.discovered) continue;

//     const d = hero.position.distanceTo(
//       landmark.mesh.position
//     );

//     if (d < distance) {
//       distance = d;

//       item = {
//         type: 'landmark',
//         object: landmark
//       };
//     }
//   }

//   return item;
// }

// // INTERACTION
// function interact() {
//   const item = nearestInteractable();

//   if (!item) {
//     toast('Nothing nearby to interact with.');
//     return;
//   }

//   if (item.type === 'cave') {
//     if (!caveMode) {
//       caveMode = true;
//       hero.position.set(400, heightAt(400,430), 430);
//       hero.rotation.y = Math.PI;
//       toast('You entered the crystal cavern. Find the chest, then return to the portal.');
//     } else {
//       caveMode = false;
//       hero.position.set(5, heightAt(5,-220), -220);
//       toast('You returned to the Verdant Reach.');
//     }
//     updateUI();
//     return;
//   }

//   if (item.type === 'npc') {
//     if(item.object.role==='Merchant') openInventory();
//     else showModal('Elder Rowan', '<p class="empty-note">The old paths are waking again. Follow the trail, gather glow herbs, and mark the forgotten stones. The Ashen Crown is no place for an unprepared wanderer.</p><div class="record"><h3>Field advice</h3><p>Use Q to drink a healing potion. Your sword is strongest up close. Keep an eye on the creature silhouettes in the forest.</p></div>');
//     return;
//   }

//   if (item.type === 'chest') {
//     caveChestOpened = true;
//     caveChest.visible = false;
//     player.gold += 250;
//     gainXP(100);
//     inventory.push({ name: 'Ancient Crystal', icon: '💎' });
//     toast('Ancient chest opened · +250 gold · +100 XP');
//     updateUI();
//     return;
//   }

//   if (item.type === 'herb') {
//     item.object.visible = false;

//     player.herbs++;

//     inventory.push({
//       name: 'Glow Herb',
//       icon: '🌿'
//     });

//     progressQuest('herb');

//     toast('Glow herb collected.');
//   } else {
//     item.object.discovered = true;

//     discovered++;

//     progressQuest('discover');

//     toast(
//       `Forgotten landmark discovered (${discovered}/6).`
//     );
//   }

//   updateUI();
// }

// // MODAL SYSTEM
// function showModal(title, html) {
//   $('#modal-title').textContent = title;
//   $('#modal-content').innerHTML = html;

//   $('#modal-backdrop').classList.remove('hidden');
// }

// function closeModal() {
//   $('#modal-backdrop').classList.add('hidden');
// }

// // QUEST JOURNAL
// function openJournal() {
//   showModal(
//     'Quest Journal',
//     `
//       <div class="record-list">
//         ${quests.map(quest => `
//           <article class="record">
//             <h3>${quest.title}</h3>
//             <p>${quest.description}</p>

//             <div class="record-meta">
//               <span>
//                 ${quest.status.toUpperCase()}
//                 · ${quest.progress}/${quest.target}
//               </span>

//               <span>
//                 REWARD ${quest.reward} GOLD
//               </span>
//             </div>
//           </article>
//         `).join('')}
//       </div>
//     `
//   );
// }

// // INVENTORY AND ARMORY
// function openInventory() {
//   showModal(
//     'Adventurer Inventory',
//     `
//       <p class="empty-note">Your collected supplies and equipment. Healing potions: <strong>${player.potions}</strong> (press Q to use one).</p>

//       <div class="inventory-grid">
//         ${inventory.map(item => `
//           <div class="inventory-item">
//             <span>${item.icon}</span>
//             <small>${item.name}</small>
//           </div>
//         `).join('')}
//       </div>

//       <h3 class="subheading">WEAPON ARMORY</h3>

//       <div class="record-list">
//         ${weapons.map(w => `
//           <article class="record">
//             <div class="record-meta">
//               <strong>${w.icon} ${w.name}</strong>
//               <span>
//                 ${owned.has(w.id) ? 'OWNED' : w.price + ' GOLD'}
//               </span>
//             </div>

//             <p>
//               Damage ${w.damage} · Range ${w.range}
//             </p>

//             <button
//               data-buy="${w.id}"
//               ${owned.has(w.id) ? 'disabled' : ''}
//             >
//               ${owned.has(w.id) ? 'UNLOCKED' : 'PURCHASE'}
//             </button>
//           </article>
//         `).join('')}
//       </div>
//     `
//   );

//   $('#modal-content')
//     .querySelectorAll('[data-buy]')
//     .forEach(button => {
//       button.addEventListener('click', () => {
//         const selectedWeapon = weapons.find(
//           w => w.id === button.dataset.buy
//         );

//         if (player.gold < selectedWeapon.price) {
//           toast('Not enough gold.');
//           return;
//         }

//         player.gold -= selectedWeapon.price;

//         owned.add(selectedWeapon.id);

//         document
//           .querySelector(`[data-weapon="${selectedWeapon.id}"]`)
//           .classList.remove('locked');

//         updateUI();
//         openInventory();

//         toast(`${selectedWeapon.name} purchased.`);
//       });
//     });
// }

// // WORLD MAP
// function openMap() {
//   showModal(
//     'World Map',
//     `
//       <div class="map-card">
//         <span class="map-marker">📍</span>
//         <span class="map-north">N</span>
//         <span class="map-road"></span>
//       </div>

//       <div class="map-stats">
//         <span>POSITION <b>${Math.round(hero.position.x)}, ${Math.round(hero.position.z)}</b></span>
//         <span>DISCOVERED <b>${discovered}/6</b></span>
//       </div>
//       <p class="map-caption">
//         Explore the Verdant Reach, follow the eastern trail into the highlands,
//         and search for forgotten landmarks. The world extends far beyond the starting clearing. The Ashen Crown lies far to the north-east; prepare before challenging its guardian.
//       </p>
//     `
//   );
// }

// // BUTTON EVENTS
// $('#modal-close').addEventListener('click', closeModal);

// $('#modal-backdrop').addEventListener('click', event => {
//   if (event.target.id === 'modal-backdrop') {
//     closeModal();
//   }
// });

// $('#map-button').addEventListener('click', openMap);
// $('#journal-button').addEventListener('click', openJournal);
// $('#inventory-button').addEventListener('click', openInventory);
// $('#all-quests').addEventListener('click', openJournal);

// document.querySelectorAll('.weapon-slot').forEach(button => {
//   button.addEventListener('click', () => {
//     selectWeapon(button.dataset.weapon);
//   });
// });

// // KEYBOARD CONTROLS
// window.addEventListener('keydown', event => {
//   if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
//     return;
//   }

//   keys[event.code] = true;

//   if (
//     ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
//       .includes(event.code)
//   ) {
//     event.preventDefault();
//   }

//   if (event.repeat) return;

//   if (event.code === 'Space') attack();
//   if (event.code === 'KeyQ') usePotion();
//   if (event.code === 'KeyE') interact();
//   if (event.code === 'KeyM') openMap();
//   if (event.code === 'KeyJ') openJournal();
//   if (event.code === 'KeyI') openInventory();

//   if (/^Digit[1-4]$/.test(event.code)) {
//     selectWeapon(
//       weapons[Number(event.code.slice(-1)) - 1].id
//     );
//   }

//   if (event.code === 'Escape') {
//     closeModal();
//   }
// });

// window.addEventListener('keyup', event => { keys[event.code] = false; });
// window.addEventListener('blur', () => { Object.keys(keys).forEach(k => keys[k] = false); });

// // PLAYER MOVEMENT AND CAMERA
// const clock = new THREE.Clock();

// const cameraTarget = new THREE.Vector3();
// const desiredCamera = new THREE.Vector3();

// let walkTime = 0;
// let cameraYaw = 0;
// let cameraDistance = 11.5;
// let draggingCamera = false;
// let lastPointerX = 0;
// renderer.domElement.addEventListener('pointerdown', e => { draggingCamera = true; lastPointerX = e.clientX; renderer.domElement.setPointerCapture(e.pointerId); });
// renderer.domElement.addEventListener('pointermove', e => { if (!draggingCamera) return; cameraYaw -= (e.clientX-lastPointerX)*0.006; lastPointerX=e.clientX; });
// renderer.domElement.addEventListener('pointerup', () => draggingCamera=false);
// renderer.domElement.addEventListener('pointercancel', () => draggingCamera=false);
// renderer.domElement.addEventListener('wheel', e => { cameraDistance = THREE.MathUtils.clamp(cameraDistance + Math.sign(e.deltaY)*1.0, 7.5, 19); }, { passive: true });

// function updatePlayer(deltaTime) {
//   if (!$('#modal-backdrop').classList.contains('hidden')) return;
//   const previousPosition = hero.position.clone();
//   let forward = 0;
//   let side = 0;

//   if (keys.KeyW || keys.ArrowUp) forward -= 1;
//   if (keys.KeyS || keys.ArrowDown) forward += 1;
//   if (keys.KeyA || keys.ArrowLeft) side -= 1;
//   if (keys.KeyD || keys.ArrowRight) side += 1;

//   const moving = forward !== 0 || side !== 0;

//   if (moving) {
//     const direction = new THREE.Vector3(
//       side * Math.cos(cameraYaw) - forward * Math.sin(cameraYaw),
//       0,
//       side * Math.sin(cameraYaw) + forward * Math.cos(cameraYaw)
//     ).normalize();
//     const now=performance.now();
//     if ((keys.ShiftLeft || keys.ShiftRight) && now > (player.dodgeCooldown || 0)) {
//       player.dodgeCooldown=now+1050; player.dodgeUntil=now+220;
//       hero.position.addScaledVector(direction,5.2);
//       toast('DODGE');
//     }
//     hero.position.addScaledVector(direction,deltaTime*13);

//     hero.rotation.y = Math.atan2(
//       direction.x,
//       direction.z
//     );

//     walkTime += deltaTime * 10;
//   }

//   // Keep the player inside the authored world and stop movement through trees/rocks.
//   const collides = (x, z) => obstacles.some(o => {
//     const dx = x-o.x, dz=z-o.z;
//     return dx*dx+dz*dz < (o.r+.78)*(o.r+.78);
//   });
//   const nextX = THREE.MathUtils.clamp(hero.position.x, -850, 850);
//   const nextZ = THREE.MathUtils.clamp(hero.position.z, -850, 850);
//   if (!collides(nextX, previousPosition.z)) hero.position.x = nextX;
//   else hero.position.x = previousPosition.x;
//   if (!collides(hero.position.x, nextZ)) hero.position.z = nextZ;
//   else hero.position.z = previousPosition.z;

//   hero.position.y = heightAt(hero.position.x,hero.position.z) + (moving ? Math.abs(Math.sin(walkTime*2)) * 0.055 : 0);
//   const gait = moving ? Math.sin(walkTime) * .62 : 0;
//   limbs.leftLeg.rotation.x = gait; limbs.rightLeg.rotation.x = -gait;
//   limbs.leftArm.rotation.x = -gait * .72;
//   if (performance.now() > (hero.userData.attackUntil || 0)) { limbs.rightArm.rotation.x = gait * .72; limbs.rightArm.rotation.z = 0; }
// }

// // ENEMY AI

// function updateEnemies(deltaTime) {
//   for (const enemy of enemies) {
//     if (!enemy.userData.alive) continue;
//     if (enemy.userData.boss && quests[3].status !== 'Active') continue;

//     const distance = enemy.position.distanceTo(
//       hero.position
//     );

//     const gait = Math.sin(performance.now() * .008 + enemy.userData.phase);
//     enemy.userData.limbs.leftLeg.rotation.x = gait * .48;
//     enemy.userData.limbs.rightLeg.rotation.x = -gait * .48;
//     enemy.userData.limbs.leftArm.rotation.x = -gait * .3;
//     enemy.userData.limbs.rightArm.rotation.x = gait * .3;
//     if (distance < (enemy.userData.boss ? 42 : 24) && distance > (enemy.userData.boss ? 3.2 : 2.1)) {
//       const direction = new THREE.Vector3()
//         .subVectors(hero.position, enemy.position)
//         .setY(0)
//         .normalize();

//       enemy.position.addScaledVector(
//         direction,
//         deltaTime * (enemy.userData.boss ? 3.15 : 2.4)
//       );
//       enemy.position.y = heightAt(enemy.position.x,enemy.position.z);

//       enemy.rotation.y = Math.atan2(
//         direction.x,
//         direction.z
//       );
//     } else if (
//       distance <= (enemy.userData.boss ? 3.2 : 2.1) &&
//       performance.now() > enemy.userData.attackAt
//     ) {
//       enemy.userData.attackAt =
//         performance.now() + 1500;

//       if (performance.now() < (player.dodgeUntil || 0)) continue;
//       player.hp = Math.max(0, player.hp - (enemy.userData.boss ? 19 : 7));

//       updateUI();

//       toast('A creature struck you!');

//       if (player.hp <= 0) {
//         player.hp = player.maxHp;
//         player.gold = Math.max(0, player.gold - 25);
//         hero.position.set(0, heightAt(0,0), 0);
//         cameraYaw = 0;

//         toast(
//           'You were rescued and returned to the trail.'
//         );

//         updateUI();
//       }
//     }
//   }
// }

// // INTERACTION PROMPT
// function updateNearby() {
//   nearby = nearestInteractable();

//   $('#nearby-prompt').classList.toggle(
//     'hidden',
//     !nearby
//   );
// }

// // MAIN GAME LOOP
// function animate() {
//   requestAnimationFrame(animate);

//   const deltaTime = Math.min(
//     clock.getDelta(),
//     0.05
//   );

//   updatePlayer(deltaTime);
//   updateEnemies(deltaTime);
//   updateNearby();

//   cameraTarget
//     .copy(hero.position)
//     .add(new THREE.Vector3(0, 1.8, 0));

//   desiredCamera.copy(hero.position).add(new THREE.Vector3(Math.sin(cameraYaw)*cameraDistance, cameraDistance*.56, Math.cos(cameraYaw)*cameraDistance));

//   camera.position.lerp(
//     desiredCamera,
//     1 - Math.pow(0.001, deltaTime)
//   );

//   camera.lookAt(cameraTarget);

//   worldClock += deltaTime;

//   const phase =
//     (Math.sin(worldClock * 0.035) + 1) / 2;
//   sun.intensity = 2.35 + phase * .8;
//   sun.color.setHSL(.09 + phase*.035,.55,.66);

//   $('#world-time').textContent =
//     phase > 0.65 ? 'DAYLIGHT' : phase > 0.35 ? 'MORNING' : 'DUSK';

//   const px = hero.position.x, pz = hero.position.z;
//   let region = caveMode ? 'The Crystal Cavern'
//     : Math.hypot(px, pz) < 115 ? 'Havenstead Village' 
//     : px > 220 && pz > 20 ? 'The Sunfall Highlands'
//     : px > 400 && pz < -320 ? 'The Ashen Crown'
//     : px < -180 ? 'The Whispering Wilds'
//     : pz < -180 ? 'The Forgotten Trail'
//     : 'The Outer Wilds';
//   $('#location-name').textContent = region;
//   const boss = enemies.find(e => e.userData.boss && e.userData.alive);
//   const bossHud = $('#boss-hud');
//   if (boss && quests[3].status === 'Active' && hero.position.distanceTo(boss.position) < 76) {
//     bossHud.classList.remove('hidden');
//     $('#boss-hp-bar').style.width = `${Math.max(0,boss.userData.hp/boss.userData.maxHp*100)}%`;
//     $('#boss-hp-text').textContent = `${Math.max(0,Math.ceil(boss.userData.hp))} / ${boss.userData.maxHp}`;
//   } else bossHud.classList.add('hidden');

//   renderer.render(scene, camera);
// }

// // RESPONSIVE WINDOW
// window.addEventListener('resize', () => {
//   camera.aspect = innerWidth / innerHeight;

//   camera.updateProjectionMatrix();

//   renderer.setSize(innerWidth, innerHeight);
// });

// // Persistent adventurer progress (position, level, currency, herbs, quest progress, chest).
// function saveGame() {
//   try { localStorage.setItem('eldoria-save-v2', JSON.stringify({ player, position:hero.position.toArray(), weapon, owned:[...owned], inventory, quests:quests.map(q=>({id:q.id,progress:q.progress,status:q.status})), discovered, caveChestOpened })); } catch (_) {}
// }
// function loadGame() {
//   try {
//     const save = JSON.parse(localStorage.getItem('eldoria-save-v2') || 'null');
//     if (!save) return;
//     Object.assign(player, save.player || {});
//     if (Array.isArray(save.position) && save.position.length === 3) hero.position.fromArray(save.position.map(v=>THREE.MathUtils.clamp(Number(v)||0,-840,840))); 
//     (save.owned || ['sword']).forEach(id => owned.add(id));
//     if (Array.isArray(save.inventory)) { inventory.splice(0, inventory.length, ...save.inventory); }
//     if (Array.isArray(save.quests)) save.quests.forEach(sq => { const q=quests.find(q=>q.id===sq.id); if(q){q.progress=sq.progress;q.status=sq.status;} });
//     discovered = Math.min(6, save.discovered || 0);
//     caveChestOpened = !!save.caveChestOpened;
//     if (caveChestOpened) caveChest.visible = false;
//     document.querySelectorAll('.weapon-slot').forEach(b=>b.classList.toggle('locked', !owned.has(b.dataset.weapon)));
//     if (owned.has(save.weapon)) selectWeapon(save.weapon);
//   } catch (_) {}
// }
// setInterval(saveGame, 12000);
// window.addEventListener('beforeunload', saveGame);
// loadGame();

// // START GAME
// hero.position.y = heightAt(hero.position.x,hero.position.z);
// updateUI();

// toast(
//   'The wilds are calling. Follow the old trail and make your own story.'
// );

// animate();

import * as THREE from 'three';

const world = document.querySelector('#world');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9fb9c0);
scene.fog = new THREE.FogExp2(0xa9c2bd, 0.00082);

const camera = new THREE.PerspectiveCamera(
  62,
  innerWidth / innerHeight,
  0.1,
  1800
);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});

renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.32;

world.appendChild(renderer.domElement);

// LIGHTING — Dynamic sun that tracks the player so shadows never vanish
scene.add(new THREE.HemisphereLight(0xd9efff, 0x46543c, 2.2));
scene.add(new THREE.AmbientLight(0xd6e4d8, 0.4));

const sun = new THREE.DirectionalLight(0xffe2bd, 3.2);
sun.position.set(-55, 90, 45);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.camera.near = 10;
sun.shadow.camera.far = 420;
sun.shadow.camera.left = -180;
sun.shadow.camera.right = 180;
sun.shadow.camera.top = 180;
sun.shadow.camera.bottom = -180;
sun.shadow.bias = -0.00025;

scene.add(sun);
scene.add(sun.target);

// GROUND SURFACES — Procedural Albedo + Bump Maps for PBR depth
function makeSurfaceTexture(base, variation, repeatX, repeatY, isBump = false) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(256, 256);

  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * variation;
    img.data[i] = Math.max(0, Math.min(255, base[0] + n));
    img.data[i + 1] = Math.max(0, Math.min(255, base[1] + n));
    img.data[i + 2] = Math.max(0, Math.min(255, base[2] + n));
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  for (let i = 0; i < 2000; i++) {
    ctx.globalAlpha = 0.08 + Math.random() * 0.14;
    ctx.fillStyle = isBump
      ? (Math.random() > 0.5 ? '#ffffff' : '#111111')
      : (Math.random() > 0.5 ? '#d8d0a0' : '#243c2a');
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2.5, 1 + Math.random() * 2.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  if (!isBump) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

const grassTexture = makeSurfaceTexture([230, 235, 218], 18, 74, 74);
const grassBump = makeSurfaceTexture([128, 128, 128], 70, 74, 74, true);
const dirtTexture = makeSurfaceTexture([112, 82, 54], 34, 3, 80);
const dirtBump = makeSurfaceTexture([128, 128, 128], 90, 3, 80, true);

const groundMat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  map: grassTexture,
  bumpMap: grassBump,
  bumpScale: 0.16,
  roughness: 0.92,
  vertexColors: true
});

const ground = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// MATERIAL HELPER — Smooth shading by default; flatShading optional for rocks
const mat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
    flatShading: false,
    ...extra
  });

// PLAYER CHARACTER
const hero = new THREE.Group();
const armor = mat(0x344c57, { metalness: 0.35, roughness: 0.52 });
const armorLight = mat(0x6f8790, { metalness: 0.58, roughness: 0.28 });
const leather = mat(0x4b3025, { roughness: 0.78 });
const gold = mat(0xc6a15c, { metalness: 0.72, roughness: 0.26 });
const skin = mat(0xc99470, { roughness: 0.82 });
const dark = mat(0x20282b, { roughness: 0.75 });

function addPart(parent, geo, material, pos) {
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(...pos);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const torso = addPart(hero, new THREE.CapsuleGeometry(0.47, 0.72, 6, 12), armor, [0, 1.52, 0]);
torso.scale.set(1.05, 1.0, 0.72);
addPart(hero, new THREE.BoxGeometry(0.82, 0.16, 0.62), gold, [0, 1.15, 0.02]);
addPart(hero, new THREE.BoxGeometry(0.18, 0.18, 0.12), dark, [0, 1.15, 0.38]);

for (const side of [-1, 1]) {
  const pauldron = addPart(hero, new THREE.SphereGeometry(0.34, 14, 10), armorLight, [side * 0.52, 1.93, 0]);
  pauldron.scale.set(1.2, 0.78, 1.0);
  addPart(hero, new THREE.BoxGeometry(0.12, 0.56, 0.14), gold, [side * 0.51, 1.58, 0.34]);
}

addPart(hero, new THREE.CylinderGeometry(0.16, 0.19, 0.22, 10), skin, [0, 2.05, 0]);
const head = addPart(hero, new THREE.SphereGeometry(0.31, 16, 12), skin, [0, 2.34, 0.015]);
head.scale.set(0.92, 1.12, 0.88);

addPart(hero, new THREE.SphereGeometry(0.33, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), dark, [0, 2.49, -0.035]);
addPart(hero, new THREE.BoxGeometry(0.62, 0.12, 0.48), armor, [0, 2.59, 0.02]);
addPart(hero, new THREE.BoxGeometry(0.67, 0.09, 0.52), gold, [0, 2.55, 0.03]);
for (const side of [-1, 1]) addPart(hero, new THREE.SphereGeometry(0.035, 8, 6), dark, [side * 0.115, 2.35, 0.286]);

const capeGeo = new THREE.BufferGeometry();
const capeVerts = new Float32Array([-0.35, 1.95, -0.28, 0.35, 1.95, -0.28, -0.48, 0.42, -0.42, 0.48, 0.42, -0.42]);
capeGeo.setAttribute('position', new THREE.BufferAttribute(capeVerts, 3));
capeGeo.setIndex([0, 2, 1, 1, 2, 3]);
capeGeo.computeVertexNormals();
const cape = new THREE.Mesh(capeGeo, new THREE.MeshStandardMaterial({ color: 0x7a302b, side: THREE.DoubleSide, roughness: 0.92 }));
cape.castShadow = true;
hero.add(cape);

const limbs = {};
for (const side of [-1, 1]) {
  const arm = new THREE.Group();
  arm.position.set(side * 0.52, 1.91, 0);
  hero.add(arm);
  limbs[side < 0 ? 'leftArm' : 'rightArm'] = arm;
  addPart(arm, new THREE.CapsuleGeometry(0.145, 0.48, 4, 8), armor, [0, -0.32, 0]);
  addPart(arm, new THREE.SphereGeometry(0.17, 10, 8), armorLight, [0, -0.06, 0]);
  addPart(arm, new THREE.CapsuleGeometry(0.115, 0.34, 4, 8), leather, [0, -0.72, 0.02]);
  addPart(arm, new THREE.SphereGeometry(0.13, 9, 7), skin, [0, -0.98, 0.06]);

  const leg = new THREE.Group();
  leg.position.set(side * 0.22, 1.0, 0);
  hero.add(leg);
  limbs[side < 0 ? 'leftLeg' : 'rightLeg'] = leg;
  addPart(leg, new THREE.CapsuleGeometry(0.18, 0.48, 4, 8), leather, [0, -0.34, 0]);
  addPart(leg, new THREE.CapsuleGeometry(0.16, 0.42, 4, 8), armor, [0, -0.78, 0]);
  addPart(leg, new THREE.BoxGeometry(0.34, 0.18, 0.54), dark, [0, -1.02, 0.12]);
  addPart(leg, new THREE.BoxGeometry(0.36, 0.07, 0.56), gold, [0, -0.94, 0.12]);
}

const sword = new THREE.Group();
const bladeShape = new THREE.Shape();
bladeShape.moveTo(-0.09, 0);
bladeShape.lineTo(0.09, 0);
bladeShape.lineTo(0.065, 1.02);
bladeShape.lineTo(0, 1.28);
bladeShape.lineTo(-0.065, 1.02);
bladeShape.closePath();

const blade = new THREE.Mesh(
  new THREE.ExtrudeGeometry(bladeShape, { depth: 0.045, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.025, bevelThickness: 0.025 }),
  armorLight
);
blade.castShadow = true;
sword.add(blade);
addPart(sword, new THREE.BoxGeometry(0.48, 0.085, 0.13), gold, [0, 0.12, 0.02]);
addPart(sword, new THREE.CylinderGeometry(0.055, 0.07, 0.34, 8), leather, [0, -0.12, 0.02]);
addPart(sword, new THREE.SphereGeometry(0.09, 8, 8), gold, [0, -0.31, 0.02]);
sword.position.set(0.02, -0.88, 0.05);
sword.rotation.z = -0.12;
limbs.rightArm.add(sword);
scene.add(hero);
hero.rotation.y = Math.PI;

// SEEDED RNG
let seed = 90210;
function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

// ROADS & TRAILS
const pathMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  map: dirtTexture,
  bumpMap: dirtBump,
  bumpScale: 0.24,
  roughness: 0.95,
  side: THREE.DoubleSide
});

const pathEdgeMaterial = new THREE.MeshStandardMaterial({
  color: 0x493a2b,
  roughness: 1,
  side: THREE.DoubleSide
});

const pathPoints = [
  new THREE.Vector3(0, 0.025, 5),
  new THREE.Vector3(-2, 0.025, -12),
  new THREE.Vector3(4, 0.025, -28),
  new THREE.Vector3(13, 0.025, -45),
  new THREE.Vector3(16, 0.025, -62),
  new THREE.Vector3(7, 0.025, -80),
  new THREE.Vector3(-9, 0.025, -99),
  new THREE.Vector3(-15, 0.025, -120),
  new THREE.Vector3(-7, 0.025, -145),
  new THREE.Vector3(3, 0.025, -165),
  new THREE.Vector3(8, 0.025, -185),
  new THREE.Vector3(5, 0.025, -205),
  new THREE.Vector3(5, 0.025, -225)
];

const roadCurve = new THREE.CatmullRomCurve3(pathPoints);

function createRoad(curve, width, material, heightOffset = 0) {
  const segments = 220;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const point = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const side = new THREE.Vector3().crossVectors(tangent, new THREE.Vector3(0, 1, 0)).normalize();

    const left = point.clone().addScaledVector(side, width / 2);
    const right = point.clone().addScaledVector(side, -width / 2);
    left.y = heightOffset;
    right.y = heightOffset;

    positions.push(left.x, left.y, left.z, right.x, right.y, right.z);
    uvs.push(0, t * 18, 1, t * 18);

    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const road = new THREE.Mesh(geometry, material);
  road.receiveShadow = true;
  road.frustumCulled = true;
  scene.add(road);
  return road;
}

createRoad(roadCurve, 8.6, pathEdgeMaterial, 0.075);
createRoad(roadCurve, 6.8, pathMaterial, 0.095);

const eastTrail = new THREE.CatmullRomCurve3([  

new THREE.Vector3(5, 0.03, -28),
new THREE.Vector3(45, 0.03, -10),
new THREE.Vector3(105, 0.03, 12),
new THREE.Vector3(190, 0.03, 28),
new THREE.Vector3(285, 0.03, 65),
new THREE.Vector3(390, 0.03, 125),
new THREE.Vector3(505, 0.03, 205),
new THREE.Vector3(625, 0.03, 300)
]);
createRoad(eastTrail, 7.5, pathEdgeMaterial, 0.075);
createRoad(eastTrail, 5.8, pathMaterial, 0.095);
// TERRAIN HEIGHT & VERTEX COLORING
const terrainRoadSamples = [roadCurve, eastTrail].flatMap(curve => Array.from({ length: 61 }, (_, i) => curve.getPointAt(i / 60)));
function terrainRoadDistance(x, z) {
let best = 1e9;
for (const pt of terrainRoadSamples) {
const dx = x - pt.x, dz = z - pt.z;
const d = dx * dx + dz * dz;
if (d < best) best = d;
}
return Math.sqrt(best);
}
function heightAt(x, z) {
const ridge = Math.sin(x * 0.008 + Math.sin(z * 0.004) * 1.7) * 1.25
+ Math.cos(z * 0.010 - x * 0.003) * 1.0
+ Math.sin((x + z) * 0.021) * 0.32;
const hills = Math.max(0, Math.sin(x * 0.0032 + 1.1) * Math.cos(z * 0.0038 - 0.6)) * 2.0;
const d = terrainRoadDistance(x, z);
const flatten = THREE.MathUtils.smoothstep(d, 5, 23);
return Math.max(-0.25, (ridge + hills) * flatten);
}
{
const segments = 200, size = 1800;
const geo = new THREE.PlaneGeometry(size, size, segments, segments);
geo.rotateX(-Math.PI / 2);
const pos = geo.attributes.position;
const colors = [];
const low = new THREE.Color().setRGB(0.38, 0.53, 0.30);
const mid = new THREE.Color().setRGB(0.62, 0.74, 0.44);
const high = new THREE.Color().setRGB(0.76, 0.75, 0.56);
const stone = new THREE.Color().setRGB(0.55, 0.52, 0.43);
for (let i = 0; i < pos.count; i++) {
const x = pos.getX(i), z = pos.getZ(i);
const h = heightAt(x, z);
pos.setY(i, h - 0.04);
const n = (Math.sin(x * 0.017) * Math.cos(z * 0.014) + 1) * 0.5;
const c = low.clone().lerp(mid, THREE.MathUtils.clamp(0.34 + n * 0.5 + h * 0.025, 0, 1));
if (h > 1.7) c.lerp(high, Math.min(0.38, (h - 1.7) * 0.11));
if (n < 0.13 && h > 0.7) c.lerp(stone, 0.25);
colors.push(c.r, c.g, c.b);
}
geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
geo.computeVertexNormals();
ground.geometry.dispose();
ground.geometry = geo;
ground.rotation.x = 0;
ground.position.y = 0;
ground.receiveShadow = true;
}
// SKY DOME & CLOUDS (Synchronized with Day/Night phase)
const skyUniforms = {
  uDayFactor: { value: 1.0 }
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(1700, 32, 18),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: skyUniforms,
    vertexShader: `varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vP;
      uniform float uDayFactor;
      void main(){
        float h = normalize(vP).y;
        vec3 dayLow = vec3(0.74, 0.84, 0.80);
        vec3 dayHigh = vec3(0.19, 0.36, 0.44);
        vec3 duskLow = vec3(0.45, 0.34, 0.38);
        vec3 duskHigh = vec3(0.08, 0.13, 0.21);
        vec3 low = mix(duskLow, dayLow, uDayFactor);
        vec3 high = mix(duskHigh, dayHigh, uDayFactor);
        vec3 c = mix(low, high, smoothstep(-0.12, 0.72, h));
        gl_FragColor = vec4(c, 1.0);
      }
    `
  })
);
scene.add(sky);
const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(18, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe1ac }));
sunDisc.position.set(-470, 330, -900);
scene.add(sunDisc);
const cloudMat = new THREE.MeshStandardMaterial({ color: 0xe6eee6, roughness: 1, transparent: true, opacity: 0.34, depthWrite: false });
for (let i = 0; i < 22; i++) {
const cloud = new THREE.Group();
const count = 4 + Math.floor(random() * 4);
for (let j = 0; j < count; j++) {
const puff = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 7), cloudMat);
puff.position.set((j - (count - 1) / 2) * 13, random() * 4, random() * 7);
puff.scale.set(10 + random() * 9, 3 + random() * 3, 5 + random() * 5);
cloud.add(puff);
}
cloud.position.set((random() - 0.5) * 1450, 125 + random() * 95, (random() - 0.5) * 1450);
scene.add(cloud);
}

// AMBIENT FIREFLIES / ATMOSPHERIC SPORES
const sporeCount = 450;
const sporeGeo = new THREE.BufferGeometry();
const sporePos = new Float32Array(sporeCount * 3);
for (let i = 0; i < sporeCount; i++) {
sporePos[i * 3] = (random() - 0.5) * 240;
sporePos[i * 3 + 1] = 0.6 + random() * 14;
sporePos[i * 3 + 2] = (random() - 0.5) * 240;
}
sporeGeo.setAttribute('position', new THREE.BufferAttribute(sporePos, 3));
const sporeMat = new THREE.PointsMaterial({
color: 0xffe599,
size: 0.35,
transparent: true,
opacity: 0.65,
blending: THREE.AdditiveBlending,
depthWrite: false
});
const spores = new THREE.Points(sporeGeo, sporeMat);
scene.add(spores);
function isNearRoad(x, z, clearance = 5.5) {
  const r2 = clearance * clearance;
  for (const pt of terrainRoadSamples) {
    const dx = x - pt.x;
    const dz = z - pt.z;
    if (dx * dx + dz * dz < r2) return true;
  }
  return false;
}
// NATURAL GRASS CLUSTERS
const grassGeometry = new THREE.ConeGeometry(0.045, 0.28, 3);
const grassColors = [0x66894c, 0x789b56, 0x91a86c, 0x587b43];
const grassMeshes = grassColors.map(color => {
const mesh = new THREE.InstancedMesh(grassGeometry, mat(color), 6500);
mesh.castShadow = false;
mesh.receiveShadow = true;
scene.add(mesh);
return mesh;
});
const grassCounts =[0, 0, 0, 0];
const dummy = new THREE.Object3D();
for (let i = 0; i < 14000; i++) {
const x = (random() - 0.5) * 1450;
const z = (random() - 0.5) * 1450;
if (Math.hypot(x, z) < 10 || isNearRoad(x, z, 4.5)) continue;
const colorIndex = Math.floor(random() * 4);
const mesh = grassMeshes[colorIndex];
const index = grassCounts[colorIndex]++;
if (index >= 6500) continue;
dummy.position.set(x, heightAt(x, z) + 0.12, z);
dummy.rotation.set(0, random() * Math.PI * 2, (random() - 0.5) * 0.3);
const scale = 0.65 + random() * 0.8;
dummy.scale.set(scale, scale, scale);
dummy.updateMatrix();
mesh.setMatrixAt(index, dummy.matrix);
}
grassMeshes.forEach((mesh, index) => {
mesh.count = grassCounts[index];
mesh.instanceMatrix.needsUpdate = true;
});
const obstacles = [];
const enemies = [];
const herbs = [];
const landmarks = [];
const npcs = [];
// TREES
function combineParts(parts) {
const positions = [], colors = [];
for (const part of parts) {
const g = part.geometry.toNonIndexed();
g.applyMatrix4(new THREE.Matrix4().compose(
new THREE.Vector3(...part.position),
new THREE.Quaternion().setFromEuler(new THREE.Euler(...(part.rotation || [0, 0, 0]))),
new THREE.Vector3(...(part.scale || [1, 1, 1]))
));
const a = g.attributes.position;
for (let i = 0; i < a.count; i++) {
positions.push(a.getX(i), a.getY(i), a.getZ(i));
colors.push(part.color[0], part.color[1], part.color[2]);
}
g.dispose();
}
const out = new THREE.BufferGeometry();
out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
out.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
out.computeVertexNormals();
return out;
}
const barkParts = [
{ geometry: new THREE.CylinderGeometry(0.38, 0.52, 5.6, 9), position: [0, 2.8, 0], color: [0.43, 0.29, 0.19] },
...Array.from({ length: 4 }, (_, i) => {
const a = i * Math.PI / 2 + 0.3;
return { geometry: new THREE.CylinderGeometry(0.08, 0.17, 2.45, 7), position: [Math.cos(a) * 0.78, 3.55, Math.sin(a) * 0.78], rotation: [Math.sin(a) * 0.72, 0, Math.cos(a) * -0.72], color: [0.52, 0.36, 0.23] };
}),
...Array.from({ length: 4 }, (_, i) => {
const a = i * Math.PI / 2;
return { geometry: new THREE.ConeGeometry(0.34, 1.25, 6), position: [Math.cos(a) * 0.38, 0.48, Math.sin(a) * 0.38], rotation: [Math.sin(a) * 0.48, 0, Math.cos(a) * -0.48], color: [0.48, 0.32, 0.21] };
})
];
const leafPalette = [[0.19, 0.36, 0.23], [0.24, 0.42, 0.25], [0.31, 0.47, 0.27], [0.38, 0.51, 0.30], [0.21, 0.36, 0.29]];
const leafParts = Array.from({ length: 9 }, (_, i) => {
const a = i * Math.PI * 2 / 8;
return {
geometry: new THREE.IcosahedronGeometry(1.5 + (i % 3) * 0.13, 1),
position: [Math.cos(a) * (i === 8 ? 0 : 1.18), i === 8 ? 6.25 : 4.75 + (i % 3) * 0.46, Math.sin(a) * (i === 8 ? 0 : 1.12)],
scale: [1.15, 1.0 + (i % 2) * 0.2, 1.08],
rotation: [0, a, 0],
color: leafPalette[i % leafPalette.length]
};
});
const treeTrunkGeometry = combineParts(barkParts);
const treeLeafGeometry = combineParts(leafParts);
const treeTrunks = new THREE.InstancedMesh(treeTrunkGeometry, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.9 }), 420);
const treeLeaves = new THREE.InstancedMesh(treeLeafGeometry, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.82 }), 420);
treeTrunks.castShadow = true;
treeTrunks.receiveShadow = true;
treeLeaves.castShadow = true;
treeLeaves.receiveShadow = true;
const treeDummy = new THREE.Object3D();
let treeCount = 0;
function makeTree(x, z, s = 1) {
if (treeCount >= 420) return;
const y = heightAt(x, z);
treeDummy.position.set(x, y, z);
treeDummy.rotation.set(0, random() * Math.PI * 2, 0);
treeDummy.scale.setScalar(s);
treeDummy.updateMatrix();
treeTrunks.setMatrixAt(treeCount, treeDummy.matrix);
treeLeaves.setMatrixAt(treeCount, treeDummy.matrix);
const shade = 0.88 + random() * 0.22;
treeLeaves.setColorAt(treeCount, new THREE.Color(shade, shade, shade));
treeCount++;
obstacles.push({ x, z, r: 1.55 * s });
}
// ROCKS (Keep flatShading: true for sharp rock facets)
function makeRock(x, z, s = 1) {
const rock = addPart(
scene,
new THREE.DodecahedronGeometry(1.4 * s, 0),
mat(random() > 0.5 ? 0x777b75 : 0x8c887d, { flatShading: true, roughness: 0.95 }),
[x, heightAt(x, z) + 0.65 * s, z]
);
rock.scale.y = 0.7;
rock.rotation.set(random(), random() * 3, random());
obstacles.push({ x, z, r: 1.2 * s });
}
for (let i = 0; i < 420; i++) {
const x = (random() - 0.5) * 1450;
const z = (random() - 0.5) * 1450;
if (Math.hypot(x, z) < 13 || isNearRoad(x, z, 6)) continue;
makeTree(x, z, 0.8 + random() * 0.9);
}
treeTrunks.count = treeCount;
treeLeaves.count = treeCount;
treeTrunks.instanceMatrix.needsUpdate = true;
treeLeaves.instanceMatrix.needsUpdate = true;
if (treeLeaves.instanceColor) treeLeaves.instanceColor.needsUpdate = true;
scene.add(treeTrunks, treeLeaves);
for (let i = 0; i < 160; i++) {
const x = (random() - 0.5) * 1450;
const z = (random() - 0.5) * 1450;
if (Math.hypot(x, z) < 12 || isNearRoad(x, z, 4.5)) continue;
makeRock(x, z, 0.55 + random() * 0.8);
}
const bushMaterials = [mat(0x355f3b), mat(0x426f43), mat(0x587d49)];
const flowerMaterials = [mat(0xe7d28a), mat(0xd9a6a0), mat(0xe8e3c7)];
function makeBush(x, z, scale = 1) {
const bush = new THREE.Group();
for (let i = 0; i < 3; i++) {
const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), bushMaterials[i]);
puff.position.set((i - 1) * 0.48, 0.55 + (i % 2) * 0.12, (i % 2) * 0.22);
puff.scale.set(1.1, 0.8, 0.9);
puff.castShadow = true;
bush.add(puff);
}
bush.position.set(x, heightAt(x, z), z);
bush.scale.setScalar(scale);
scene.add(bush);
}
for (let i = 0; i < 150; i++) {
const x = (random() - 0.5) * 1400;
const z = (random() - 0.5) * 1400;
if (Math.hypot(x, z) < 13 || isNearRoad(x, z, 7)) continue;
makeBush(x, z, 0.55 + random() * 0.65);
}
// DISTANT OPEN-WORLD BIOMES
const distantTrunk = new THREE.CylinderGeometry(0.18, 0.3, 3.4, 7);
const distantCrown = new THREE.ConeGeometry(2.0, 5.2, 7);
const trunkInstances = new THREE.InstancedMesh(distantTrunk, mat(0x64452f), 1800);
const crownInstances = new THREE.InstancedMesh(distantCrown, mat(0x315b3d), 1800);
trunkInstances.castShadow = false;
crownInstances.castShadow = false;
const farDummy = new THREE.Object3D();
let farCount = 0;
for (let i = 0; i < 1800; i++) {
const angle = random() * Math.PI * 2;
const radius = 285 + random() * 500;
const x = Math.cos(angle) * radius + (random() - 0.5) * 90;
const z = Math.sin(angle) * radius + (random() - 0.5) * 90;
if (Math.abs(x) > 850 || Math.abs(z) > 850 || isNearRoad(x, z, 7)) continue;
const scale = 0.65 + random() * 1.05;
farDummy.position.set(x, heightAt(x, z) + 1.7 * scale, z);
farDummy.rotation.y = random() * Math.PI * 2;
farDummy.scale.setScalar(scale);
farDummy.updateMatrix();
trunkInstances.setMatrixAt(farCount, farDummy.matrix);
farDummy.position.y = heightAt(x, z) + 5.2 * scale;
farDummy.scale.setScalar(scale);
farDummy.updateMatrix();
crownInstances.setMatrixAt(farCount, farDummy.matrix);
obstacles.push({ x, z, r: 1.15 * scale });
farCount++;
}
trunkInstances.count = farCount;
crownInstances.count = farCount;
scene.add(trunkInstances, crownInstances);
// MOUNTAINS & OUTPOSTS
const mountainMat = mat(0x65736d, { roughness: 1, flatShading: true });
for (let i = 0; i < 26; i++) {
const a = (i / 26) * Math.PI * 2;
const r = 760 + random() * 65;
const h = 85 + random() * 95;
const mountain = new THREE.Mesh(new THREE.ConeGeometry(55 + random() * 35, h, 7), mountainMat);
mountain.position.set(Math.cos(a) * r, h / 2 - 9, Math.sin(a) * r);
mountain.rotation.y = random() * Math.PI;
mountain.castShadow = false;
scene.add(mountain);
}
function buildOutpost(x, z, name) {
const site = new THREE.Group();
const stone = mat(0x77766a, { flatShading: true });
const timber = mat(0x4b3528);
const roof = mat(0x684638);
const base = new THREE.Mesh(new THREE.CylinderGeometry(8, 9, 1.1, 8), stone);
base.position.y = 0.55;
site.add(base);
const tower = new THREE.Mesh(new THREE.BoxGeometry(5, 10, 5), timber);
tower.position.set(0, 5.5, 0);
tower.castShadow = true;
site.add(tower);
const cap = new THREE.Mesh(new THREE.ConeGeometry(4.5, 4, 4), roof);
cap.position.set(0, 12, 0);
cap.rotation.y = Math.PI / 4;
site.add(cap);
const beacon = new THREE.PointLight(0xffbd72, 1.6, 36);
beacon.position.set(0, 7, 0);
site.add(beacon);
site.position.set(x, heightAt(x, z), z);
scene.add(site);
landmarks.push({ mesh: site, discovered: false, name, isOutpost: true });
}
buildOutpost(310, -210, 'Ashenwatch Outpost');
buildOutpost(-360, 240, 'The Broken Watch');
buildOutpost(180, 510, 'Northwind Beacon');
// FLOWERS & ROCK FORMATIONS
function makeFlowerPatch(x, z) {
  const patch = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.25, 4), mat(0x527a3f));
    const dx = (random() - 0.5) * 0.8;
    const dz = (random() - 0.5) * 0.8;
    stem.position.set(dx, 0.125, dz);
    patch.add(stem);

    const flower = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 4), flowerMaterials[i % flowerMaterials.length]);
    flower.position.set(dx, 0.26, dz);
    patch.add(flower);
  }
  patch.position.set(x, heightAt(x, z), z);
  scene.add(patch);
}

for (let i = 0; i < 120; i++) {
  const x = (random() - 0.5) * 1400;
  const z = (random() - 0.5) * 1400;
  if (Math.hypot(x, z) < 10 || isNearRoad(x, z, 6)) continue;
  makeFlowerPatch(x, z);
}

function makeRockFormation(x, z) {
  const group = new THREE.Group();
  const stoneMat = mat(0x73746d, { flatShading: true, roughness: 0.96 });
  for (let i = 0; i < 4; i++) {
    const size = 1.6 + random() * 1.4;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), stoneMat);
    rock.position.set((i - 1.5) * 1.4, size * 0.55, (i % 2) * 1.2);
    rock.scale.set(1, 0.65 + random() * 0.4, 0.9);
    rock.rotation.set(random(), random() * Math.PI, random());
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }
  group.position.set(x, heightAt(x, z), z);
  scene.add(group);
  obstacles.push({ x, z, r: 3.1 });
}

[
  [-32, -25],
  [28, -50],
  [-42, -95],
  [35, -135],
  [-28, -175],
  [44, -200]
].forEach(([x, z]) => makeRockFormation(x, z));

// VILLAGE & BUILDINGS
function buildHouse(x, z, rot = 0) {
  const house = new THREE.Group();
  const walls = addPart(house, new THREE.BoxGeometry(8, 5, 7), mat(0x9a8c76), [0, 2.5, 0]);
  walls.name = 'walls';
  const roof = addPart(house, new THREE.ConeGeometry(6.3, 3.6, 4), mat(0x6d3b2d), [0, 6.6, 0]);
  roof.rotation.y = Math.PI / 4;
  addPart(house, new THREE.BoxGeometry(1.5, 2.7, 0.3), leather, [0, 1.35, 3.55]);

  const winMat = mat(0xffc97d, { emissive: 0xffa842, emissiveIntensity: 0.4 });
  addPart(house, new THREE.BoxGeometry(1.1, 1.1, 0.25), winMat, [-2.2, 2.6, 3.55]);
  addPart(house, new THREE.BoxGeometry(1.1, 1.1, 0.25), winMat, [2.2, 2.6, 3.55]);
  addPart(house, new THREE.BoxGeometry(0.9, 2.8, 0.9), mat(0x555654, { flatShading: true }), [2.3, 6.2, -1.6]);

  house.position.set(x, heightAt(x, z), z);
  house.rotation.y = rot;
  scene.add(house);
  obstacles.push({ x, z, r: 5.5 });
}

[
  [-16, -24, 0.28],
  [20, -34, -0.35],
  [-21, -78, 0.16],
  [23, -104, -0.45],
  [-18, -148, 0.22],
  [18, -172, -0.18]
].forEach(([x, z, r]) => buildHouse(x, z, r));

function buildWell(x, z) {
  const well = new THREE.Group();
  const stone = mat(0x706e67, { flatShading: true });
  const wood = mat(0x4b3324);

  const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 1.1, 12), stone);
  ring.position.y = 0.55;
  ring.castShadow = true;
  well.add(ring);

  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(1.25, 1.25, 0.2, 12),
    mat(0x285660, { roughness: 0.22, metalness: 0.35 })
  );
  water.position.y = 0.72;
  well.add(water);

  [-1.25, 1.25].forEach(px => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.2, 0.22), wood);
    post.position.set(px, 1.9, 0);
    well.add(post);
  });

  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.4, 4), mat(0x6d3b2d));
  roof.position.y = 3.5;
  roof.rotation.y = Math.PI / 4;
  well.add(roof);

  well.position.set(x, heightAt(x, z), z);
  scene.add(well);
  obstacles.push({ x, z, r: 2.3 });
}

buildWell(6, -63);

function buildLantern(x, z) {
  const lantern = new THREE.Group();
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 3.4, 6), mat(0x473022));
  post.position.y = 1.7;
  post.castShadow = true;
  lantern.add(post);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.1, 0.1), mat(0x473022));
  arm.position.set(0.35, 3.2, 0);
  lantern.add(arm);

  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 8, 6),
    mat(0xffcf77, { emissive: 0xffa73d, emissiveIntensity: 1.0 })
  );
  flame.position.set(0.7, 3.0, 0);
  lantern.add(flame);

  const light = new THREE.PointLight(0xffb45c, 1.35, 22);
  light.position.set(0.7, 3.0, 0);
  lantern.add(light);

  lantern.position.set(x, heightAt(x, z), z);
  scene.add(lantern);
  obstacles.push({ x, z, r: 0.7 });
}

[
  [-6, -20],
  [9, -46],
  [-8, -73],
  [11, -110],
  [-11, -142],
  [9, -176]
].forEach(([x, z]) => buildLantern(x, z));

// NPCS & QUEST GIVER
function createVillager(x, z, role, color) {
  const npc = new THREE.Group();
  addPart(npc, new THREE.CapsuleGeometry(0.42, 0.85, 4, 8), mat(color), [0, 1.35, 0]);
  addPart(npc, new THREE.SphereGeometry(0.32, 12, 10), skin, [0, 2.28, 0]);
  addPart(npc, new THREE.CylinderGeometry(0.45, 0.45, 0.12, 10), leather, [0, 2.52, 0]);

  const marker = addPart(
    npc,
    new THREE.OctahedronGeometry(0.24),
    mat(0xf5cf76, { emissive: 0xd39434, emissiveIntensity: 0.7 }),
    [0, 3.1, 0]
  );

  npc.position.set(x, heightAt(x, z), z);
  scene.add(npc);
  npcs.push({ mesh: npc, marker, role, spoken: false });
}

createVillager(7.5, -24, 'Elder Rowan', 0x566b78);
createVillager(-10, -86, 'Herbalist Mira', 0x4f7854);
createVillager(10, -158, 'Scout Garrick', 0x7b563c);

// CAVE ENTRANCE (Fixed ground elevation alignment)
const caveGroup = new THREE.Group();
const caveBaseY = heightAt(5, -225);
caveGroup.position.set(5, caveBaseY, -225);

for (let i = 0; i < 18; i++) {
  const a = (i / 17) * Math.PI;
  const rock = addPart(
    caveGroup,
    new THREE.DodecahedronGeometry(3.4 + (i % 3), 0),
    mat(0x525754, { flatShading: true, roughness: 0.96 }),
    [Math.cos(a) * 8.2, Math.sin(a) * 6.8, -1.5]
  );
  rock.rotation.set(i, i * 0.7, i * 0.3);
}

const cavePortal = addPart(
  caveGroup,
  new THREE.CircleGeometry(5.6, 20),
  new THREE.MeshBasicMaterial({ color: 0x050709 }),
  [0, 4.4, -0.6]
);
const portalGlow = new THREE.PointLight(0x88b4ff, 1.4, 34);
portalGlow.position.set(0, 4.4, 1.5);
caveGroup.add(portalGlow);
scene.add(caveGroup);

// CAVE INTERIOR & CHEST
const caveInteriorGroup = new THREE.Group();
caveInteriorGroup.position.set(400, 0, 400);

const caveFloor = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 80),
  mat(0x252a2e)
);
caveFloor.rotation.x = -Math.PI / 2;
caveFloor.receiveShadow = true;
caveInteriorGroup.add(caveFloor);

const caveWallMat = mat(0x343a40);
const wallsConfig = [
  [0, 6, -40, 80, 12, 3],
  [0, 6, 40, 80, 12, 3],
  [-40, 6, 0, 3, 12, 80],
  [40, 6, 0, 3, 12, 80]
];
wallsConfig.forEach(([x, y, z, sx, sy, sz]) => {
  const wall = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), caveWallMat);
  wall.position.set(x, y, z);
  wall.castShadow = true;
  wall.receiveShadow = true;
  caveInteriorGroup.add(wall);
});

const caveCrystalMat = new THREE.MeshStandardMaterial({
  color: 0x42c9ed,
  emissive: 0x087ba5,
  emissiveIntensity: 2,
  roughness: 0.3
});
for (let i = 0; i < 14; i++) {
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.7 + Math.random() * 0.8), caveCrystalMat);
  crystal.position.set(
    (Math.random() - 0.5) * 60,
    1 + Math.random() * 6,
    (Math.random() - 0.5) * 60
  );
  caveInteriorGroup.add(crystal);
  const glow = new THREE.PointLight(0x28bde8, 1.2, 9);
  glow.position.copy(crystal.position);
  caveInteriorGroup.add(glow);
}

const caveAmbientLight = new THREE.PointLight(0x7ca9c9, 3, 75);
caveAmbientLight.position.set(0, 10, 0);
caveInteriorGroup.add(caveAmbientLight);
scene.add(caveInteriorGroup);

const caveChest = new THREE.Group();
const chestWood = mat(0x754326);
const chestGold = mat(0xd5a63c);
const chestBody = new THREE.Mesh(new THREE.BoxGeometry(2, 1.2, 1.4), chestWood);
chestBody.position.y = 0.8;
chestBody.castShadow = true;
caveChest.add(chestBody);
const chestLid = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.4, 1.45), chestGold);
chestLid.position.set(0, 1.6, 0);
chestLid.castShadow = true;
caveChest.add(chestLid);
caveChest.position.set(410, 0, 400);
scene.add(caveChest);
let caveChestOpened = false;
const caveExitMarker = new THREE.Vector3(400, 0, 430);

// HERBS & LANDMARKS
function createHerb(x, z) {
  const herb = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const leaf = addPart(
      herb,
      new THREE.ConeGeometry(0.18, 0.75, 5),
      mat(0x8ad67a, { emissive: 0x4b9940, emissiveIntensity: 0.45 }),
      [(i - 1) * 0.16, 0.35, (i % 2) * 0.15]
    );
    leaf.rotation.z = (i - 1) * 0.38;
  }
  herb.position.set(x, heightAt(x, z), z);
  scene.add(herb);
  herbs.push({ mesh: herb, collected: false });
}

[
  [-11, -48],
  [18, -82],
  [-24, -124],
  [21, -138],
  [-14, -182]
].forEach(([x, z]) => createHerb(x, z));

function createLandmark(x, z, name) {
  const stone = new THREE.Group();
  addPart(stone, new THREE.CylinderGeometry(0.65, 0.9, 3.8, 6), mat(0x6e766f, { flatShading: true }), [0, 1.9, 0]);
  addPart(
    stone,
    new THREE.OctahedronGeometry(0.55),
    mat(0x8cd0ff, { emissive: 0x4b92c7, emissiveIntensity: 0.75 }),
    [0, 4.35, 0]
  );
  stone.position.set(x, heightAt(x, z), z);
  scene.add(stone);
  landmarks.push({ mesh: stone, discovered: false, name, isOutpost: false });
}

createLandmark(-29, -58, 'Whispering Monolith');
createLandmark(29, -120, 'Sunfall Shrine');
createLandmark(-27, -195, 'Hollow Watchstone');

// ENEMIES WITH FLOATING HEALTH BARS
function createEnemy(x, z, isBoss = false) {
  const enemy = new THREE.Group();
  const s = isBoss ? 1.85 : 1.0;

  addPart(enemy, new THREE.CapsuleGeometry(0.5 * s, 0.9 * s, 4, 8), mat(isBoss ? 0x3b2330 : 0x4d5a3b), [0, 1.3 * s, 0]);
  addPart(enemy, new THREE.SphereGeometry(0.38 * s, 10, 8), mat(isBoss ? 0x5c3648 : 0x627347), [0, 2.25 * s, 0]);
  addPart(
    enemy,
    new THREE.ConeGeometry(0.11 * s, 0.45 * s, 5),
    mat(0xe0c898),
    [-0.22 * s, 2.55 * s, 0.05 * s]
  );
  addPart(
    enemy,
    new THREE.ConeGeometry(0.11 * s, 0.45 * s, 5),
    mat(0xe0c898),
    [0.22 * s, 2.55 * s, 0.05 * s]
  );

  for (const side of [-1, 1]) {
    addPart(
      enemy,
      new THREE.SphereGeometry(0.055 * s, 6, 6),
      mat(0xff774c, { emissive: 0xff5a2a, emissiveIntensity: 1 }),
      [side * 0.14 * s, 2.28 * s, 0.34 * s]
    );
  }

  // Diegetic floating health bar above enemy
  const hpBg = new THREE.Mesh(
    new THREE.PlaneGeometry(1.3 * s, 0.15 * s),
    new THREE.MeshBasicMaterial({ color: 0x1a1515, side: THREE.DoubleSide })
  );
  hpBg.position.set(0, 3.05 * s, 0);
  enemy.add(hpBg);

  const hpFill = new THREE.Mesh(
    new THREE.PlaneGeometry(1.24 * s, 0.10 * s),
    new THREE.MeshBasicMaterial({ color: isBoss ? 0xe05270 : 0xd94848, side: THREE.DoubleSide })
  );
  hpFill.position.set(0, 3.05 * s, 0.01);
  enemy.add(hpFill);

  enemy.position.set(x, heightAt(x, z), z);
  scene.add(enemy);
  const maxHp = isBoss ? 140 : 50;
  enemies.push({
    mesh: enemy,
    hpFill,
    hpBg,
    baseScale: 1,
    home: new THREE.Vector3(x, heightAt(x, z), z),
    hp: maxHp,
    maxHp,
    isBoss,
    cooldown: 0,
    flash: 0
  });
}

createEnemy(-12, -55);
createEnemy(15, -90);
createEnemy(-14, -135);
createEnemy(12, -165);
createEnemy(5, -212, true);

// GAME STATE & UI
const state = {
  hp: 100,
  maxHp: 100,
  stamina: 100,
  xp: 0,
  xpNext: 100,
  level: 1,
  gold: 100,
  potions: 3,
  herbs: 0,
  quests: 0,
  attackTimer: 0,
  attackCooldown: 0,
  invulnerable: 0,
  dayTime: 0.25,
  inCave: false,
  gameOver: false,
  menuOpen: false,
  yaw: 0,
  pitch: 0.28,
  keys: {}
};

let cameraDistance = 9.5;
const dodge = { time: 0, cooldown: 0, dir: new THREE.Vector3() };
const UP = new THREE.Vector3(0, 1, 0);

const ui = {
  hpBar: document.getElementById('hp-bar'),
  hpText: document.getElementById('hp-text'),
  staminaBar: document.getElementById('stamina-bar'),
  staminaText: document.getElementById('stamina-text'),
  xpBar: document.getElementById('xp-bar'),
  xpText: document.getElementById('xp-text'),
  herbCount: document.getElementById('herb-count'),
  gold: document.getElementById('gold'),
  level: document.getElementById('level'),
  levelBadge: document.getElementById('level-badge'),
  questTitle: document.getElementById('quest-title'),
  questDescription: document.getElementById('quest-description'),
  questProgress: document.getElementById('quest-progress-text'),
  questProgressBar: document.getElementById('quest-progress-bar'),
  prompt: document.getElementById('nearby-prompt'),
  toast: document.getElementById('toast'),
  bossHud: document.getElementById('boss-hud'),
  bossHpBar: document.getElementById('boss-hp-bar'),
  bossHpText: document.getElementById('boss-hp-text'),
  locationName: document.getElementById('location-name'),
  worldTime: document.getElementById('world-time'),
  modal: document.getElementById('modal-backdrop'),
  modalTitle: document.getElementById('modal-title'),
  modalContent: document.getElementById('modal-content')
};

function showBanner(text) {
  ui.toast.textContent = text;
  ui.toast.classList.add('visible');
  clearTimeout(showBanner.timer);
  showBanner.timer = setTimeout(() => ui.toast.classList.remove('visible'), 2600);
}

function questStatus() {
  const defeated = enemies.filter(e => e.hp <= 0 && !e.isBoss).length;
  const bossDead = enemies.some(e => e.isBoss && e.hp <= 0);
  if (bossDead) {
    return {
      title: 'The Wilds Rest',
      description: 'The Hollow Guardian has fallen. Eldoria is safe.',
      progress: 'Complete',
      pct: 100
    };
  }
  if (defeated >= 4 && state.herbs >= 3) {
    return {
      title: 'The Hollow Cave',
      description: 'Enter the cave at the north end of the road and defeat the Hollow Guardian.',
      progress: 'Guardian awaits',
      pct: 100
    };
  }
  const done = defeated + Math.min(state.herbs, 3);
  return {
    title: 'A Quiet Clearing',
    description: 'Defeat the raiders along the old trail and gather 3 Moonleaf herbs.',
    progress: `${done} / 7`,
    pct: (done / 7) * 100
  };
}

function updateQuestText() {
  const quest = questStatus();
  ui.questTitle.textContent = quest.title;
  ui.questDescription.textContent = quest.description;
  ui.questProgress.textContent = quest.progress;
  ui.questProgressBar.style.width = `${quest.pct}%`;
}

function grantXP(amount) {
  state.xp += amount;
  let leveled = false;
  while (state.xp >= state.xpNext) {
    state.xp -= state.xpNext;
    state.level += 1;
    state.xpNext = Math.round(state.xpNext * 1.35);
    state.maxHp += 12;
    state.hp = state.maxHp;
    leveled = true;
  }
  if (leveled) showBanner(`Level up. You are now level ${state.level}.`);
  updateQuestText();
  return leveled;
}

function timeName(t) {
  if (t < 0.18 || t > 0.92) return 'DAWN';
  if (t < 0.42) return 'MORNING';
  if (t < 0.62) return 'AFTERNOON';
  if (t < 0.75) return 'DUSK';
  return 'NIGHT';
}

function placeName() {
  if (state.inCave) return 'Hollow Cave';
  if (hero.position.distanceTo(caveGroup.position) < 24) return 'Mouth of the Hollow Cave';
  for (const mark of landmarks) {
    if (mark.isOutpost && hero.position.distanceTo(mark.mesh.position) < 28) return mark.name;
  }
  if (hero.position.z > -40 && Math.abs(hero.position.x) < 40) return 'Havenstead Outskirts';
  if (hero.position.z > -190 && Math.abs(hero.position.x) < 55) return 'The Old Trail';
  return 'The Verdant Reach';
}

function updateHUD() {
  ui.hpBar.style.width = `${(state.hp / state.maxHp) * 100}%`;
  ui.hpText.textContent = `${Math.ceil(state.hp)} / ${state.maxHp}`;
  ui.staminaBar.style.width = `${state.stamina}%`;
  ui.staminaText.textContent = `${Math.round(state.stamina)} / 100`;
  ui.xpBar.style.width = `${(state.xp / state.xpNext) * 100}%`;
  ui.xpText.textContent = `${state.xp} / ${state.xpNext} XP`;
  ui.gold.textContent = String(state.gold);
  ui.herbCount.textContent = String(state.herbs);
  ui.level.textContent = String(state.level);
  ui.levelBadge.textContent = `LV ${state.level}`;
  ui.worldTime.textContent = timeName(state.dayTime);
  ui.locationName.textContent = placeName();
  const boss = enemies.find(e => e.isBoss && e.hp > 0);
  const nearBoss = boss && hero.position.distanceTo(boss.mesh.position) < 36;
  ui.bossHud.classList.toggle('hidden', !nearBoss);
  if (nearBoss) {
    ui.bossHpBar.style.width = `${(boss.hp / boss.maxHp) * 100}%`;
    ui.bossHpText.textContent = `${Math.ceil(boss.hp)} / ${boss.maxHp}`;
  }
}

function openModal(title, html) {
  ui.modalTitle.textContent = title;
  ui.modalContent.innerHTML = html;
  ui.modal.classList.remove('hidden');
  state.menuOpen = true;
  if (document.pointerLockElement) document.exitPointerLock();
}

function closeModal() {
  ui.modal.classList.add('hidden');
  ui.modalContent.innerHTML = '';
  state.menuOpen = false;
}

function mapStyle(x, z) {
  const left = THREE.MathUtils.clamp(((x + 750) / 1500) * 100, 3, 97);
  const top = THREE.MathUtils.clamp(((z + 750) / 1500) * 100, 3, 97);
  return `left:${left}%;top:${top}%`;
}

function openMap() {
  const pois = [
    `<span class="map-marker" style="${mapStyle(hero.position.x, hero.position.z)}">✦</span>`,
    `<span class="map-poi" style="${mapStyle(caveGroup.position.x, caveGroup.position.z)}">Cave</span>`,
    ...landmarks.map(mark => `<span class="map-poi${mark.discovered ? ' done' : ''}" style="${mapStyle(mark.mesh.position.x, mark.mesh.position.z)}">${mark.name}</span>`),
    ...npcs.map(npc => `<span class="map-poi" style="${mapStyle(npc.mesh.position.x, npc.mesh.position.z)}">${npc.role}</span>`)
  ];
  openModal('World Map', `
    <div class="map-card">${pois.join('')}<span class="map-north">N</span></div>
    <p class="map-caption">North leads to the Hollow Cave at the end of the old trail. Speak to villagers, gather Moonleaf, and clear the raiders.</p>
    <div class="map-stats"><span>POSITION<b>${Math.round(hero.position.x)}, ${Math.round(hero.position.z)}</b></span><span>GOLD<b>${state.gold}</b></span><span>HERBS<b>${state.herbs}</b></span></div>
  `);
}

function openJournal() {
  const quest = questStatus();
  openModal('Journal', `
    <div class="record-list">
      <article class="record">
        <h3>${quest.title}</h3>
        <p>${quest.description}</p>
        <div class="record-meta"><span>${quest.progress}</span><span>Active</span></div>
      </article>
      <article class="record">
        <h3>Field notes</h3>
        <p>Elder Rowan waits near the first houses. Mira brews healing tonics from Moonleaf. The Hollow Guardian stands at the cave mouth.</p>
      </article>
    </div>
  `);
}

function openInventory() {
  openModal('Inventory', `
    <div class="inventory-grid">
      <div class="inventory-item"><span>⚔</span><small>SWORD</small></div>
      <div class="inventory-item"><span>🧪</span><small>POTIONS ${state.potions}</small></div>
      <div class="inventory-item"><span>✧</span><small>HERBS ${state.herbs}</small></div>
      <div class="inventory-item"><span>◈</span><small>GOLD ${state.gold}</small></div>
    </div>
    <p class="empty-note">Press Q to drink a potion. The bow, wand, and greatsword are still locked.</p>
  `);
}

function usePotion() {
  if (state.gameOver || state.menuOpen) return;
  if (state.potions <= 0) {
    showBanner('No healing potions left.');
    return;
  }
  if (state.hp >= state.maxHp) {
    showBanner('Your vitality is already full.');
    return;
  }
  state.potions -= 1;
  state.hp = Math.min(state.maxHp, state.hp + 45);
  showBanner('Healing potion restored 45 vitality.');
}

function selectWeapon(id) {
  if (id !== 'sword') {
    const names = { bow: 'Bow', pistol: 'Wand', rifle: 'Greatsword' };
    showBanner(`${names[id] || 'That weapon'} is still locked.`);
    return;
  }
  document.querySelectorAll('.weapon-slot').forEach(button => {
    button.classList.toggle('selected', button.dataset.weapon === 'sword');
  });
}

function cameraPlanar() {
  const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
  const right = new THREE.Vector3().crossVectors(forward, UP);
  return { forward, right };
}

function tryDodge() {
  if (state.gameOver || state.menuOpen || dodge.time > 0 || dodge.cooldown > 0 || state.stamina < 20) return;
  const { forward, right } = cameraPlanar();
  const move = new THREE.Vector3();
  if (state.keys.w || state.keys.arrowup) move.add(forward);
  if (state.keys.s || state.keys.arrowdown) move.sub(forward);
  if (state.keys.a || state.keys.arrowleft) move.sub(right);
  if (state.keys.d || state.keys.arrowright) move.add(right);
  if (move.lengthSq() < 0.0001) move.copy(forward);
  dodge.dir.copy(move.normalize());
  dodge.time = 0.24;
  dodge.cooldown = 0.9;
  state.stamina = Math.max(0, state.stamina - 20);
  state.invulnerable = Math.max(state.invulnerable, 0.3);
}

updateQuestText();

addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  state.keys[key] = true;
  if (event.code === 'Escape') {
    closeModal();
    return;
  }
  if (state.menuOpen) return;
  if (key === 'm') openMap();
  if (key === 'j') openJournal();
  if (key === 'i') openInventory();
  if (key === 'e') interact();
  if (key === 'q') usePotion();
  if (key === 'f' || event.code === 'Space') {
    event.preventDefault();
    triggerAttack();
  }
  if (event.code === 'Digit1') selectWeapon('sword');
  if (event.code === 'Digit2') selectWeapon('bow');
  if (event.code === 'Digit3') selectWeapon('pistol');
  if (event.code === 'Digit4') selectWeapon('rifle');
  if ((event.code === 'ShiftLeft' || event.code === 'ShiftRight') && !event.repeat) tryDodge();
  if (key === 'r' && state.gameOver) location.reload();
});
addEventListener('keyup', event => {
  state.keys[event.key.toLowerCase()] = false;
});
addEventListener('blur', () => {
  Object.keys(state.keys).forEach(key => { state.keys[key] = false; });
});

let dragging = false;
let lastPointerX = 0;
let lastPointerY = 0;
renderer.domElement.addEventListener('pointerdown', event => {
  if (state.menuOpen || state.gameOver) return;
  if (event.button === 0) triggerAttack();
  dragging = true;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
});
renderer.domElement.addEventListener('pointermove', event => {
  if (!dragging) return;
  const dx = event.clientX - lastPointerX;
  const dy = event.clientY - lastPointerY;
  lastPointerX = event.clientX;
  lastPointerY = event.clientY;
  state.yaw -= dx * 0.005;
  state.pitch = THREE.MathUtils.clamp(state.pitch - dy * 0.003, 0.08, 0.85);
});
renderer.domElement.addEventListener('pointerup', () => { dragging = false; });
renderer.domElement.addEventListener('pointercancel', () => { dragging = false; });
renderer.domElement.addEventListener('contextmenu', event => event.preventDefault());
renderer.domElement.addEventListener('wheel', event => {
  event.preventDefault();
  cameraDistance = THREE.MathUtils.clamp(cameraDistance + Math.sign(event.deltaY) * 0.9, 6.5, 18);
}, { passive: false });

document.getElementById('map-button').addEventListener('click', openMap);
document.getElementById('journal-button').addEventListener('click', openJournal);
document.getElementById('inventory-button').addEventListener('click', openInventory);
document.getElementById('all-quests').addEventListener('click', openJournal);
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-backdrop').addEventListener('click', event => {
  if (event.target.id === 'modal-backdrop') closeModal();
});
document.querySelectorAll('.weapon-slot').forEach(button => {
  button.addEventListener('click', () => selectWeapon(button.dataset.weapon));
});
let screenShakeTime = 0;
let screenShakeIntensity = 0;
function triggerScreenShake(intensity = 0.35, duration = 0.25) {
  screenShakeIntensity = intensity;
  screenShakeTime = duration;
}

function spawnDamageNumber(text, worldPos, isCrit = false) {
  const el = document.createElement('div');
  el.className = 'floating-dmg' + (isCrit ? ' crit' : '');
  el.textContent = text;
  document.body.appendChild(el);
  const tempV = worldPos.clone().add(new THREE.Vector3(0, 2.5, 0));
  tempV.project(camera);
  const x = (tempV.x * 0.5 + 0.5) * innerWidth;
  const y = (-(tempV.y * 0.5) + 0.5) * innerHeight;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  setTimeout(() => el.remove(), 750);
}

function triggerAttack() {
if (state.gameOver || state.menuOpen || state.attackCooldown > 0 || state.stamina < 12) return;
state.attackTimer = 0.28;
state.attackCooldown = 0.45;
state.stamina = Math.max(0, state.stamina - 12);
triggerScreenShake(0.2, 0.18);
const forward = new THREE.Vector3(Math.sin(hero.rotation.y), 0, Math.cos(hero.rotation.y));
for (const enemy of enemies) {
if (enemy.hp <= 0) continue;
const toEnemy = enemy.mesh.position.clone().sub(hero.position);
const dist = toEnemy.length();
if (dist < (enemy.isBoss ? 4.8 : 3.6) && forward.dot(toEnemy.normalize()) > 0.15) {
const isCrit = Math.random() < 0.25;
const dmg = isCrit ? 48 : 28;
enemy.hp -= dmg;
enemy.flash = 0.16;
spawnDamageNumber(`-${dmg}${isCrit ? ' CRIT!' : ''}`, enemy.mesh.position, isCrit);
triggerScreenShake(isCrit ? 0.35 : 0.2, 0.22);
enemy.mesh.position.addScaledVector(forward, 0.85);
if (enemy.hp <= 0) {
enemy.mesh.visible = false;
state.gold += enemy.isBoss ? 220 : 30;
const leveled = grantXP(enemy.isBoss ? 300 : 75);
if (!leveled) showBanner(enemy.isBoss ? 'The Hollow Guardian has fallen. Victory!' : 'Raider defeated. +30 gold');
}
}
}
}
function interact() {
if (state.gameOver) return;
for (const npc of npcs) {
if (hero.position.distanceTo(npc.mesh.position) < 4.5) {
let line;
if (npc.role === 'Elder Rowan') {
line = 'The road to the northern Hollow Cave has become unsafe. Defeat the raiders, collect 3 Moonleaf herbs, and face the Hollow Guardian.';
} else if (npc.role === 'Herbalist Mira') {
if (state.herbs > 0) {
state.hp = Math.min(state.maxHp, state.hp + 35);
line = 'I brewed a tonic from your herbs. Your health has been restored.';
} else {
line = 'Glowing Moonleaf herbs grow just off the main trail. Bring them back whenever you need healing.';
}
} else {
line = 'The Hollow Cave lies straight ahead. Watch the Guardian’s heavy swings and strike between attacks.';
}
if (!npc.spoken) {
npc.spoken = true;
grantXP(30);
}
openModal(npc.role, `<p class="empty-note">${line}</p>`);
return;
}
}
for (const herb of herbs) {
if (!herb.collected && hero.position.distanceTo(herb.mesh.position) < 3.5) {
herb.collected = true;
herb.mesh.visible = false;
state.herbs++;
const leveled = grantXP(25);
if (!leveled) showBanner('Collected Moonleaf Herb');
return;
}
}
// Fixed: Outposts have a wider radius (12m) than smaller Monoliths (4.5m)
for (const mark of landmarks) {
const interactDist = mark.isOutpost ? 12.0 : 4.5;
if (!mark.discovered && hero.position.distanceTo(mark.mesh.position) < interactDist) {
mark.discovered = true;
const leveled = grantXP(45);
if (!leveled) showBanner(`Discovered: ${mark.name}`);
return;
}
}
if (state.inCave && !caveChestOpened && hero.position.distanceTo(caveChest.position) < 4.5) {
  caveChestOpened = true;
  caveChest.visible = false;
  state.gold += 150;
  grantXP(200);
  showBanner('Opened Cave Chest! +150 Gold, +200 XP');
  return;
}
if (state.inCave && hero.position.distanceTo(caveExitMarker) < 6) {
  state.inCave = false;
  hero.position.set(5, caveBaseY, -215);
  showBanner('Returned to Eldoria Valley.');
  return;
}
if (!state.inCave && hero.position.distanceTo(caveGroup.position) < 11) {
  state.inCave = true;
  hero.position.set(400, 0, 430);
  showBanner('Entered the Crystal Cavern. Find the chest and return via the portal.');
  return;
}
}
// COLLISIONS & LOOP
function collides(x, z) {
if (Math.abs(x) > 740 || Math.abs(z) > 740) return true;
for (const o of obstacles) {
const dx = x - o.x;
const dz = z - o.z;
if (dx * dx + dz * dz < (o.r + 0.65) * (o.r + 0.65)) return true;
}
return false;
}
const clock = new THREE.Clock();
function animate() {
requestAnimationFrame(animate);
const dt = Math.min(clock.getDelta(), 0.05);
const elapsed = clock.elapsedTime;
// Day/Night & Cave Lighting Synchronization
state.dayTime = (state.dayTime + dt * 0.008) % 1;
const daylight = state.inCave ? 0.16 : 0.45 + Math.sin(state.dayTime * Math.PI * 2) * 0.5;
const clampedDay = THREE.MathUtils.clamp(daylight, 0.05, 1.0);
skyUniforms.uDayFactor.value = clampedDay;
sun.intensity = Math.max(0.22, daylight * 2.5);
sun.position.set(
hero.position.x - 55,
hero.position.y + 70 + daylight * 45,
hero.position.z + 45
);
sun.target.position.copy(hero.position);
sun.target.updateMatrixWorld();
if (state.inCave) {
scene.background.setHex(0x13171d);
scene.fog.color.setHex(0x13171d);
scene.fog.density = 0.022;
} else {
scene.background.setHSL(0.54, 0.25, 0.28 + daylight * 0.45);
scene.fog.color.copy(scene.background);
scene.fog.density = 0.00082 + (1 - clampedDay) * 0.00045;
}
// Animate ambient fireflies / spores around player
const sporePositions = sporeGeo.attributes.position.array;
for (let i = 0; i < sporeCount; i++) {
sporePositions[i * 3 + 1] += Math.sin(elapsed * 1.5 + i) * 0.006;
if (Math.abs(sporePositions[i * 3] - hero.position.x) > 120) {
sporePositions[i * 3] = hero.position.x + (Math.random() - 0.5) * 200;
}
if (Math.abs(sporePositions[i * 3 + 2] - hero.position.z) > 120) {
sporePositions[i * 3 + 2] = hero.position.z + (Math.random() - 0.5) * 200;
}
}
sporeGeo.attributes.position.needsUpdate = true;
sporeMat.opacity = state.inCave ? 0.9 : 0.35 + (1 - clampedDay) * 0.55;
// Player Movement — same yaw that places the camera
const { forward, right } = cameraPlanar();
dodge.cooldown = Math.max(0, dodge.cooldown - dt);
let moving = false;
if (dodge.time > 0) {
  dodge.time = Math.max(0, dodge.time - dt);
  const nextX = hero.position.x + dodge.dir.x * 26 * dt;
  const nextZ = hero.position.z + dodge.dir.z * 26 * dt;
  if (!collides(nextX, hero.position.z)) hero.position.x = nextX;
  if (!collides(hero.position.x, nextZ)) hero.position.z = nextZ;
  moving = true;
} else if (!state.gameOver && !state.menuOpen) {
  const move = new THREE.Vector3();
  if (state.keys.w || state.keys.arrowup) move.add(forward);
  if (state.keys.s || state.keys.arrowdown) move.sub(forward);
  if (state.keys.a || state.keys.arrowleft) move.sub(right);
  if (state.keys.d || state.keys.arrowright) move.add(right);
  moving = move.lengthSq() > 0;
  if (moving) {
    move.normalize();
    const sprinting = (state.keys.shift || state.keys.shiftleft || state.keys.shiftright) && state.stamina > 5;
    const speed = sprinting ? 13.5 : 8.5;
    if (sprinting) {
      state.stamina = Math.max(0, state.stamina - 35 * dt);
    } else {
      state.stamina = Math.min(100, state.stamina + 18 * dt);
    }
    const nextX = hero.position.x + move.x * speed * dt;
    const nextZ = hero.position.z + move.z * speed * dt;
    if (!collides(nextX, hero.position.z)) hero.position.x = nextX;
    if (!collides(hero.position.x, nextZ)) hero.position.z = nextZ;
    const targetAngle = Math.atan2(move.x, move.z);
    let diff = targetAngle - hero.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    hero.rotation.y += diff * Math.min(1, dt * 12);
  } else {
    state.stamina = Math.min(100, state.stamina + 18 * dt);
  }
}
hero.position.y = heightAt(hero.position.x, hero.position.z);
// Hero Limb & Cape Animation
const walkCycle = moving ? Math.sin(elapsed * 8) * 0.65 : 0;
limbs.leftLeg.rotation.x = walkCycle;
limbs.rightLeg.rotation.x = -walkCycle;
limbs.leftArm.rotation.x = -walkCycle * 0.75;
cape.rotation.x = (moving ? 0.25 : 0.05) + Math.sin(elapsed * 4) * 0.05;
if (state.attackTimer > 0) {
state.attackTimer -= dt;
limbs.rightArm.rotation.x = -1.7 + Math.sin((1 - state.attackTimer / 0.28) * Math.PI) * 2.2;
} else {
limbs.rightArm.rotation.x = walkCycle * 0.75;
}
state.attackCooldown = Math.max(0, state.attackCooldown - dt);
state.invulnerable = Math.max(0, state.invulnerable - dt);
// Enemies AI & Health Bar Updates
for (const enemy of enemies) {
if (enemy.hp <= 0) continue;
// Billboard health bar toward camera & scale by remaining HP
enemy.hpBg.lookAt(camera.position);
enemy.hpFill.lookAt(camera.position);
const hpRatio = Math.max(0, enemy.hp / enemy.maxHp);
enemy.hpFill.scale.x = Math.max(0.001, hpRatio);
if (enemy.flash > 0) {
enemy.flash -= dt;
enemy.mesh.scale.setScalar(1.08);
} else {
// Fixed: Always reset to baseScale (1.0) instead of multiplying boss scale twice
enemy.mesh.scale.setScalar(enemy.baseScale);
}
const toHero = hero.position.clone().sub(enemy.mesh.position);
const dist = toHero.length();
if (dist < (enemy.isBoss ? 22 : 16)) {
enemy.mesh.rotation.y = Math.atan2(toHero.x, toHero.z);
if (dist > (enemy.isBoss ? 3.2 : 2.3)) {
toHero.normalize();
const ex = enemy.mesh.position.x + toHero.x * (enemy.isBoss ? 5.2 : 4.5) * dt;
const ez = enemy.mesh.position.z + toHero.z * (enemy.isBoss ? 5.2 : 4.5) * dt;
if (!collides(ex, ez)) enemy.mesh.position.set(ex, heightAt(ex, ez), ez);
} else if (enemy.cooldown <= 0 && state.invulnerable <= 0 && !state.gameOver) {
enemy.cooldown = enemy.isBoss ? 1.15 : 1.35;
state.invulnerable = 0.55;
state.hp = Math.max(0, state.hp - (enemy.isBoss ? 20 : 11));
if (state.hp <= 0) {
state.gameOver = true;
showBanner('You Fell in Battle — Press R to Restart');
}
}
}
enemy.cooldown = Math.max(0, enemy.cooldown - dt);
}
for (const npc of npcs) {
npc.marker.rotation.y += dt * 1.8;
npc.marker.position.y = 3.1 + Math.sin(elapsed * 3) * 0.12;
}
// Nearby Prompt Check
let promptText = '';
for (const npc of npcs) {
if (hero.position.distanceTo(npc.mesh.position) < 4.5) {
promptText = `Press E to speak with ${npc.role}`;
}
}
if (!promptText) {
for (const herb of herbs) {
if (!herb.collected && hero.position.distanceTo(herb.mesh.position) < 3.5) {
promptText = `Press E to gather Moonleaf Herb`;
}
}
}
if (!promptText) {
for (const mark of landmarks) {
const interactDist = mark.isOutpost ? 12.0 : 4.5;
if (!mark.discovered && hero.position.distanceTo(mark.mesh.position) < interactDist) {
promptText = `Press E to inspect ${mark.name}`;
}
}
}
if (!promptText && state.inCave && !caveChestOpened && hero.position.distanceTo(caveChest.position) < 4.5) {
  promptText = 'Press E to open Cave Chest';
}
if (!promptText && state.inCave && hero.position.distanceTo(caveExitMarker) < 6) {
  promptText = 'Press E to exit Crystal Cavern';
}
if (!promptText && !state.inCave && hero.position.distanceTo(caveGroup.position) < 11) {
  promptText = 'Press E to enter the Hollow Cave';
}
ui.prompt.textContent = promptText;
ui.prompt.classList.toggle('hidden', !promptText);
// Camera sits behind the same forward vector used for movement.
const { forward: camForward } = cameraPlanar();
const camTarget = hero.position.clone().add(new THREE.Vector3(0, 2.2, 0));
const camOffset = camForward.clone().multiplyScalar(-cameraDistance * Math.cos(state.pitch));
camOffset.y = Math.sin(state.pitch) * cameraDistance + 1.5;
const desiredCamPos = camTarget.clone().add(camOffset);
const camFloor = heightAt(desiredCamPos.x, desiredCamPos.z) + 1.2;
if (desiredCamPos.y < camFloor) desiredCamPos.y = camFloor;
camera.position.lerp(desiredCamPos, Math.min(1, dt * 10));
camera.lookAt(camTarget);
updateHUD();
renderer.render(scene, camera);
}

addEventListener('resize', () => {
camera.aspect = innerWidth / innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(innerWidth, innerHeight);
});

hero.position.set(0, heightAt(0, 2), 2);
showBanner('The wilds are calling. Follow the old trail north.');
animate();