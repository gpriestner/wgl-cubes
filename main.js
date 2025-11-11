import { mat4, vec3 } from 'https://cdn.skypack.dev/gl-matrix';
/* Configuration constants */
const SPAWN_RATE = 0.08;
const MIN_SHAPE_TIME = 0.25;
const MAX_SHAPE_TIME = 6;
const MIN_SHAPE_SPEED = 125;
const MAX_SHAPE_SPEED = 350;
const MIN_SHAPE_FORCE = 150;
const MAX_SHAPE_FORCE = 750;
const MIN_SHAPE_SIZE = 2;
const MAX_SHAPE_SIZE = 50;
const MAX_SHAPE_COUNT = 250;
const CIRCLE_SEGMENTS_COUNT = 32;
const SPAWNER_CHANGE_TIME = 2.0;

/** @type {WebGL2RenderingContext} */
const gl = glCanvas.getContext("webgl2");

if (gl) console.log("WebGL2 context obtained successfully.");
else console.error("Failed to obtain WebGL2 context.");

const vertexShaderSourceCode = `#version 300 es
precision mediump float;

in vec2 vertexPosition;
in vec3 vertexColor;

out vec3 fragmentColor;

uniform vec2 canvasSize;
uniform vec2 shapeLocation;
uniform float shapeSize;

void main() {
    fragmentColor = vertexColor;
    vec2 finalVertexPosition = vertexPosition * shapeSize + shapeLocation;
    vec2 clipPosition = (finalVertexPosition / canvasSize) * 2.0 - 1.0;

    gl_Position = vec4(clipPosition, 0.0, 1.0);
}`;

const fragmentShaderSourceCode = `#version 300 es
precision mediump float;

in vec3 fragmentColor;
out vec4 outputColor;

void main() {
    outputColor = vec4(fragmentColor, 1.0);
}`;

function buildCircleVertexBufferData() {
    const vertexData = [];

    for (let i = 0; i < CIRCLE_SEGMENTS_COUNT; i++) {
        const vertex1Angle = i * Math.PI * 2 / CIRCLE_SEGMENTS_COUNT;
        const vertex2Angle = ((i + 1) % CIRCLE_SEGMENTS_COUNT) * Math.PI * 2 / CIRCLE_SEGMENTS_COUNT;

        const x1 = Math.cos(vertex1Angle);
        const y1 = Math.sin(vertex1Angle);
        const x2 = Math.cos(vertex2Angle);
        const y2 = Math.sin(vertex2Angle);

        vertexData.push(
            // Position (x, y)
            0.0, 0.0,
            // Color (r, g, b)
            0.678, 0.851, 0.957
        );

        // Other two vertices are along the edges of the circle, and are a darker blue
        vertexData.push(
            // Position (x, y)
            x1, y1,
            // Color (r, g, b)
            0.251, 0.353, 0.856
        );
        vertexData.push(
            // Position (x, y)
            x2, y2,
            // Color (r, g, b)
            0.251, 0.353, 0.856
        );
    }

    return new Float32Array(vertexData);
}

const trianglePositions = new Float32Array([0, 1, -1, -1, 1, -1]);
const squarePositions = new Float32Array([-1, 1, -1, -1, 1, -1,  -1, 1, 1, -1, 1, 1]);
const rgbTriangleColors = new Uint8Array([
    255, 0, 0,
    0, 255, 0,
    0, 0, 255
]);
const fireyTriangleColors = new Uint8Array([
    // Chili red - E52F0F
    229, 46, 15,
    // Jonquil - F6CE1D
    246, 206, 29,
    // Gamboge - E99A1A
    233, 154, 26
]);
const indigoGradientSquareColors = new Uint8Array([
    // Top: Tropical Indigo - A799FF
    167, 153, 255,
    // Bottom: Eminence - 583E7A
    88, 62, 122,
    88, 62, 122,
    167, 153, 255,
    88, 62, 122,
    167, 153, 255
]);
const graySquareColors = new Uint8Array([
    45, 45, 45,
    45, 45, 45,
    45, 45, 45,
    45, 45, 45,
    45, 45, 45,
    45, 45, 45
]);

function createStaticVertexBuffer(gl /* WebGL2RenderingContext */, data /* ArrayBuffer */) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, null); // clear the binding
    return buffer;
}

function createTwoBufferVao(gl /* WebGL2RenderingContext */,
    positionBuffer /* WebGLBuffer */,
    colorBuffer /* WebGLBuffer */,
    positionAttributeLocation /* GLuint */,
    colorAttributeLocation /* GLuint */) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.enableVertexAttribArray(colorAttributeLocation);
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
    gl.vertexAttribPointer(colorAttributeLocation, 3, gl.UNSIGNED_BYTE, true, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, null); // clear the binding
    gl.bindVertexArray(null); // clear the binding
    return vao;
}

