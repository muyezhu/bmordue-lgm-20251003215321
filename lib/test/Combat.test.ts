import "mocha";
import { expect } from "chai";
import { Game, Actor, World, ActorState, Terrain, ActorOrders, Weapon, GridPosition } from "../service/Models";
import { applyMovementOrders, applyRulesToActorOrders } from "../service/Rules";
import { distance } from "../utils/GridUtils";
import { hasLineOfSight } from "../utils/LineOfSight";

describe("Combat System", () => {
    let world: World;
    let attacker: Actor;
    let target: Actor;
    let game: Game;

    const defaultWeapon: Weapon = {
        name: "Test Blaster",
        range: 5,
        damage: 10,
        uses: 1,
    };

    beforeEach(() => {
        attacker = {
            id: 1,
            owner: 1,
            pos: { x: 0, y: 0 },
            hp: 100,
            ap: 1,
            state: ActorState.ALIVE,
            weapon: { ...defaultWeapon },
        };

        target = {
            id: 2,
            owner: 2,
            pos: { x: 3, y: 0 },
            hp: 100,
            ap: 1,
            state: ActorState.ALIVE,
            weapon: { ...defaultWeapon },
        };

        world = {
            id: 1,
            actors: [attacker, target],
            terrain: [
                [Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY],
                [Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY],
                [Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY],
                [Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY],
                [Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY, Terrain.EMPTY],
            ],
        };
        
        game = {
            id: 1,
            turn: 1,
            worldId: 1,
            players: [1, 2],
        };
    });

    describe("Line of Sight", () => {
        it("should have line of sight on a clear path", () => {
            const los = hasLineOfSight(world, attacker.pos, target.pos);
            expect(los).to.be.true;
        });

        it("should not have line of sight through blocked terrain", () => {
            world.terrain[1][0] = Terrain.BLOCKED;
            const los = hasLineOfSight(world, attacker.pos, target.pos);
            expect(los).to.be.false;
        });
    });
    
    describe("Distance Calculation", () => {
        it("should correctly calculate the distance between two points", () => {
            const dist = distance(attacker.pos, target.pos);
            expect(dist).to.equal(3);
        });
    });

    describe("Firing Rules", () => {
        it("should deal damage to a target in range and with LOS", async () => {
            const orders: ActorOrders = {
                actor: attacker,
                ordersList: [],
                target: target.pos,
            };

            await applyRulesToActorOrders(game, world, [orders]);

            expect(target.hp).to.equal(90);
            expect(attacker.ap).to.equal(0);
        });

        it("should not deal damage if target is out of range", async () => {
            target.pos = { x: 6, y: 0 }; // Out of range
            const orders: ActorOrders = {
                actor: attacker,
                ordersList: [],
                target: target.pos,
            };

            await applyRulesToActorOrders(game, world, [orders]);

            expect(target.hp).to.equal(100);
        });

        it("should not deal damage if there is no LOS", async () => {
            world.terrain[1][0] = Terrain.BLOCKED;
            const orders: ActorOrders = {
                actor: attacker,
                ordersList: [],
                target: target.pos,
            };

            await applyRulesToActorOrders(game, world, [orders]);

            expect(target.hp).to.equal(100);
        });

        it("should change actor state to DEAD if HP is zero or less", async () => {
            attacker.weapon.damage = 100;
            const orders: ActorOrders = {
                actor: attacker,
                ordersList: [],
                target: target.pos,
            };

            await applyRulesToActorOrders(game, world, [orders]);

            expect(target.hp).to.equal(0);
            expect(target.state).to.equal(ActorState.DEAD);
        });
    });
});