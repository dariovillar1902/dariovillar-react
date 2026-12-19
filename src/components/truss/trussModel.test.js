import { createMesh, stepMesh, applyLoad, barStrain } from './trussModel';

test('arma nudos y barras que cubren el área pedida', () => {
    const mesh = createMesh(200, 100, 50);
    expect(mesh.nodes.length).toBe(mesh.cols * mesh.rows);
    expect(mesh.nodes[mesh.nodes.length - 1].x).toBeGreaterThanOrEqual(200);
    expect(mesh.bars.every(({ a, b }) => mesh.nodes[a] && mesh.nodes[b])).toBe(true);
});

test('en reposo las barras no tienen deformación', () => {
    const mesh = createMesh(200, 100, 50);
    stepMesh(mesh);
    expect(Math.max(...mesh.bars.map((bar) => barStrain(mesh, bar)))).toBeCloseTo(0);
});

test('una carga deforma las barras cercanas y la estructura vuelve al reposo', () => {
    const mesh = createMesh(300, 300, 50);
    applyLoad(mesh, 160, 160, 120, 12);
    stepMesh(mesh);
    const worst = () => Math.max(...mesh.bars.map((bar) => barStrain(mesh, bar)));
    expect(worst()).toBeGreaterThan(0.02);
    for (let i = 0; i < 600; i++) stepMesh(mesh);
    expect(worst()).toBeLessThan(0.005);
});
