import * as THREE from "three";
import './style.css';

import { FullScreenPass } from "./core/FullScreenPass";
import { createHDRTarget } from "./core/renderTargets";

import commonGlsl from "./shaders/common/common.glsl?raw";
import sceneGlsl from "./shaders/sdf/scene.glsl?raw";
import sdfDebugFrag from "./shaders/passes/sdf_debug.frag.glsl?raw";
import presentFrag from "./shaders/passes/present.frag.glsl?raw";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// concate in order
const sdfFragmentShader = [commonGlsl, sceneGlsl, sdfDebugFrag].join("\n");
const presentFragmentShader = [commonGlsl, presentFrag].join("\n");

const bufferSize = new THREE.Vector2();
function getBufferSize() {
  renderer.getDrawingBufferSize(bufferSize);
  return {
    width: Math.max(1, bufferSize.x),
    height: Math.max(1, bufferSize.y)
  };
}

let { width, height } = getBufferSize();
let sceneTarget = createHDRTarget(width, height);

const sdfPass = new FullScreenPass(sdfFragmentShader, {
  uResolution: { value: new THREE.Vector2(width, height) },
  uRadius: { value: 0.3 },
  uTime: { value: 0 }
});

const presentPass = new FullScreenPass(presentFragmentShader, {
  uInput: { value: sceneTarget.texture }
});

function animate(time: number) {
  const seconds = time / 1000;
  sdfPass.material.uniforms.uTime.value = seconds;
  sdfPass.material.uniforms.uRadius.value = 0.1 + 0.15 * (1 + Math.sin(seconds))

  sdfPass.render(renderer, sceneTarget); // scene -> HDR texture
  presentPass.render(renderer, null) // texture -> canvas
}

renderer.setAnimationLoop(animate);

window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);

  const size = getBufferSize();
  width = size.width;
  height = size.height;

  sceneTarget.dispose();
  sceneTarget = createHDRTarget(width, height);

  presentPass.material.uniforms.uInput.value = sceneTarget.texture;
  sdfPass.material.uniforms.uResolution.value.set(width, height);
})
