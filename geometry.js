// Vertex buffer format: XYZ RGB (interleaved)

// Cube geometry
export const CUBE_VERTICES = new Float32Array([
    // Front face
    -1.0, -1.0, 1.0, 1, 0, 0,  // 01
    1.0, -1.0, 1.0, 1, 0, 0,   // 02
    1.0, 1.0, 1.0, 1, 0, 0,    // 03
    -1.0, 1.0, 1.0, 1, 0, 0,   // 04
    // Back face
    -1.0, -1.0, -1.0, 1, 0, 0,  // 05
    -1.0, 1.0, -1.0, 1, 0, 0,   // 06
    1.0, 1.0, -1.0, 1, 0, 0,    // 07
    1.0, -1.0, -1.0, 1, 0, 0,   // 08
    // Top face
    -1.0, 1.0, -1.0, 0, 1, 0,   // 09
    -1.0, 1.0, 1.0, 0, 1, 0,    // 10
    1.0, 1.0, 1.0, 0, 1, 0,     // 11
    1.0, 1.0, -1.0, 0, 1, 0,    // 12
    // Bottom face
    -1.0, -1.0, -1.0, 0, 1, 0,  // 13
    1.0, -1.0, -1.0, 0, 1, 0,   // 14
    1.0, -1.0, 1.0, 0, 1, 0,    // 15
    -1.0, -1.0, 1.0, 0, 1, 0,   // 16
    // Right face
    1.0, -1.0, -1.0, 0, 0, 1,   // 17
    1.0, 1.0, -1.0, 0, 0, 1,    // 18
    1.0, 1.0, 1.0, 0, 0, 1,     // 19
    1.0, -1.0, 1.0, 0, 0, 1,    // 20
    // Left face
    -1.0, -1.0, -1.0, 0, 0, 1,  // 21
    -1.0, -1.0, 1.0, 0, 0, 1,   // 22
    -1.0, 1.0, 1.0, 0, 0, 1,    // 23
    -1.0, 1.0, -1.0, 0, 0, 1,   // 24
]);

export const CUBE_INDICES = new Uint16Array([
    0, 1, 2, 0, 2, 3,       // front
    4, 5, 6, 4, 6, 7,       // back
    8, 9, 10, 8, 10, 11,    // top
    12, 13, 14, 12, 14, 15,  // bottom
    16, 17, 18, 16, 18, 19,  // right
    20, 21, 22, 20, 22, 23   // left
]);

// Plane geometry
export const TABLE_VERTICES = new Float32Array([
    // Top face
    -10.0, 0.0, -10.0, 0.2, 0.2, 0.2,   // 0
    -10.0, 0.0, 10.0, 0.2, 0.2, 0.2,    // 1
    10.0, 0.0, 10.0, 0.2, 0.2, 0.2,     // 2
    10.0, 0.0, -10.0, 0.2, 0.2, 0.2,    // 3
]);

export const TABLE_INDICES = new Uint16Array([
    0, 1, 2, 0, 2, 3,       // top
]);

// Plane geometry
export const TABLE_VERTICES2 = new Float32Array([
    // Top face
    -10, 0, -10, 0.9, 0.0, 0.9,     // 00
    -10, 0, 0, 0.9, 0.9, 0.9,       // 01
    0, 0, 0, 0.9, 0.9, 0.9,         // 02
    0, 0, -10, 0.9, 0.9, 0.9,       // 03

    0, 0, 0, 0.5, 0.5, 0.5,         // 04
    0, 0, 10, 0.5, 0.5, 0.5,        // 05
    10, 0, 10, 0.5, 0.5, 0.5,       // 06
    10, 0, 0, 0.5, 0.5, 0.5,        // 07

    -10, 0, 0, 0.3, 0.3, 0.3,       // 08
    -10, 0, 10, 0.3, 0.3, 0.3,      // 09
    0, 0, 10, 0.3, 0.3, 0.3,        // 10
    0, 0, 0, 0.3, 0.3, 0.3,         // 11

    0, 0, -10, 0.1, 0.1, 0.1,       // 12
    0, 0, 0, 0.1, 0.1, 0.1,         // 13
    10, 0, 0, 0.1, 0.1, 0.1,        // 14
    10, 0, -10, 0.1, 0.1, 0.1,      // 15
]);

