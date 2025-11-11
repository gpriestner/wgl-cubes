import { createStaticVertexBuffer, getContext, createStaticIndexBuffer, createProgram } from "./gl-utils.js";
import { CUBE_VERTICES, CUBE_INDICES, TABLE_VERTICES, TABLE_INDICES, create3dPosColorInterleavedVao } from "./geometry.js";
import { mat4, vec3, glMatrix, quat } from 'https://cdn.skypack.dev/gl-matrix';

const vertexShaderSourceCode = `#version 300 es
precision mediump float;

in vec3 vertexPosition;
in vec3 vertexColor;

out vec3 fragmentColor;

uniform mat4 matWorld;
uniform mat4 matViewProj;

void main() {
    fragmentColor = vertexColor;

    gl_Position = matViewProj  * matWorld * vec4(vertexPosition, 1.0);
}`;

const fragmentShaderSourceCode = `#version 300 es
precision mediump float;

in vec3 fragmentColor;
out vec4 outputColor;

void main() {
    outputColor = vec4(fragmentColor, 1.0);
}`;

class Shape {
    constructor(pos, scale, rotationAxis, rotationAngle, vao, numIndices) {
        this.pos = pos;
        this.scale = scale;
        this.rotationAxis = rotationAxis;
        this.rotationAngle = rotationAngle;
        this.vao = vao;
        this.numIndices = numIndices;
        this.matWorld = mat4.create();
        this.scaleVec = vec3.create();
        this.rotation = quat.create();
    }
    draw(gl, matWorldUniform) {
        quat.setAxisAngle(this.rotation, this.rotationAxis, this.rotationAngle);
        vec3.set(this.scaleVec, this.scale, this.scale, this.scale);
        mat4.fromRotationTranslationScale(
            this.matWorld,
            this.rotation,
            this.pos,
            this.scaleVec
        );

        gl.uniformMatrix4fv(matWorldUniform, false, this.matWorld);
        gl.bindVertexArray(this.vao);
        gl.drawElements(gl.TRIANGLES, this.numIndices, gl.UNSIGNED_SHORT, 0);
        gl.bindVertexArray(null);

    }

}

function introTo3DDemo() {
    const canvas = document.getElementById("glCanvas");
    if (!canvas) {
        console.error("Canvas element not found");
        return;
    }
    const gl = getContext(canvas);
    if (!gl) {
        return;
    }

    const cubeVertices = createStaticVertexBuffer(gl, CUBE_VERTICES);
    const cubeIndices = createStaticIndexBuffer(gl, CUBE_INDICES);
    const tableVertices = createStaticVertexBuffer(gl, TABLE_VERTICES);
    const tableIndices = createStaticIndexBuffer(gl, TABLE_INDICES);

    if (!cubeVertices || !cubeIndices || !tableVertices || !tableIndices) {
        console.error("Failed to create one of more buffer(s)");
        return;
    }

    const demoProgram = createProgram(gl, vertexShaderSourceCode, fragmentShaderSourceCode);
    if (!demoProgram) {
        console.error("Failed to compile WebGL program");
        return;
    }

    const posAttrib = gl.getAttribLocation(demoProgram, "vertexPosition");
    const colorAttrib = gl.getAttribLocation(demoProgram, "vertexColor");

    const matWorldUniform = gl.getUniformLocation(demoProgram, "matWorld");
    const matViewProjUniform = gl.getUniformLocation(demoProgram, "matViewProj");

    if (posAttrib === -1 || colorAttrib === -1 || !matWorldUniform || !matViewProjUniform) {
        console.error("Failed to get attribute or uniform locations");
        return;
    }

    const cubeVao = create3dPosColorInterleavedVao(gl, cubeVertices, cubeIndices, posAttrib, colorAttrib);
    const tableVao = create3dPosColorInterleavedVao(gl, tableVertices, tableIndices, posAttrib, colorAttrib);

    if (!cubeVao || !tableVao) {
        console.error("Failed to create one or more VAO(s)");
        return;
    }

    const UP_VECTOR = vec3.fromValues(0, 1, 0);
    const shapes = [
        new Shape(vec3.fromValues(0, 0, 0), 1, UP_VECTOR, 0, tableVao, TABLE_INDICES.length), // ground plane
        new Shape(vec3.fromValues(0, 0.4, 0), 0.4, UP_VECTOR, 0, cubeVao, CUBE_INDICES.length), // cube 1
        new Shape(vec3.fromValues(2, 0.2, 1), 0.2, UP_VECTOR, glMatrix.toRadian(20), cubeVao, CUBE_INDICES.length), // cube 2
        new Shape(vec3.fromValues(1, 0.1, -1), 0.1, UP_VECTOR, glMatrix.toRadian(40), cubeVao, CUBE_INDICES.length), // cube 3
        new Shape(vec3.fromValues(-1.0, 0.15, 1.0), 0.15, UP_VECTOR, glMatrix.toRadian(60), cubeVao, CUBE_INDICES.length), // cube 4 
        new Shape(vec3.fromValues(-1, 0.2, -1.0), 0.2, UP_VECTOR, glMatrix.toRadian(80), cubeVao, CUBE_INDICES.length) // cube 5
    ];

    const matView = mat4.create();
    const matProj = mat4.create();
    const matViewProj = mat4.create();
    let cameraAngle = 0;

    // Test render
    let lastFrameTime = 0;
    const frame = function (thisFrameTime) {
        const dt = (thisFrameTime - lastFrameTime) / 1000;
        lastFrameTime = thisFrameTime;

        // Update
        cameraAngle += dt * glMatrix.toRadian(10); // 10 degrees per second

        const cameraX = Math.sin(cameraAngle) * 3;
        const cameraZ = Math.cos(cameraAngle) * 3;

        mat4.lookAt(matView,
            vec3.fromValues(cameraX, 2, cameraZ), // camera position
            vec3.fromValues(0, 0, 0), // look at point
            vec3.fromValues(0, 1, 0)); // up vector

        mat4.perspective(matProj,
            glMatrix.toRadian(80), // fov
            canvas.width / canvas.height, // aspect
            0.1, // near
            100.0); // far

        // matViewProj = matProj * matView
        mat4.multiply(matViewProj, matProj, matView);


        canvas.width = canvas.clientWidth * window.devicePixelRatio;
        canvas.height = canvas.clientHeight * window.devicePixelRatio;

        gl.clearColor(0.02, 0.02, 0.02, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.CULL_FACE);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(demoProgram);

        //const matWorld = mat4.create();

        // Camera setup

        //gl.uniformMatrix4fv(matWorldUniform, false, matWorld);
        gl.uniformMatrix4fv(matViewProjUniform, false, matViewProj);

        for (const shape of shapes) {
            shape.draw(gl, matWorldUniform);
        }

        // gl.bindVertexArray(cubeVao);
        // gl.drawElements(gl.TRIANGLES, CUBE_INDICES.length, gl.UNSIGNED_SHORT, 0);
        // gl.bindVertexArray(null);
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

try {
    introTo3DDemo();
    console.log("Working . . .");
} catch (error) {
    console.error("Error occurred during 3D demo:", error);
}
