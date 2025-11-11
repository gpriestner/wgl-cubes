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
    -10.0, 0.0, -10.0, 0.2, 0.2, 0.2,   // 01
    -10.0, 0.0, 10.0, 0.2, 0.2, 0.2,    // 02
    10.0, 0.0, 10.0, 0.2, 0.2, 0.2,     // 03
    10.0, 0.0, -10.0, 0.2, 0.2, 0.2,    // 04
]);

export const TABLE_INDICES = new Uint16Array([
    0, 1, 2, 0, 2, 3,       // top
]);

export function create3dPosColorInterleavedVao(gl /* WebGL2RenderingContext */, vertexBuffer, indexBuffer, posAttrib, colorAttrib) {
    const vao = gl.createVertexArray();
    if (!vao) {
        console.error("Failed to create VAO");
        return null;
    }

    gl.bindVertexArray(vao);

    gl.enableVertexAttribArray(posAttrib);
    gl.enableVertexAttribArray(colorAttrib);

    // Interleaved format: XYZ RGB (6 floats per vertex = 24 bytes)
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.vertexAttribPointer(posAttrib, 3, gl.FLOAT, false, 6 * Float32Array.BYTES_PER_ELEMENT, 0);
    gl.vertexAttribPointer(colorAttrib, 3, gl.FLOAT, false, 6 * Float32Array.BYTES_PER_ELEMENT, 3 * Float32Array.BYTES_PER_ELEMENT);
    gl.bindBuffer(gl.ARRAY_BUFFER, null); // clear the binding

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

    gl.bindVertexArray(null); // clear the binding

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null); // clear the binding

    return vao;
}