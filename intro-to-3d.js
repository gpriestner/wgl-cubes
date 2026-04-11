import { createStaticVertexBuffer, getContext, createStaticIndexBuffer, createProgram } from "./gl-utils.js";
import { CUBE_VERTICES, CUBE_INDICES, TABLE_VERTICES, TABLE_INDICES, create3dPosColorInterleavedVao, TABLE_VERTICES2, TABLE_INDICES2, TABLE_VERTICES3, TABLE_INDICES3, TABLE_VERTICES_3x3, TABLE_INDICES_3x3, generatePlaneIndices, generatePlaneVertices } from "./geometry.js";
import { mat4, vec3, glMatrix, quat } from 'https://cdn.skypack.dev/gl-matrix';
const glCanvas = document.getElementById("glCanvas");
const X = 0, Y = 1, Z = 2;
let cameraX = 0;
let cameraY = 3;
let cameraZ = 10;
let cameraHeading = 0;
let cameraPitch = 0;
let heading = 0;
let elevation = 0;
const cameraPos = [cameraX, cameraY, cameraZ];
const lookAt = [0, 0, 0];
const FORWARD = [0, 0, -1];
const forward = [0, 0, -1];
const RIGHT = [1, 0, 0];
const right = [1, 0, 0];
const UP = [0, 1, 0];
function normalize(v) {
    const length = Math.sqrt(v[X] * v[X] + v[Y] * v[Y] + v[Z] * v[Z]);
    return [v[X] / length, v[Y] / length, v[Z] / length];
}
function rotateY(v, angle) {
    const cosAngle = Math.cos(angle);
    const sinAngle = Math.sin(angle);
    const x = v[X] * cosAngle - v[Z] * sinAngle;
    const z = v[X] * sinAngle + v[Z] * cosAngle;
    //return { x, y: v[Y], z };
    return [x, v[Y], z];
}
function rotateYInPlace(v, angle) {
    const cosAngle = Math.cos(angle);
    const sinAngle = Math.sin(angle);
    const x = v[X] * cosAngle - v[Z] * sinAngle;
    const z = v[X] * sinAngle + v[Z] * cosAngle;
    v[X] = x;
    v[Z] = z;
}
function normalizeInPlace(v) {
    const length = Math.sqrt(v[X] * v[X] + v[Y] * v[Y] + v[Z] * v[Z]);
    v[X] /= length;
    v[Y] /= length;
    v[Z] /= length;
}
function addVectors(a, b) {
    return [a[X] + b[X], a[Y] + b[Y], a[Z] + b[Z]];
}
function addVectorsInPlace(a, b) {
    a[X] += b[X];
    a[Y] += b[Y];
    a[Z] += b[Z];
}
function rotatePointAroundVector(point, axis, angle) {
    // quaternion rotation of point around axis by angle
    const q = quat.create();
    quat.setAxisAngle(q, axis, angle);
    const p = vec3.fromValues(point[X], point[Y], point[Z]);
    const rotatedP = vec3.create();
    vec3.transformQuat(rotatedP, p, q);
    return [rotatedP[X], rotatedP[Y], rotatedP[Z]];
}
function rotatePointAroundAxis(point, axis, angle) {
    const len = Math.hypot(axis[X], axis[Y], axis[Z]);
    const u = { x: axis[X] / len, y: axis[Y] / len, z: axis[Z] / len };

    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    const r = {
        x: point[X] * cosA +
            (u.y * point[Z] - u.z * point[Y]) * sinA +
            u.x * (u.x * point[X] + u.y * point[Y] + u.z * point[Z]) * (1 - cosA),

        y: point[Y] * cosA +
            (u.z * point[X] - u.x * point[Z]) * sinA +
            u.y * (u.x * point[X] + u.y * point[Y] + u.z * point[Z]) * (1 - cosA),

        z: point[Z] * cosA +
            (u.x * point[Y] - u.y * point[X]) * sinA +
            u.z * (u.x * point[X] + u.y * point[Y] + u.z * point[Z]) * (1 - cosA)
    };
    return [r.x, r.y, r.z];
}
//normalizeInPlace(forward);
// addEventListener("keydown", (event) => {
//     const moveSpeed = 0.2;
//     if (event.key === "w") {
//         cameraPos[X] += forward[X] * moveSpeed;
//         cameraPos[Y] += forward[Y] * moveSpeed;
//         cameraPos[Z] += forward[Z] * moveSpeed;
//     } else if (event.key === "s") {
//         cameraPos[X] -= forward[X] * moveSpeed;
//         cameraPos[Y] -= forward[Y] * moveSpeed;
//         cameraPos[Z] -= forward[Z] * moveSpeed;
//     }

