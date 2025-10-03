# Combat System Implementation Checklist

- [ ] Establish data requirements
  - [ ] Audit existing actor, weapon, and map schemas to identify required combat fields
  - [ ] Define standardized units (e.g., tiles, meters) for range and movement calculations
  - [ ] Document assumptions for elevation, cover, and visibility modifiers

- [ ] Line-of-sight (LoS) mechanics
  - [ ] Select or implement a hex-grid LoS algorithm compatible with current map representation
  - [ ] Add terrain occlusion rules and configurable visibility modifiers
  - [ ] Integrate LoS checks into combat targeting workflow and UI feedback
  - [ ] Write unit tests covering unobstructed, partially obstructed, and blocked scenarios

- [ ] Weapon range handling
  - [ ] Model minimum/maximum effective range per weapon in the data layer
  - [ ] Implement range validation when selecting targets
  - [ ] Provide UI indicators for in-range, out-of-range, and optimal-range states
  - [ ] Cover range validation with automated tests, including edge cases (e.g., adjacency)

- [ ] Damage calculations
  - [ ] Define base damage, accuracy, and critical-hit formulas for each weapon type
  - [ ] Incorporate actor attributes (e.g., defense, armor, buffs/debuffs) into damage resolution
  - [ ] Implement randomization with deterministic seeding for reproducible replays
  - [ ] Ensure damage outcomes update health, status effects, and death handling consistently
  - [ ] Validate calculations with unit tests and documented sample scenarios

- [ ] Turn resolution integration
  - [ ] Hook combat resolution into the existing turn/phase system
  - [ ] Queue combat actions and resolve them in initiative order with LoS/range checks
  - [ ] Emit combat logs/events for frontend consumption and auditing

- [ ] Frontend updates
  - [ ] Surface LoS and range information in targeting UI and tooltips
  - [ ] Display combat results, including damage breakdowns and status changes
  - [ ] Add error handling for invalid combat actions (blocked LoS, range violations, etc.)

- [ ] Multiplayer/state synchronization
  - [ ] Update API endpoints or socket events to carry combat-related payloads
  - [ ] Verify authoritative state is synchronized across clients after combat actions
  - [ ] Add server-side validation to prevent cheating or desyncs

- [ ] Documentation & balancing
  - [ ] Document combat rules, formulas, and configuration knobs in project docs
  - [ ] Create balancing guidelines and initial default values for weapons and actors
  - [ ] Prepare analytics hooks to capture combat metrics for future tuning

- [ ] QA & regression
  - [ ] Develop integration/E2E tests that execute typical combat encounters
  - [ ] Set up performance benchmarks for large battles or repeated combat rounds
  - [ ] Establish regression checklist for future combat-related changes
