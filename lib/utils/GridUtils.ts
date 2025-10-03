import { GridPosition } from '../service/Models';

export function distance(pos1: GridPosition, pos2: GridPosition): number {
    // Using axial distance formula for hex grids
    const dx = pos1.x - pos2.x;
    const dy = pos1.y - pos2.y;
    const dz = -dx - dy;
    return Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
}