export const TABLE_INDICES2 = new Uint16Array([
    0, 1, 2, 0, 2, 3,       // sw
    4, 5, 6, 4, 6, 7,       // ne
    8, 9, 10, 8, 10, 11,    // nw
    12, 13, 14, 12, 14, 15, // se
]);

export const TABLE_VERTICES3 = new Float32Array([
    -10.0, 0.0, 10.0, 0.1, 0, 0,     // 00
    -10.0, 0.0, 0.0, 0.1, 0, 0,      // 01
    0.0, 0.0, 0.0, 0.1, 0, 0,        // 02
    0.0, 0.0, 10.0, 0.1, 0, 0,       // 03

    -10.0, 0.0, 0.0, 0, 1, 0,        // 04
    -10.0, 0.0, -10.0, 0, 1, 0,      // 05
    0.0, 0.0, -10.0, 0, 1, 0,        // 06
    0.0, 0.0, 0.0, 0, 1, 0,          // 07

    0.0, 0.0, 0.0, 0, 0, 1,         // 08
    0.0, 0.0, -10.0, 0, 0, 1,       // 09
    10.0, 0.0, -10.0, 0, 0, 1,      // 10
    10.0, 0.0, 0.0, 0, 0, 1,        // 11

    0.0, 0.0, 10.0, 1, 1, 0,       // 12
    0.0, 0.0, 0.0, 1, 1, 0,        // 13
    10.0, 0.0, 0.0, 1, 1, 0,       // 14
    10.0, 0.0, 10.0, 1, 1, 0      // 15
]);

export const TABLE_INDICES3 = new Uint16Array([
    0, 2, 1, 0, 3, 2,       // sw
    4, 6, 5, 4, 7, 6,       // nw
    8, 10, 9, 8, 11, 10,    // ne
    12, 14, 13, 12, 15, 14 // se
]);
const c1 = 0.1;
const c2 = 0.3;
const cx = 0.8;
export const TABLE_VERTICES_3x3 = new Float32Array([
    // northwest square
    -10, 0, -3.33, c1, c1, c1,      // 00
    -3.3, 0, -10, c1, c1, c1,        // 01
    -10, 0, -10, c1, c1, c1,        // 02
    -3.33, 0, -3.33, c1, c1, c1,    // 03

    // north square
    -3.33, 0, -3.33, c2, c2, c2,    // 04
    3.33, 0, -10, c2, c2, c2,      // 05
    -3.33, 0, -10, c2, c2, c2,      // 06
    3.33, 0, -3.33, c2, c2, c2,      // 07

    // northeast square
    3.33, 0, -3.33, c1, c1, c1,     // 08
    10, 0, -10, c1, c1, c1,        // 09
    3.33, 0, -10, c1, c1, c1,      // 10
    10, 0, -3.33, c1, c1, c1,      // 11

    // west square
    -10, 0, 3.33, c2, c2, c2,      // 12
    -3.33, 0, -3.33, c2, c2, c2,    // 13
    -10, 0, -3.33, c2, c2, c2,    // 14
    -3.33, 0, 3.33, c2, c2, c2,    // 15

    // center square
    -3.33, 0, 3.33, c1, c1, c1,    // 16
    3.33, 0, -3.33, c1, c1, c1,     // 17
    -3.33, 0, -3.33, c1, c1, c1,    // 18
    3.33, 0, 3.33, c1, c1, c1,     // 19

    // east square
    3.33, 0, 3.33, c2, c2, c2,     // 20
    10, 0, -3.33, c2, c2, c2,      // 21
    3.33, 0, -3.33, c2, c2, c2,     // 22
    10, 0, 3.33, c2, c2, c2,      // 23

    // southwest square
    -10, 0, 10, c1, c1, c1,        // 24
    -3.33, 0, 3.33, c1, c1, c1,    // 25
    -10, 0, 3.33, c1, c1, c1,    // 26
    -3.33, 0, 10, c1, c1, c1,        // 27

    // south square
    -3.33, 0, 10, c2, c2, c2,        // 28
    3.33, 0, 3.33, c2, c2, c2,     // 29
    -3.33, 0, 3.33, c2, c2, c2,    // 30
    3.33, 0, 10, c2, c2, c2,     // 31

    // southeast square
    3.33, 0, 10, c1, c1, c1,     // 32
    10, 0, 3.33, c1, c1, c1,     // 33
    3.33, 0, 3.33, c1, c1, c1,   // 34
    10, 0, 10, c1, c1, c1,       // 35
]);
export const TABLE_INDICES_3x3 = new Uint16Array([
    0, 1, 2, 0, 3, 1,       // nw
    4, 5, 6, 4, 7, 5,       // n
    8, 9, 10, 8, 11, 9,     // ne
    12, 13, 14, 12, 15, 13, // w
    16, 17, 18, 16, 19, 17, // center
    20, 21, 22, 20, 23, 21, // e
    24, 25, 26, 24, 27, 25, // sw
    28, 29, 30, 28, 31, 29, // s
    32, 33, 34, 32, 35, 33  // se
]);