function createInterleavedBufferVao(
    gl /* WebGL2RenderingContext */,
    interleavedBuffer /* WebGLBuffer */,
    positionAttributeLocation /* GLuint */,
    colorAttributeLocation /* GLuint */) {
    const vao = gl.createVertexArray();

    gl.bindVertexArray(vao);

    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.enableVertexAttribArray(colorAttributeLocation);

    // Interleaved format (all float32)
    // (x, y, r, g, b) (x, y, r, g, b) (x, y, r, g, b) 
    gl.bindBuffer(gl.ARRAY_BUFFER, interleavedBuffer);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 5 * Float32Array.BYTES_PER_ELEMENT, 0);
    gl.vertexAttribPointer(colorAttributeLocation, 3, gl.UNSIGNED_BYTE, true, 5 * Float32Array.BYTES_PER_ELEMENT, 2 * Float32Array.BYTES_PER_ELEMENT);
    gl.bindBuffer(gl.ARRAY_BUFFER, null); // clear the binding

    gl.bindVertexArray(null); // clear the binding

    return vao;
}

function getRandomInRange(min, max) {
    return Math.random() * (max - min) + min;
}

class MovingShape {
    constructor(position, velocity, force, size, timeRemaining, vao, numVertices) {
        this.position = position;
        this.velocity = velocity;
        this.force = force;
        this.size = size;
        this.timeRemaining = timeRemaining;
        this.vao = vao;
        this.numVertices = numVertices;
    }
    isAlive() {
        return this.timeRemaining > 0;
    }
    update(dt) {
        this.velocity[0] += this.force[0] * dt;
        this.velocity[1] += this.force[1] * dt;

        this.position[0] += this.velocity[0] * dt;
        this.position[1] += this.velocity[1] * dt;
        this.timeRemaining -= dt;
    }
}

