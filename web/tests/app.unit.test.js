// Unit tests for buildScene function in app.js
// Uses Jest syntax
import * as THREE from '../lib/three.module.js';
import { buildScene } from '../app.js';

describe('buildScene', () => {
  function getTestData() {
    return {
      geometry: {
        omm: { radii: [1, 1, 1] },
        imm: { radii: [0.9, 0.9, 0.9] },
        cristae: []
      }
    };
  }

  it('adds OMM mesh when OMM layer is true', () => {
    const scene = new THREE.Scene();
    const layers = { OMM: true, IMM: false, Cristae: false };
    const objects = {};
    buildScene(getTestData(), scene, layers, objects);
    expect(scene.children.some(obj => obj.name === 'OMM')).toBe(true);
  });

  it('does not add IMM mesh when IMM layer is false', () => {
    const scene = new THREE.Scene();
    const layers = { OMM: true, IMM: false, Cristae: false };
    const objects = {};
    buildScene(getTestData(), scene, layers, objects);
    expect(scene.children.some(obj => obj.name === 'IMM')).toBe(false);
  });

  it('adds IMM mesh when IMM layer is true', () => {
    const scene = new THREE.Scene();
    const layers = { OMM: false, IMM: true, Cristae: false };
    const objects = {};
    buildScene(getTestData(), scene, layers, objects);
    expect(scene.children.some(obj => obj.name === 'IMM')).toBe(true);
  });

  it('does not add OMM mesh when OMM layer is false', () => {
    const scene = new THREE.Scene();
    const layers = { OMM: false, IMM: true, Cristae: false };
    const objects = {};
    buildScene(getTestData(), scene, layers, objects);
    expect(scene.children.some(obj => obj.name === 'OMM')).toBe(false);
  });
});
