// Simulación de un reticulado: cada nudo es un resorte hacia su posición de diseño,
// acoplado con sus vecinos para que una carga se propague como una onda.
// Los nudos se actualizan en el lugar: corre en cada cuadro y no conviene asignar memoria.
const STIFFNESS = 0.02;
const COUPLING = 0.16;
const DAMPING = 0.92;

export const createMesh = (width, height, spacing) => {
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    const nodes = Array.from({ length: cols * rows }, (_, i) => ({
        x: (i % cols) * spacing,
        y: Math.floor(i / cols) * spacing,
        dx: 0, dy: 0, vx: 0, vy: 0,
        neighbors: [],
    }));
    const bars = [];
    const addBar = (a, b) => {
        bars.push({ a, b, length: Math.hypot(nodes[b].x - nodes[a].x, nodes[b].y - nodes[a].y) });
    };
    nodes.forEach((node, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        if (col < cols - 1) { addBar(i, i + 1); node.neighbors.push(i + 1); nodes[i + 1].neighbors.push(i); }
        if (row < rows - 1) { addBar(i, i + cols); node.neighbors.push(i + cols); nodes[i + cols].neighbors.push(i); }
        // Diagonales alternadas, como en una viga reticulada.
        if (col < cols - 1 && row < rows - 1) {
            if ((col + row) % 2 === 0) addBar(i, i + cols + 1);
            else addBar(i + 1, i + cols);
        }
    });
    return { cols, rows, nodes, bars };
};

/** Empuja los nudos dentro de `radius` alejándolos del punto de carga. */
export const applyLoad = (mesh, x, y, radius, force) => {
    mesh.nodes.forEach((node) => {
        const ox = node.x + node.dx - x;
        const oy = node.y + node.dy - y;
        const distance = Math.hypot(ox, oy);
        if (distance === 0 || distance > radius) return;
        const push = force * (1 - distance / radius);
        node.vx += (ox / distance) * push;
        node.vy += (oy / distance) * push;
    });
};

export const stepMesh = (mesh) => {
    const { nodes } = mesh;
    nodes.forEach((node) => {
        let sumX = 0;
        let sumY = 0;
        node.neighbors.forEach((n) => { sumX += nodes[n].dx; sumY += nodes[n].dy; });
        const count = node.neighbors.length || 1;
        node.vx = (node.vx - STIFFNESS * node.dx + COUPLING * (sumX / count - node.dx)) * DAMPING;
        node.vy = (node.vy - STIFFNESS * node.dy + COUPLING * (sumY / count - node.dy)) * DAMPING;
    });
    nodes.forEach((node) => { node.dx += node.vx; node.dy += node.vy; });
};

/** Deformación relativa de una barra: 0 en reposo. */
export const barStrain = (mesh, { a, b, length }) => {
    const p = mesh.nodes[a];
    const q = mesh.nodes[b];
    return Math.abs(Math.hypot(q.x + q.dx - p.x - p.dx, q.y + q.dy - p.y - p.dy) - length) / length;
};
