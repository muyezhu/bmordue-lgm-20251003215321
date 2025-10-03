# Combat System Implementation Tasks

This document outlines the tasks required to implement the combat system feature.

## 1. Data Model Enhancements

- [ ] **Update `Actor` Model:**
  - In `lib/service/Models.ts`, add the following attributes to the `Actor` interface:
    - `hp`: `number` - a value for hit points.
    - `ap`: `number` - a value for action points.
    - `weapon`: `Weapon` - the equipped weapon.
- [ ] **Create `Weapon` Model:**
  - In `lib/service/Models.ts`, create a new `Weapon` interface with the following attributes:
    - `name`: `string` - the name of the weapon.
    - `range`: `number` - the maximum range of the weapon.
    - `damage`: `number` - the amount of damage the weapon deals.
    - `uses`: `number` - the number of times the weapon can be used per turn.
- [ ] **Update `ActorOrders` Model:**
  - In `lib/service/Models.ts`, modify the `ActorOrders` interface to include a `target` attribute:
    - `target?`: `GridPosition` - the coordinates of the target for a firing order.

## 2. Combat Logic Implementation

- [ ] **Implement Line-of-Sight (LOS) Algorithm:**
  - In a new file `lib/utils/LineOfSight.ts`, implement a function to check for a clear line of sight between two grid positions.
  - The function should take the `World`'s terrain as input and return `true` if the path is clear of `BLOCKED` terrain.
- [ ] **Implement Distance Calculation:**
  - In `lib/utils/GridUtils.ts`, create a function to calculate the distance between two `GridPosition` points.
- [ ] **Update `applyFiringRules` in `Rules.ts`:**
  - Replace the placeholder logic in `applyFiringRules` with the following:
    - For each actor with a firing order:
      - Check if the actor has a `target` in their orders.
      - Use the new LOS algorithm to check for a clear line of sight to the target.
      - Use the new distance calculation to ensure the target is within the `weapon.range`.
      - If both checks pass, calculate and apply damage to the target's `hp`.
      - Update the target's `state` to `DEAD` if `hp` is 0 or less.

## 3. Order Handling

- [ ] **Update `GameService.ts` to handle firing orders:**
  - Modify `validateRequestOrders` to accept a `target` in the orders and include it in the `ActorOrders` object.
- [ ] **Update `GameController.ts`:**
  - Ensure that the `postOrders` endpoint can receive and process the new firing order format from the client.

## 4. Testing

- [ ] **Create Unit Tests for Combat Logic:**
  - In the `lib/test` directory, create a new test file for the combat system.
  - Write tests for:
    - Line-of-sight with and without obstructions.
    - Weapon range checks (in and out of range).
    - Damage calculation and application.
    - Actor state changes (e.g., from `ALIVE` to `DEAD`).

## 5. Documentation

- [ ] **Update `README.md` or other relevant documentation:**
  - Document the new combat system mechanics and how to use them.
  - Explain the new data models and order formats.