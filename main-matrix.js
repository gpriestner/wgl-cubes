import { mat4, vec3 } from 'https://cdn.skypack.dev/gl-matrix';

const canvas = document.getElementById('glCanvas');
const ctx = canvas.getContext('2d');

// Create a transformation matrix
const modelMatrix = mat4.create();
//mat4.translate(modelMatrix, modelMatrix, vec3.fromValues(100, 100, 0));
//mat4.rotateZ(modelMatrix, modelMatrix, Math.PI / 4);

// Draw a simple square transformed by the matrix
ctx.fillStyle = 'blue';
ctx.save();
ctx.transform(...modelMatrix.slice(0, 6)); // Use 2D part of matrix
ctx.fillRect(100, 100, 50, 50);
ctx.restore();