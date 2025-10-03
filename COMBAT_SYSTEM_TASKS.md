# Combat System Implementation Tasks

## Overview
Implement a comprehensive combat system for the turn-based strategy game, including line-of-sight calculations, weapon ranges, damage mechanics, and combat resolution.

## Phase 1: Core Combat Data Models
### Actor Combat Properties
- [ ] Add health/hit points property to Actor model
- [ ] Add max health property to Actor model
- [ ] Add armor/defense value to Actor model
- [ ] Add attack/damage value to Actor model
- [ ] Add weapon type property to Actor model
- [ ] Add combat state enum (idle, attacking, defending, stunned, etc.)
- [ ] Update ActorState enum to include wounded states

### Weapon System
- [ ] Create Weapon interface with properties:
  - [ ] Weapon ID and name
  - [ ] Damage range (min/max)
  - [ ] Attack range (in hex tiles)
  - [ ] Accuracy modifier
  - [ ] Ammunition count (if applicable)
  - [ ] Attack cost (action points/time units)
  - [ ] Special properties (area effect, piercing, etc.)
- [ ] Create WeaponType enum (melee, ranged, explosive, etc.)
- [ ] Create default weapon configurations
- [ ] Add weapon inventory to Actor model

### Combat Orders
- [ ] Extend ActorOrders to include combat actions
- [ ] Create AttackOrder interface with target selection
- [ ] Add defend/overwatch order types
- [ ] Create reaction/opportunity attack orders

## Phase 2: Line of Sight & Targeting
### Hexagonal Line of Sight
- [ ] Convert existing square grid LOS to hexagonal coordinates
- [ ] Implement Hex-based line drawing using Hex.linedraw()
- [ ] Create visibility check between two hex positions
- [ ] Handle partial cover detection
- [ ] Implement elevation/height considerations

### Target Acquisition
- [ ] Create function to find all visible enemies for an actor
- [ ] Implement target prioritization logic
- [ ] Add range checking using hex distance calculations
- [ ] Create valid target filtering (alive, visible, in range)
- [ ] Implement area-of-effect target selection

### Fog of War Integration
- [ ] Update visibility system to work per-player
- [ ] Hide enemy health/status from non-visible actors
- [ ] Implement last-known-position tracking
- [ ] Add vision range limits per actor

## Phase 3: Combat Mechanics
### Damage Calculation
- [ ] Implement base damage calculation
- [ ] Add accuracy/hit chance calculation
- [ ] Create critical hit system
- [ ] Implement armor penetration mechanics
- [ ] Add damage type system (physical, energy, etc.)
- [ ] Create damage reduction based on armor
- [ ] Implement range-based damage falloff

### Combat Resolution
- [ ] Create combat resolver in Rules.ts
- [ ] Implement attack resolution during turn processing
- [ ] Add simultaneous combat resolution
- [ ] Handle counter-attacks/reactions
- [ ] Implement death and removal of actors
- [ ] Create combat event logging

### Status Effects
- [ ] Create StatusEffect interface
- [ ] Implement common effects (stunned, burning, poisoned)
- [ ] Add effect duration tracking
- [ ] Create effect application and removal logic
- [ ] Implement effect stacking rules

## Phase 4: Advanced Combat Features
### Cover System
- [ ] Detect cover between attacker and target
- [ ] Implement partial vs full cover
- [ ] Add cover bonuses to defense
- [ ] Create destructible cover mechanics
- [ ] Add flanking bonuses

### Overwatch/Reaction System
- [ ] Implement overwatch stance
- [ ] Create reaction fire triggers
- [ ] Add interrupt action system
- [ ] Implement opportunity attacks
- [ ] Create suppression mechanics

### Special Abilities
- [ ] Create ability system framework
- [ ] Implement cooldown tracking
- [ ] Add area attacks (grenades, explosives)
- [ ] Create healing/support abilities
- [ ] Implement buff/debuff abilities

## Phase 5: Combat UI & Feedback
### Frontend Combat Display
- [ ] Display actor health bars
- [ ] Show weapon range indicators
- [ ] Implement attack preview (chance to hit, expected damage)
- [ ] Create combat animation system
- [ ] Add damage number popups
- [ ] Show line-of-sight indicators

### Combat Controls
- [ ] Implement target selection UI
- [ ] Create attack mode toggle
- [ ] Add weapon switching interface
- [ ] Implement ability selection menu
- [ ] Create combat order confirmation

### Combat Feedback
- [ ] Create combat log/history
- [ ] Implement sound effects for combat
- [ ] Add visual effects for hits/misses
- [ ] Create death animations
- [ ] Implement screen shake for explosions

## Phase 6: Balance & Testing
### Unit Testing
- [ ] Write tests for damage calculations
- [ ] Test line-of-sight algorithms
- [ ] Verify weapon range calculations
- [ ] Test combat order processing
- [ ] Validate status effect application

### Integration Testing
- [ ] Test full combat scenarios
- [ ] Verify turn-based combat flow
- [ ] Test multiplayer combat synchronization
- [ ] Validate fog of war in combat
- [ ] Test edge cases (friendly fire, self-damage)

### Balance Testing
- [ ] Create combat simulation tools
- [ ] Test weapon balance
- [ ] Verify time-to-kill metrics
- [ ] Balance armor vs damage values
- [ ] Tune accuracy and critical chances

## Phase 7: API & Network Updates
### API Endpoints
- [ ] Update turn submission to include combat orders
- [ ] Extend TurnResult to include combat events
- [ ] Add combat statistics endpoints
- [ ] Create combat replay data structure

### Real-time Updates
- [ ] Implement combat event streaming
- [ ] Add combat notification system
- [ ] Create spectator combat view
- [ ] Implement combat highlights

## Technical Debt & Refactoring
- [ ] Refactor applyFiringRules() to use new combat system
- [ ] Update actor placement to consider combat balance
- [ ] Optimize visibility calculations for performance
- [ ] Implement combat action validation
- [ ] Add combat-related error handling

## Documentation
- [ ] Document combat formulas
- [ ] Create weapon statistics reference
- [ ] Write combat system user guide
- [ ] Document API changes for combat
- [ ] Create combat balance guidelines

## Dependencies
- Current hex grid system (lib/Hex.ts)
- Visibility system (lib/service/Visibility.ts)
- Turn processing system (lib/service/Rules.ts)
- Actor/World models (lib/service/Models.ts)
- Game state management (lib/service/Store.ts)

## Notes
- Priority should be given to core mechanics (Phases 1-3) before UI and advanced features
- Each phase should be fully tested before moving to the next
- Consider backward compatibility with existing game saves
- Performance impact of LOS calculations needs monitoring
- Combat system should support future expansion (new weapon types, abilities)