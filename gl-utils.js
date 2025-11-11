export function createStaticVertexBuffer(gl /* WebGL2RenderingContext */, data /* ArrayBuffer */) {
    const buffer = gl.createBuffer();
    if (!buffer) {
        console.error("Failed to create vertex buffer");
        return null;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, null); // clear the binding
    return buffer;
}

export function createStaticIndexBuffer(gl /* WebGL2RenderingContext */, data /* ArrayBuffer */) {
    const buffer = gl.createBuffer();
    if (!buffer) {
        console.error("Failed to create index buffer");
        return null;
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null); // clear the binding
    return buffer;
}

export function createProgram(gl /* WebGL2RenderingContext */, vertexShaderSource /* string */, fragmentShaderSource /* string */) {
    const vertexShader = gl.createShader(gl.VERTEX_SHADER);
    const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    const program = gl.createProgram();

    if (!vertexShader || !fragmentShader || !program) {
        console.error("Failed to create shaders or program");
        return null;
    }

    gl.shaderSource(vertexShader, vertexShaderSource);
    gl.compileShader(vertexShader);
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
        console.error("Vertex shader compilation failed:", gl.getShaderInfoLog(vertexShader));
        return null;
    }

    gl.shaderSource(fragmentShader, fragmentShaderSource);
    gl.compileShader(fragmentShader);
    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
        console.error("Fragment shader compilation failed:", gl.getShaderInfoLog(fragmentShader));
        return null;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("Shader program linking failed:", gl.getProgramInfoLog(program));
        return null;
    }
    return program;
}

export function getContext(canvas /* HTMLCanvasElement */) /* WebGL2RenderingContext */ {
    const gl = canvas.getContext("webgl2");
    if (!gl) {
        console.error("Failed to get WebGL2 context");
        return null;
    }
    return gl;
}

export function getRandomInRange(min, max) {
    return Math.random() * (max - min) + min;
}