export function generatePlane(size = 20, divisions = 10, color1 = [0.8, 0.8, 0.8], color2 = [0.2, 0.2, 0.2]) {
    const vertices = [];
    const triangles = [];
    const indexes = [];
    const start = -size / 2;
    const end = size / 2;
    const step = size / divisions;

    // Generate vertices
    for (let i = 0; i <= divisions; i++) {
        for (let j = 0; j <= divisions; j++) {
            const x = start + j * step;
            const z = start + i * step;
            // const isEvenSquare = (i + j) % 2 === 0;
            // const color = isEvenSquare ? color1 : color2;
            vertices.push(x, 0, z);
        }
    }

    // Generate 2 triangles per square in the vertices grid
    let index = 0;
    for (let i = 0; i < divisions; i++) {
        for (let j = 0; j < divisions; j++) {
            const row1 = i * (divisions + 1);
            const row2 = (i + 1) * (divisions + 1);
            const topLeft = row1 + j;
            const topRight = row1 + j + 1;
            const bottomLeft = row2 + j;
            const bottomRight = row2 + j + 1;
            const isEvenSquare = (i + j) % 2 === 0;
            const color = isEvenSquare ? color1 : color2;
            triangles.push(topLeft, bottomLeft, topRight, ...color);
            triangles.push(topRight, bottomLeft, bottomRight, ...color);
        }
    }

    return new Float32Array(triangles);
}

class Terrain {
    constructor(x, y, z, r) {
        this.position = { x, y, z };
        this.radius = r;
    }
    height(p) {
        const horzDist = Math.hypot(this.position.x - p.x ?? p[0], this.position.z - p.z ?? p[2]);
        if (horzDist > this.radius) return 0;
        const t = horzDist / this.radius;
        const h = this.smootherstep(this.position, { x: p[0], y: 0, z: p[2] }, t).y;
        //const h = this.lerp(this.position, { x: p[0], y: 0, z: p[2] }, t).y;
        return h;
    }
    lerp(a, b, t) {
        return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
            z: a.z + (b.z - a.z) * t,
        };
    }
    smoothstep(a, b, t) {
        const tt = t * t * (3 - 2 * t);
        return this.lerp(a, b, tt);
    }
    smootherstep(a, b, t) {
        const tt = t * t * t * (t * (t * 6 - 15) + 10);
        return this.lerp(a, b, tt);
    }
}

