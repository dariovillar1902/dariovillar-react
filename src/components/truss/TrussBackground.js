import React, { useContext, useEffect, useRef } from 'react';
import { DarkModeContext } from '../darkModeContext';
import { applyLoad, barStrain, createMesh, stepMesh } from './trussModel';

const SPACING = 56;
const POINTER = { radius: 130, force: 0.6 };
const CLICK = { radius: 200, force: 11 };
const IDLE_LOAD = { radius: 180, force: 6, everyMs: 3000 };
const STRESS_THRESHOLD = 0.06;

const COLORS = {
    light: { bar: 'rgba(14, 26, 43, 0.20)', node: 'rgba(14, 26, 43, 0.38)', stress: '#e0a800' },
    dark: { bar: 'rgba(154, 163, 173, 0.24)', node: 'rgba(154, 163, 173, 0.50)', stress: '#ffc61a' },
    panel: { bar: 'rgba(255, 255, 255, 0.11)', node: 'rgba(255, 255, 255, 0.26)', stress: '#ffc61a' },
};

const draw = (ctx, mesh, colors, width, height) => {
    ctx.clearRect(0, 0, width, height);
    const line = (bar) => {
        const p = mesh.nodes[bar.a];
        const q = mesh.nodes[bar.b];
        ctx.beginPath();
        ctx.moveTo(p.x + p.dx, p.y + p.dy);
        ctx.lineTo(q.x + q.dx, q.y + q.dy);
        ctx.stroke();
    };
    mesh.bars.forEach((bar) => {
        const strain = barStrain(mesh, bar);
        const stressed = strain > STRESS_THRESHOLD;
        ctx.strokeStyle = stressed ? colors.stress : colors.bar;
        ctx.lineWidth = stressed ? Math.min(1 + strain * 10, 2.5) : 1;
        line(bar);
    });
    ctx.fillStyle = colors.node;
    mesh.nodes.forEach((n) => ctx.fillRect(n.x + n.dx - 2, n.y + n.dy - 2, 4, 4));
};

/** `tone='ground'` cubre la página; `tone='panel'` cubre el cartel que lo contiene. */
export const TrussBackground = ({ tone = 'ground' }) => {
    const canvasRef = useRef(null);
    const { darkMode } = useContext(DarkModeContext);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext?.('2d');
        if (!ctx) return undefined;

        const colors = tone === 'panel' ? COLORS.panel : COLORS[darkMode ? 'dark' : 'light'];
        const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        let mesh;
        let width;
        let height;
        let frame;
        let lastIdleLoad = 0;
        let pointer = null;

        const resize = () => {
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            const ratio = window.devicePixelRatio || 1;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            mesh = createMesh(width, height, SPACING);
            draw(ctx, mesh, colors, width, height);
        };

        const loop = (time) => {
            if (pointer) applyLoad(mesh, pointer.x, pointer.y, POINTER.radius, POINTER.force);
            else if (time - lastIdleLoad > IDLE_LOAD.everyMs) {
                lastIdleLoad = time;
                applyLoad(mesh, Math.random() * width, Math.random() * height, IDLE_LOAD.radius, IDLE_LOAD.force);
            }
            stepMesh(mesh);
            draw(ctx, mesh, colors, width, height);
            frame = window.requestAnimationFrame(loop);
        };

        const toLocal = (event) => {
            const rect = canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const near = x > -POINTER.radius && y > -POINTER.radius
                && x < width + POINTER.radius && y < height + POINTER.radius;
            return near ? { x, y } : null;
        };
        const move = (event) => { pointer = toLocal(event); };
        const leave = () => { pointer = null; };
        const press = (event) => {
            const point = toLocal(event);
            if (point) applyLoad(mesh, point.x, point.y, CLICK.radius, CLICK.force);
        };
        const release = (event) => { if (event.pointerType !== 'mouse') leave(); };

        const listeners = [
            ...(still ? [] : [
                [window, 'pointermove', move],
                [window, 'pointerdown', press],
                [window, 'pointerup', release],
                [window, 'pointercancel', leave],
                [document.documentElement, 'pointerleave', leave],
            ]),
        ];
        listeners.forEach(([target, name, handler]) => target.addEventListener(name, handler, { passive: true }));

        // El cartel cambia de tamaño al cargar fuentes y la foto, no solo con la ventana.
        const observer = window.ResizeObserver ? new window.ResizeObserver(resize) : null;
        observer?.observe(canvas);
        resize();
        if (!still) frame = window.requestAnimationFrame(loop);

        return () => {
            window.cancelAnimationFrame(frame);
            observer?.disconnect();
            listeners.forEach(([target, name, handler]) => target.removeEventListener(name, handler));
        };
    }, [darkMode, tone]);

    return <canvas ref={canvasRef} className={`truss truss--${tone}`} aria-hidden='true' />;
};