function draw() {

    const triangleGeoBuffer = createStaticVertexBuffer(gl, trianglePositions);
    const rgbTriangleColorBuffer = createStaticVertexBuffer(gl, rgbTriangleColors);
    const fireyTriangleColorBuffer = createStaticVertexBuffer(gl, fireyTriangleColors);

    const squareGeoBuffer = createStaticVertexBuffer(gl, squarePositions);
    const indigoGradientSquareColorBuffer = createStaticVertexBuffer(gl, indigoGradientSquareColors);
    const graySquareColorBuffer = createStaticVertexBuffer(gl, graySquareColors);

    const circleInterleaveBuffer = createStaticVertexBuffer(gl, buildCircleVertexBufferData());

    // check all buffers created successfully
    if (!triangleGeoBuffer || !rgbTriangleColorBuffer || !fireyTriangleColorBuffer ||
        !squareGeoBuffer || !indigoGradientSquareColorBuffer || !graySquareColorBuffer || !circleInterleaveBuffer) {
        console.error("Failed to create one or more buffers.");
        return;
    }

    // *** set up the shaders and pipeline ***
    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vertexShaderSourceCode);
    gl.compileShader(vertexShader);
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
        console.error("Vertex shader compilation failed:", gl.getShaderInfoLog(vertexShader));
        return;
    }

    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, fragmentShaderSourceCode);
    gl.compileShader(fragmentShader);
    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
        console.error("Fragment shader compilation failed:", gl.getShaderInfoLog(fragmentShader));
        return;
    }

    const shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);
    if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
        console.error("Shader program linking failed:", gl.getProgramInfoLog(shaderProgram));
        return;
    }
    // *** end set up shaders and pipeline ***

    // *** get attribute and uniform locations ***
    const vertexPositionAttributeLocation = gl.getAttribLocation(shaderProgram, "vertexPosition");
    const vertexColorAttributeLocation = gl.getAttribLocation(shaderProgram, "vertexColor");
    if (vertexPositionAttributeLocation === -1 || vertexColorAttributeLocation === -1) {
        console.error("Failed to get the location of one or more attributes.");
        return;
    }

    const shapeLocationUniform = gl.getUniformLocation(shaderProgram, "shapeLocation");
    const shapeSizeUniform = gl.getUniformLocation(shaderProgram, "shapeSize");
    const canvasSizeUniform = gl.getUniformLocation(shaderProgram, "canvasSize");
    if (shapeLocationUniform === null || shapeSizeUniform === null || canvasSizeUniform === null) {
        console.error("Failed to get the location of one or more uniforms.");
        return;
    }
    // *** end get attribute and uniform locations ***

    // create the VAOs
    const rgbTriangleVao = createTwoBufferVao(gl, triangleGeoBuffer, rgbTriangleColorBuffer, 
        vertexPositionAttributeLocation, vertexColorAttributeLocation);
    const fireyTriangleVao = createTwoBufferVao(gl, triangleGeoBuffer, fireyTriangleColorBuffer, 
        vertexPositionAttributeLocation, vertexColorAttributeLocation);
    const indigoSquareVao = createTwoBufferVao(gl, squareGeoBuffer, indigoGradientSquareColorBuffer, 
        vertexPositionAttributeLocation, vertexColorAttributeLocation);
    const graySquareVao = createTwoBufferVao(gl, squareGeoBuffer, graySquareColorBuffer, 
        vertexPositionAttributeLocation, vertexColorAttributeLocation);
    const circleVao = createInterleavedBufferVao(gl, circleInterleaveBuffer,
        vertexPositionAttributeLocation, vertexColorAttributeLocation);
    // check all VAOs created successfully
    if (!rgbTriangleVao || !fireyTriangleVao || !indigoSquareVao || !graySquareVao || !circleVao) {
        console.error("Failed to create one or more VAOs.");
        return;
    }

    const geometryList = [
        { vao: rgbTriangleVao, numVertices: 3 },
        { vao: fireyTriangleVao, numVertices: 3 },
        { vao: indigoSquareVao, numVertices: 6 },
        { vao: graySquareVao, numVertices: 6 },
        { vao: circleVao, numVertices: CIRCLE_SEGMENTS_COUNT * 3 }
    ];

    // set up logical objects
    let shapes = [];
    let timeToNextSpawn = SPAWN_RATE;
    let spawnPosition = [
        getRandomInRange(glCanvas.width * 0.1, glCanvas.width * 0.9),
        getRandomInRange(glCanvas.height * 0.1, glCanvas.height * 0.9)
    ];
    let timeToSpawnerChange = SPAWNER_CHANGE_TIME;

    let lastFrameTime = performance.now();
    const frame = function (currentTime) {
        const dt = (currentTime - lastFrameTime) / 1000.0;
        lastFrameTime = currentTime;

        // update spawner
        timeToSpawnerChange -= dt;
        if (timeToSpawnerChange < 0) {
            timeToSpawnerChange = SPAWNER_CHANGE_TIME;
            spawnPosition = [
                getRandomInRange(glCanvas.width * 0.1, glCanvas.width * 0.9),
                getRandomInRange(glCanvas.height * 0.1, glCanvas.height * 0.9)
            ];
        }

        // update shapes
        timeToNextSpawn -= dt;
        while (timeToNextSpawn <= 0 && shapes.length < MAX_SHAPE_COUNT) {
            timeToNextSpawn += SPAWN_RATE;

            const movementAngle = getRandomInRange(0, 2 * Math.PI);
            const movementSpeed = getRandomInRange(MIN_SHAPE_SPEED, MAX_SHAPE_SPEED);
            const forceAngle = getRandomInRange(0, 2 * Math.PI);
            const forceSpeed = getRandomInRange(MIN_SHAPE_FORCE, MAX_SHAPE_FORCE);

            const position = [spawnPosition[0], spawnPosition[1]];
            const velocity = [
                Math.cos(movementAngle) * movementSpeed,
                Math.sin(movementAngle) * movementSpeed
            ];
            const force = [
                Math.sin(forceAngle) * forceSpeed,
                Math.cos(forceAngle) * forceSpeed
            ];
            const size = getRandomInRange(MIN_SHAPE_SIZE, MAX_SHAPE_SIZE);
            const timeRemaining = getRandomInRange(MIN_SHAPE_TIME, MAX_SHAPE_TIME);

            const geometryIdx = Math.floor(getRandomInRange(0, geometryList.length));
            const geometry = geometryList[geometryIdx];
            shapes.push(new MovingShape(position  , velocity, force,size, timeRemaining, geometry.vao, geometry.numVertices));
        }
        for (let shape of shapes) {
            shape.update(dt);
        }
        shapes = shapes.filter(shape => shape.isAlive()).slice(0, MAX_SHAPE_COUNT);

        // render the scene
        glCanvas.width = innerWidth;
        glCanvas.height = innerHeight;
        // Set up the pipeline state
        gl.clearColor(0.08, 0.08, 0.08, 1.0);
        //gl.clearDepth(1.0);
        //gl.enable(gl.DEPTH_TEST);
        //gl.depthFunc(gl.LEQUAL);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        // set the viewport to match the canvas size
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);

        // set up the GPU program
        gl.useProgram(shaderProgram);

        // set up the input assembly

        // set uniform values shared by all draws
        gl.uniform2f(canvasSizeUniform, glCanvas.width, glCanvas.height);

        // Draw the shapes!
        for (let shape of shapes) {
            gl.uniform1f(shapeSizeUniform, shape.size);
            gl.uniform2f(shapeLocationUniform, shape.position[0], shape.position[1]);
            gl.bindVertexArray(shape.vao);
            gl.drawArrays(gl.TRIANGLES, 0, shape.numVertices);
        }

        // draw the 1st triangle
        // gl.uniform1f(shapeSizeUniform, triangle1.size);
        // gl.uniform2f(shapeLocationUniform, triangle1.position[0], triangle1.position[1]);
        // gl.bindVertexArray(rgbTriangleVao);
        // gl.drawArrays(gl.TRIANGLES, 0, 3);

        // // draw the 2nd triangle
        // gl.uniform1f(shapeSizeUniform, triangle2.size);
        // gl.uniform2f(shapeLocationUniform, triangle2.position[0], triangle2.position[1]);
        // gl.bindVertexArray(fireyTriangleVao);
        // gl.drawArrays(gl.TRIANGLES, 0, 3);

        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}

draw();
