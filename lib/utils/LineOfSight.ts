import { GridPosition, Terrain, World } from '../service/Models';
import { distance } from './GridUtils';

// Using axial coordinates for the hex grid calculations
function axialToCube(pos: GridPosition) {
    const q = pos.x;
    const r = pos.y;
    return { q, r, s: -q - r };
}

function cubeToAxial(cube: { q: number; r: number; s: number }) {
    return { x: cube.q, y: cube.r };
}

function cubeLerp(a: { q: number; r: number; s: number }, b: { q: number; r: number; s: number }, t: number) {
    return {
        q: a.q + (b.q - a.q) * t,
        r: a.r + (b.r - a.r) * t,
        s: a.s + (b.s - a.s) * t,
    };
}

function cubeRound(cube: { q: number; r: number; s: number }) {
    let q = Math.round(cube.q);
    let r = Math.round(cube.r);
    let s = Math.round(cube.s);

    const qDiff = Math.abs(q - cube.q);
    const rDiff = Math.abs(r - cube.r);
    const sDiff = Math.abs(s - cube.s);

    if (qDiff > rDiff && qDiff > sDiff) {
        q = -r - s;
    } else if (rDiff > sDiff) {
        r = -q - s;
    } else {
        s = -q - r;
    }

    return { q, r, s };
}

export function hasLineOfSight(world: World, start: GridPosition, end: GridPosition): boolean {
    const dist = distance(start, end);
    if (dist === 0) {
        return true;
    }

    const startCube = axialToCube(start);
    const endCube = axialToCube(end);

    for (let i = 1; i < dist; i++) {
        const pointCube = cubeRound(cubeLerp(startCube, endCube, i / dist));
        const pointAxial = cubeToAxial(pointCube);

        if (
            pointAxial.x < 0 ||
            pointAxial.y < 0 ||
            pointAxial.x >= world.terrain.length ||
            pointAxial.y >= world.terrain[pointAxial.x].length
        ) {
            // Out of bounds, counts as blocked
            return false;
        }

        if (world.terrain[pointAxial.x][pointAxial.y] === Terrain.BLOCKED) {
            return false;
        }
    }

    return true;
}