//     // rotate camera left/right around UP vector with , and . keys
//     else if (event.key === ",") {
//         cameraHeading -= 0.05;
//         const newForward = rotateY(FORWARD, cameraHeading);
//         forward[X] = newForward.x;
//         //forward[Y] = newForward.y;
//         forward[Z] = newForward.z;
//         normalizeInPlace(forward);
//     } else if (event.key === ".") {
//         cameraHeading += 0.05;
//         const newForward = rotateY(FORWARD, cameraHeading);
//         forward[X] = newForward.x;
//         //forward[Y] = newForward.y;
//         forward[Z] = newForward.z;
//         normalizeInPlace(forward);
//     }

//     if (event.key === "i") {
//         cameraPos[Z] -= moveSpeed;
//     } else if (event.key === "k") {
//         cameraPos[Z] += moveSpeed;
//     }
// });
class Key {
    static keys = {};
    static {
        window.addEventListener("keydown", Key.keyDown);
        window.addEventListener("keyup", Key.keyUp);
    }
    static keyDown(e) {
        if (!e.repeat) Key.keys[e.code] = true;
    }
    static keyUp(e) {
        Key.keys[e.code] = false;
    }
    static keyOnce(key) {
        const down = !!Key.keys[key];
        Key.keys[key] = false;
        return down;
    }
    static get Forward() { return !!Key.keys.KeyW; }
    static get Backward() { return !!Key.keys.KeyS; }
    static get StrafeLeft() { return !!Key.keys.KeyA; }
    static get StrafeRight() { return !!Key.keys.KeyD; }
    static get Reset() { return Key.keyOnce("KeyR") }
    static get TurnLeft() { return !!Key.keys.Comma || !!Key.keys.ArrowLeft }
    static get TurnRight() { return !!Key.keys.Period || !!Key.keys.ArrowRight }
    static get Shift() { return !!Key.keys.ShiftLeft || !!Key.keys.ShiftRight }
    static get Alt() { return !!Key.keys.AltLeft || !!Key.keys.AltRight }
    static get TiltUp() { return !!Key.keys.ArrowUp }
    static get TiltDown() { return !!Key.keys.ArrowDown }
}
Math.clamp = (val, min, max) => Math.min(Math.max(val, min), max);
/*
glCanvas.addEventListener("click", () => {
    if (document.pointerLockElement === glCanvas)
        document.exitPointerLock();
    else
        glCanvas.requestPointerLock();
});
document.addEventListener("pointerlockchange", () => {
    if (document.pointerLockElement === glCanvas) {
        glCanvas.addEventListener("mousemove", onMouseMove);
    } else {
        glCanvas.removeEventListener("mousemove", onMouseMove);
    }
});
function onMouseMove(event) {
    const turnSpeed = 0.001;
    heading += event.movementX * turnSpeed;
    elevation -= event.movementY * turnSpeed;
    elevation = Math.clamp(elevation, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
}
*/
class Nav {    
    static heading = 0;
    static elevation = 0
    static {
        document.addEventListener("pointerlockchange", () => {
            if (document.pointerLockElement === glCanvas) glCanvas.addEventListener("mousemove", Nav.update);
            else glCanvas.removeEventListener("mousemove", Nav.update);
        });
        glCanvas.addEventListener("click", () => {
            if (document.pointerLockElement === glCanvas) document.exitPointerLock();
            else glCanvas.requestPointerLock();
        });
        glCanvas.addEventListener("wheel", (event) => {
            cameraPos[Y] -= event.deltaY * 0.003 * (Key.Shift * 5 + 1);
            cameraPos[Y] = Math.clamp(cameraPos[Y], 0.1, 80);
        });
    }
    static update(e) {
        const turnSpeed = 0.001;
        Nav.heading += e.movementX * turnSpeed;
        Nav.elevation -= e.movementY * turnSpeed;
        Nav.elevation = Math.clamp(Nav.elevation, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01);
    }
}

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
        this.rotationSpeed = glMatrix.toRadian(Math.PI * 10) * Math.random() * 5; // radians per second
    }
    update(dt) {
        // optional update logic
        this.rotationAngle += this.rotationSpeed * dt;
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
        gl.drawElements(gl.TRIANGLES, this.numIndices, gl.UNSIGNED_INT, 0); 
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
    // const tableVertices = createStaticVertexBuffer(gl, TABLE_VERTICES);
    // const tableIndices = createStaticIndexBuffer(gl, TABLE_INDICES);


    const size = 200; // plane size                                     
    const divisions = 1000; // number of subdivisions (higher = more vertices)
    const pv = generatePlaneVertices(size, divisions);
    const pi = generatePlaneIndices(divisions);


    // const tableVertices = createStaticVertexBuffer(gl, TABLE_VERTICES_3x3);
    // const tableIndices = createStaticIndexBuffer(gl, TABLE_INDICES_3x3);

    const tableVertices = createStaticVertexBuffer(gl, pv);
    const tableIndices = createStaticIndexBuffer(gl, pi);
                                                                                                                                                           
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
    const RIGHT_VECTOR = vec3.fromValues(1, 0, 0);
    const FORWARD_VECTOR = vec3.fromValues(0, 0, -1);
    const plain = new Shape(vec3.fromValues(0, 0, 0), 1, UP_VECTOR, 0, tableVao, pi.length); // ground plane
    const shapes = [
        //new Shape(vec3.fromValues(0, 0.4, 0), 0.4, UP_VECTOR, 0, cubeVao, CUBE_INDICES.length), // cube 1
        // new Shape(vec3.fromValues(2, 0.2, 1), 0.2, RIGHT_VECTOR, glMatrix.toRadian(20), cubeVao, CUBE_INDICES.length), // cube 2
        // new Shape(vec3.fromValues(1, 0.1, -1), 0.1, FORWARD_VECTOR, glMatrix.toRadian(40), cubeVao, CUBE_INDICES.length), // cube 3
        // new Shape(vec3.fromValues(-1.0, 0.15, 1.0), 0.15, UP_VECTOR, glMatrix.toRadian(60), cubeVao, CUBE_INDICES.length), // cube 4 
        // new Shape(vec3.fromValues(0, 9.2, 5.0), 0.2, UP_VECTOR, glMatrix.toRadian(80), cubeVao, CUBE_INDICES.length) // cube 5
    ];

    // for (let i = 0; i < 50; i++) {
    //     const xp = (Math.random() - 0.5) * 50;
    //     const yp = Math.random() * 15 + 1;
    //     const zp = (Math.random() - 0.5) * 50;
    //     shapes.push(new Shape(vec3.fromValues(xp, yp, zp), Math.random(), UP_VECTOR, Math.random() * Math.PI * 2, cubeVao, CUBE_INDICES.length));
    // }
    const matView = mat4.create();
    const matProj = mat4.create();
    const matViewProj = mat4.create();
    let cameraAngle = 0;

    // Render
    let lastFrameTime = 0;
    let frameCount = 0;
    let fpsTimeAccumulator = 0;
    const fpsDisplay = document.getElementById("glFps");
    const frame = function (thisFrameTime) {
        frameCount += 1;
        fpsTimeAccumulator += (thisFrameTime - lastFrameTime);
        const dt = (thisFrameTime - lastFrameTime) / 1000;
        lastFrameTime = thisFrameTime;

        // Update FPS display
        if (fpsTimeAccumulator >= 1000) {
            const fps = frameCount;
            fpsDisplay.textContent = fps;
            fpsTimeAccumulator -= 1000;
            frameCount = 0;
        }

        // Update
        //cameraAngle += dt * glMatrix.toRadian(10); // 10 degrees per second
        // const cameraX = Math.sin(cameraAngle) * 5;
        // const cameraZ = Math.cos(cameraAngle) * 5;
        /*
                let turnSpeed = 0.002;
                if (Key.Shift) turnSpeed *= 3;
                if (Key.TurnLeft) {
                    cameraHeading -= turnSpeed;
                    const newForward = rotateY(FORWARD, cameraHeading);
                    forward[X] = newForward.x;
                    forward[Z] = newForward.z;
                    normalizeInPlace(forward);
                    const newRight = rotateY(RIGHT, cameraHeading);
                    right[X] = newRight.x;
                    right[Z] = newRight.z;
                    normalizeInPlace(right);
                }
                if (Key.TurnRight) {
                    cameraHeading += turnSpeed;
                    const newForward = rotateY(FORWARD, cameraHeading);
                    forward[X] = newForward.x;
                    forward[Z] = newForward.z;
                    normalizeInPlace(forward);
                    const newRight = rotateY(RIGHT, cameraHeading);
                    right[X] = newRight.x;
                    right[Z] = newRight.z;
                    normalizeInPlace(right);
                }
        
                const pitchSpeed = 0.002;
                if (Key.TiltUp  && cameraPitch + pitchSpeed < Math.PI / 2) {
                    cameraPitch += pitchSpeed;
                    const rotatedForward = rotatePointAroundAxis(forward, right, pitchSpeed);
                    forward[X] = rotatedForward[X];
                    forward[Y] = rotatedForward[Y];
                    forward[Z] = rotatedForward[Z];
                    normalizeInPlace(forward);
                }
        
                if (Key.TiltDown) {
                    if (cameraPitch - pitchSpeed > -Math.PI / 2) {
                        cameraPitch -= pitchSpeed;
                        const rotatedForward = rotatePointAroundAxis(forward, right, -pitchSpeed);
                        forward[X] = rotatedForward[X];
                        forward[Y] = rotatedForward[Y];
                        forward[Z] = rotatedForward[Z];
                        normalizeInPlace(forward);
                    }
                }
        */

        let moveSpeed = dt * 4;
        if (Key.Shift) moveSpeed *= 4;
        if (Key.Alt) moveSpeed /= 4;
        if (Key.TurnLeft) Nav.heading -= moveSpeed;
        if (Key.TurnRight) Nav.heading += moveSpeed;
        if (Key.TiltUp && Nav.elevation + moveSpeed < Math.PI / 2) Nav.elevation += moveSpeed;
        if (Key.TiltDown && Nav.elevation - moveSpeed > -Math.PI / 2) Nav.elevation -= moveSpeed;

        const lookAt = rotateY(FORWARD, Nav.heading);
        const rightVec = rotateY(RIGHT, Nav.heading);
        const elevatedLookAt = rotatePointAroundAxis(lookAt, rightVec, Nav.elevation);
        if (Key.Forward) addVectorsInPlace(cameraPos, elevatedLookAt.map(v => v * moveSpeed));
        if (Key.Backward) addVectorsInPlace(cameraPos, elevatedLookAt.map(v => -v * moveSpeed));
        if (Key.StrafeLeft) addVectorsInPlace(cameraPos, rightVec.map(v => -v * moveSpeed));
        if (Key.StrafeRight) addVectorsInPlace(cameraPos, rightVec.map(v => v * moveSpeed));


        mat4.lookAt(matView,
            vec3.fromValues(...cameraPos), // camera position
            vec3.fromValues(...addVectors(cameraPos, elevatedLookAt)), // look at point
            vec3.fromValues(...UP)); // up vector

        mat4.perspective(matProj,
            glMatrix.toRadian(80), // fov
            canvas.width / canvas.height, // aspect
            0.1, // near
            100.0); // far

        // matViewProj = matProj * matView
        mat4.multiply(matViewProj, matProj, matView);


        // canvas.width = canvas.clientWidth * window.devicePixelRatio;
        // canvas.height = canvas.clientHeight * window.devicePixelRatio;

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

        plain.draw(gl, matWorldUniform);
        for (const shape of shapes) {
            shape.update(dt);
            shape.draw(gl, matWorldUniform);
        }

        // gl.bindVertexArray(cubeVao);
        // gl.drawElements(gl.TRIANGLES, CUBE_INDICES.length, gl.UNSIGNED_SHORT, 0);
        // gl.bindVertexArray(null);
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

function resize() {
    glCanvas.width = innerWidth;
    glCanvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

try {
    introTo3DDemo();
    console.log("Working . . .");
} catch (error) {
    console.error("Error occurred during 3D demo:", error);
}