export function generatePlaneVertices(size = 20, divisions = 10, c1 = [0.1, 0.1, 0.1], c2 = [0.3, 0.3, 0.3]) {
    const vertices = [];
    const terrain = [];
    const tp1 = new Terrain(-5, 7, -5, 8);
    const tp2 = new Terrain(5, -5, -5, 5);
    terrain.push(tp1);
    terrain.push(tp2);

    const step = size / divisions;
    const start = -size / 2;
    // const squares = divisions * divisions;
    for (let row = 0; row < divisions; row++) {
        for (let col = 0; col < divisions; col++) {
            const swx = start + col * step;
            const swz = start + (row + 1) * step;

            const nex = start + (col + 1) * step;
            const nez = start + row * step;

            const nwx = start + col * step;
            const nwz = start + row * step;

            const sex = start + (col + 1) * step;
            const sez = start + (row + 1) * step;

            const isEvenSquare = (col + row) % 2 === 0;
            const color = isEvenSquare ? c1 : c2;
            const c = isEvenSquare ? 0.1 : 0.3;

            let swh = 0; let neh = 0; let nwh = 0; let seh = 0;

            // for (const t of terrain) {
            //     swh += t.height({ x: swx, z: swz });
            //     neh += t.height({ x: nex, z: nez });
            //     nwh += t.height({ x: nwx, z: nwz });
            //     seh += t.height({ x: sex, z: sez });
            // }

            //Add four vertices for each square
            vertices.push(
                swx, swh, swz, ...color,   // Bottom left
                nex, neh, nez, ...color,   // Top right
                nwx, nwh, nwz, ...color,   // Top left
                sex, seh, sez, ...color,   // Bottom right
            );

        }
    }
    vertices[3] = 0.8; // Adjust first vertex color red component for testing
    vertices[4] = 0.8; // Adjust first vertex color green component for testing
    vertices[5] = 0.8; // Adjust first vertex color blue component for testing
    vertices[vertices.length - 1] = 1.0; // Adjust last vertex color blue component for testing

    console.assert(vertices.length === divisions * divisions * 4 * 6, `Expected ${divisions * divisions * 4 * 6} vertex components but got ${vertices.length}`);
    const fa = new Float32Array(vertices.length);
    fa.set(vertices);
    console.assert(fa.length === vertices.length, `Expected Float32Array length ${vertices.length} but got ${fa.length}`);

    return fa;// new Float32Array(vertices);
}
export function generatePlaneIndices(divisions = 10) {
    const indices = [];
    const pointsPerQuad = 4; // number of verticies pushed for each tile in generatePlaneVertices
    const tiles = divisions * divisions; // assumes a square plane with equal divisions in x and z
    for (let t = 0; t < tiles; t++) {
        const i = t * pointsPerQuad;
        const sw = i; // bottom left
        const ne = i + 1; // top right
        const nw = i + 2; // top left
        const se = i + 3; // bottom right
        indices.push(sw, ne, nw); // Triangle 1
        indices.push(sw, se, ne); // Triangle 2
    }
    console.assert(indices.length === tiles * 6, `Expected ${tiles * 6} indices but got ${indices.length}`);
    return new Uint16Array(indices);
}
// Plane geometry of a check board -10 to 10 in X and Z with grey and dark grey squares
export function generateCheckBoardPlane() {
    const vertices = [];
    const size = 10;
    const numSquares = 8;
    const squareSize = (size * 2) / numSquares;

    for (let i = 0; i < numSquares; i++) {
        for (let j = 0; j < numSquares; j++) {
            const x = -size + j * squareSize;
            const z = -size + i * squareSize;
            const color = (i + j) % 2 === 0 ? [0.8, 0.8, 0.8] : [0.2, 0.2, 0.2];

            // Add two triangles for each square
            vertices.push(
                x, 0, z, ...color,   // Bottom left
                x + squareSize, 0, z, ...color,   // Bottom right
                x + squareSize, 0, z + squareSize, ...color,   // Top right
                x, 0, z + squareSize, ...color    // Top left
            );
        }
    }

    return new Float32Array(vertices);
}

// Generate indices for the check board plane
export function generateCheckBoardIndices() {
    const indices = [];
    const numSquares = 8;
    let vertexIndex = 0;

    for (let i = 0; i < numSquares; i++) {
        for (let j = 0; j < numSquares; j++) {
            // Each square is made of 2 triangles
            indices.push(
                vertexIndex, vertexIndex + 1, vertexIndex + 2,
                vertexIndex, vertexIndex + 2, vertexIndex + 3
            );
            vertexIndex += 4; // Move to the next square
        }
    }

    return new Uint16Array(indices);
}

export function create3dPosColorInterleavedVao(gl /* WebGL2RenderingContext */, vertexBuffer, indexBuffer, posAttrib, colorAttrib) {
    const vao = gl.createVertexArray();
    if (!vao) {
        console.error("Failed to create VAO");
        return null;
    }

    gl.bindVertexArray(vao);


    // Interleaved format: XYZ RGB (6 floats per vertex = 24 bytes)
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.vertexAttribPointer(posAttrib, 3, gl.FLOAT, false, 6 * Float32Array.BYTES_PER_ELEMENT, 0);
    gl.enableVertexAttribArray(posAttrib);
    gl.vertexAttribPointer(colorAttrib, 3, gl.FLOAT, false, 6 * Float32Array.BYTES_PER_ELEMENT, 3 * Float32Array.BYTES_PER_ELEMENT);
    gl.enableVertexAttribArray(colorAttrib);
    gl.bindBuffer(gl.ARRAY_BUFFER, null); // clear the binding

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

    gl.bindVertexArray(null); // clear the binding
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null); // clear the binding

    return vao;
}