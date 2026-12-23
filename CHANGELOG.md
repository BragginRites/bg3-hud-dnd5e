## [0.8.1] - 2026-10-19

Requires **bg3-hud-core 0.8.1**.

### Added
- **GM control**: Kill, Full Heal, and the rest buttons can each be hidden from players.
- **Less on screen**: The Advantage/Disadvantage buttons and the Heroic Inspiration button can be turned off in Display Settings.

### Fixed
- **Route prefix**: The HUD loads on servers that use a route prefix or suffix.
- **Wild shape and polymorph**: Needs core 0.8.1; the HUD now follows the new form and the revert.

### Changed
- **Internal cleanup**: Lined up with bg3-hud-core's latest internal cleanup pass and added more automated tests. Passives, item sorting, CPR actions, and weapon sets all work exactly as before.

## [0.8.0] - 2026-10-16

Requires **bg3-hud-core 0.8.0**.

### Changed
- **D&D 5 and D&D 6**: This update loads on both. Foundry 13 with D&D 5 is unchanged. D&D 6 needs Foundry 14.
- **Area spells**: On D&D 6, an emanation stays on the caster, and a ring hits the band rather than the middle. On D&D 5, those blasts still place where you click.
- **Midi-QoL and CPR**: On Foundry 14, and on D&D 6, CPR and the Midi bonus/reaction filter stay greyed out. Saved choices are kept.
- **Advantage and disadvantage**: On D&D 5, including Foundry 14, the buttons still apply to the next roll when Midi-QoL is on. A skill, save, or attack uses the actor who is rolling, not only a Midi workflow. On D&D 6 that setting stays off.
- **Internal only**: Switched to `BG3HUD_API.getActiveAdapter()` for reading the active adapter, matching core's closure of the `ui.BG3HOTBAR.registry` seam. No player-facing change.

## [0.7.1] - 2026-10-05

Requires **bg3-hud-core 0.7.1**.

### Fixed
- **Item hover cards**: Hovering an item shows the same card as before, with the picture the same size as D&D's own tooltip. Other modules can no longer restyle that card.

## [0.7.0] - 2026-10-05

Requires **bg3-hud-core 0.7.0**.

### Changed
- **D&D 5 only**: This update runs on D&D 5. It will not load on a future D&D 6.
- **During play**: Spell slots, passives, the portrait, and advantage update the part that changed. The bar does not rebuild. Spell slots update as soon as you spend one, without selecting another token ([#15](https://github.com/BragginRites/bg3-hud-dnd5e/issues/15)).
- **Area spells**: With Target Select on, a blast places with one click. With it off, Foundry places the template as before.
- **NPC passives**: An NPC shows every passive until you save a shorter list. Player characters still start with none until you pick.
- **Weapons**: Weapon sets take what the creature is holding. Auto-fill will not pull an ability you already placed off the bar.

## [0.6.0] - 2026-08-25

Requires **bg3-hud-core 0.6.0**.

Companion update for D&D 5e: player Display settings, rest buttons, targeting fixes, and hotbar reliability with modern D&D 5e spell prep.

### Added
- **Short Rest / Long Rest buttons**: Rest is split into two buttons again (campfire / tent), matching the older hotbar. The choose-rest dialog is still available elsewhere, but these buttons go straight to short or long rest.

### Fixed
- **Players can open the Display menu**: Players can set their own Display preferences (item names, uses, health overlay, portrait source, HP controls). Each player's choices apply only to their view.
- **Spells already on the bar**: Spells that were already placed before this update work when you click them again. You should not need to clear and refill the hotbar.
- **Prepare / unprepare**: Preparing a spell adds it to the bar; unpreparing removes it. Works with the current D&D 5e prepared-spell rules.
- **Innate / limited-use spells**: Spells with their own uses are no longer grayed out just because you have no spell slots left.
- **Starry Form / multi-activity self use**: Target selector no longer blocks resource consumption on multi-activity items that include self-consume activities.
- **Activity targeting**: Non-self activities on the hotbar ask for targets when they should.
- **Invalid-target messages**: Rejected targets show a clear message instead of a raw code.
- **Startup settings migration**: An older CPR settings migration no longer errors when the world is still loading.
- **pt-BR**: Inspiration strings and Midi-QoL setting copy updates (thanks Kharmans).

### Changed
- **Hide Death Saves builds suspense**: With this GM setting on, players see the skull and their death-save rolls go privately to the GM, while the GM still sees the success/failure pips. The setting is GM-only and no longer appears in a player's Display menu.
- **Advantage and CPR rails**: Advantage buttons and CPR actions sit in their own side panels in a consistent order (CPR beside Advantage).
- **Quieter console**: Routine messages stay hidden unless Debug Logging is on in Core.
- **Under-the-hood cleanup**: D&D-specific hotbar rules (spell prep, slot updates, player-character detection) live in this module so other systems are not affected.


## [0.4.1] - 2026-07-13

Requires **bg3-hud-core 0.4.3**.

### Changed
- **Foundry v14 ready**: Verified and working on Foundry v14, and still fully supported on v13.

## [0.4.0] - 2026-05-23

Requires **bg3-hud-core 0.4.0**.

### Added
- **Heroic Inspiration button**: Player characters get a Heroic Inspiration toggle in the advantage/disadvantage column, sitting between ADV and DIS.
- **Bonus & reaction filter sync**: When using Midi-QoL, spending a bonus action or reaction can automatically grey out the matching filter button (same as if you right-clicked it). On by default — see Third-Party → Midi-QoL settings. You will need Midi-QoL's **Enforce Reactions** and **Enforce Bonus Actions** set to **All actors: prompt if used** under Workflow Settings → Reactions.
- **Smarter auto-populate defaults**: New worlds start with NPC auto-populate turned on — weapons and features on the first grid, spells on the second, potions and scrolls on the third.

### Changed
- **Advantage/disadvantage always visible**: ADV and DIS buttons are always shown as on-table reminders. The Midi-QoL setting now only controls whether they affect rolls (off by default), not whether you see them, so Heroic Inspiration stays put even without Midi-QoL integration.
- **Rest and End Turn buttons**: Icons only. Hover for the tooltip, no text label on the buttons.
- **CPR actions on the hotbar**: CPR generic actions (Dash, Dodge, etc.) are no longer blocked from being dragged onto the hotbar. A separate setting lets you include them in auto-populate if you want; by default they stay in quick access and the CPR actions button instead.
- **NPC advantage button sizing**: On NPCs without Heroic Inspiration, the ADV and DIS buttons now match the height of the CPR actions column beside them.

### Fixed
- **Portrait damage overlay on token swap**: Switching tokens no longer leaves the red damage overlay shaped like the previous token's portrait.
- **CPR actions filling the main hotbar**: Generic CPR actions should no longer sneak into the main hotbar grids during auto-populate unless you have opted in.

## [0.3.0] - 2026-04-28

### Changed
- Keeps pace with core 0.3.0: passive choices, portrait (token vs art), and your advantage/disadvantage HUD buttons still update correctly when those change — same flow, internals lined up with the shared HUD codebase.
- **Rest Button Sizing**: Rest action button now sizes to its content instead of using fixed width/height dimensions.
- **Death Saves Visibility Scope**: "Hide Death Saves UI" now uses a world-level setting so the GM controls this behaviour for all users.
- **Group Actor Compatibility Setting**: Added a new world setting to ignore D&D 5e `group` actor types during HUD compatibility checks (enabled by default).

## [Branch Update: feature/minor-polish] - 2026-04-28

### Changed
- Branch update commit for `feature/minor-polish` to capture current in-progress module changes.

## [0.2.7] - 2026-04-25

### Added
- **Português (Brasil) Translation**: Added full localization support for Brazilian Portuguese, thanks to **Kharmans**.

### Fixed
- **Manifest URLs**: Updated manifest and download URLs in `module.json` to ensure correct update path for users.

## [0.2.6] - 2026-04-24

### Changed
- **Info Panel Redesign**: Complete overhaul of the character info panel with a minimalist, at-a-glance layout.
  - Replaced ability labels with static score columns and d20 modifier overlays.
  - Simplified skills grid into a 3-column layout.
  - Proficiency indicators using color-coded d20 icons with black outlines for readability.
- **UI Localization**: Updated localization for settings, context menus, and tooltips, and others.

## [0.2.5] - 2026-04-22

### Added
- **Simplified Saves**: Refactored the saves column to show one row per ability.
  - **Left-click**: Rolls an Ability Check.
  - **Right-click**: Rolls a Saving Throw.
- **Proficiency Borders**: Swapped proficiency icons for colored borders (Blue=Proficient, Gold=Expertise, Silver=Jack of all Trades).
- **Ability Scores**: Added display of raw ability scores alongside modifiers.

### Fixed
- **Object Object Bug**: Fixed saving throw modifiers displaying as `[object Object]` in DnD5e v5+.
- **UX Polish**: Removed redundant highlighting of the save row when an ability is selected in the middle column.
- **Saving Throw Accuracy**: Switched to using system-provided save values to correctly account for all bonuses (magic items, class features, etc.).

## [0.2.4] - 2026-01-28

### Fixed
- **Target Selector Min Targets**: Fixed spells like Bless requiring all targets instead of allowing "up to X". D&D5e spells say "up to X targets" so minTargets is now 1 instead of the count. (Core Issue #23)

## [0.2.3] - 2026-01-28

### Changed
- **Dependency Update**: Updated core dependency to version 0.2.3, which includes:
  - Fix for "Hide When BG3 HUD Visible" setting not working correctly (Issue #8).
- **Discord Link Updated**: Updated community Discord invite link.

### Fixed
- **Innate Spell Depletion**: Fixed innate spells granted by features (e.g., racial spellcasting) being incorrectly greyed out when the actor has no spell slots. Innate/at-will/pact magic spells now check their own uses instead of spell slot availability. (Issue #16)
- **Weapon Sets 2 & 3 Auto-Equip**: Fixed weapon sets 2 and 3 not auto-equipping/unequipping items when switching sets. The issue was that the switch logic was reading stale data from construction time instead of current cell data. (Issue #24)

## [0.2.2] - 2026-01-14

### Added
- **Show HP Control Buttons Setting**: New option in Display Settings to toggle visibility of the kill (skull) and heal (heart) buttons on the portrait. The HP input field remains visible when disabled. (Issue #21)

### Fixed
- **Portrait Alignment**: Fixed portrait position to properly align with the bottom of the hotbar.

## [0.2.0] - 2026-01-05

### Fixed
- **Melee Weapon Range**: Fixed melee weapons not showing range indicator. Now correctly uses `reach` value or defaults to 5ft for melee action types.
- **Touch Spell Range**: Touch range now returns 1 grid square instead of feet.

## [0.1.11] - 2026-01-05

### Fixed
- **Target Selector Range**: Fixed touch range returning feet (5) instead of grid squares (1). Reach bonuses now also correctly convert to grid squares.

## [0.1.10] - 2026-01-04

### Added
- **Portrait Scaling**: Implemented `getPortraitScale()` override to support "Scale with Token" option. Portrait container now resizes based on token scale, expanding upward and leftward.
- **Tooltip Blacklist**: Adapter now passes `tooltipClassBlacklist` config to core, filtering out D&D 5e tooltip classes without hardcoding in core.
- **Animated Portrait Support**: Uses core's `_createMediaElement()` for WEBM/MP4 animated token support. Health overlay bend mask skipped for video (incompatible technique).

### Changed
- **CPR Actions Menu**: Moved CPR Actions selector inside the Third Party Modules submenu as a button, reducing top-level settings clutter.
- **Third Party Menu**: Third Party Modules submenu now builds sections dynamically based on installed modules (CPR, Midi-QoL). Only shows if at least one module is present (#11).

## [0.1.9] - 2025-12-25

> 🎄 **Merry Christmas and Happy Holidays!** 🎄

### Changed
- **Discord Link Updated**: Updated community Discord invite link.

### Fixed
- **Passive Features Reset**: Fixed issue where passive feature selections were reset when placing tokens (Issue #9):
  - **Linked actors**: Auto-populate now checks if passives are already configured before overwriting.
  - **Unlinked tokens**: Added "Save for all tokens of this type" toggle in passives dialog. When enabled, saves item IDs to the base actor so future tokens inherit those passives with correctly translated UUIDs.

### Added
- **Spell Slot Grouping**: Spell level filters (I-IX, Pact) are now grouped under an expandable "Spell Slots" button to reduce filter bar clutter. Cantrips remain standalone.

## [0.1.8] - 2025-12-21
### Changed
- **Dialog Synchronization**: All dialogs are now synchronized to use consistent `DialogV2` styling and behavior (Issue #11).
- **Manifest Updates**: Updated manifest URL to point to `latest` release for easier updates (Issue #10).

## [0.1.7] - 2025-12-20
### Changed
- **DialogV2 Migration**: Updated dialogs to use core's new `DialogV2`-based utilities for consistent Foundry V13 styling:
  - Passives selection dialog now uses `showSelectionDialog()`.
  - CPR Actions selection dialog now uses `showSelectionDialog()` with max selections support.
  - Auto-populate configuration dialog now uses `showAutoPopulateConfigDialog()`.

## [0.1.6] - 2025-12-19
### Fixed
- **Pact Slots Filter**: Fixed issue where the Pact Magic filter button would not appear in the filter list even when the actor had Pact Magic spells.

## [0.1.5] - 2025-12-19
### Fixed
- **Monster Spell Auto-Populate**: Fixed issue where spells from monsters (MM 2024 and earlier) would not appear in the spell grid on token creation. CPR auto-populate now runs after all grids are populated via core's `onTokenCreationComplete` hook, preventing race conditions with state saving.

## [0.1.4] - 2025-12-17
### Added
- **Activity Drag-and-Drop**: Added full support for dragging individual D&D 5e activities (e.g. "Throw" vs "Melee" attack) onto the hotbar.
- **Auto-Populate Activities**: New option "Include Individual Activities" in Auto-Populate configuration. When enabled, items with multiple activities will populate each activity as a separate cell entry.

## [0.1.3] - 2025-12-17
### Added
- **Prepared Spell Filtering**: Separate settings for Players (default: on) and NPCs (default: off) to filter spell containers to only show prepared spells. At-will, innate, and pact magic spells are always included.

### Changed
- **Macro Support**: Removed redundant macro handling - now delegated to core for system-agnostic execution.

## [0.1.2] - 2025-12-16
### Changed
- **Consistency Update**: Changelog added for consistency with the new modular architecture.

## [0.1.1] - 2025-12-15
### Added
- Initial modular release of `bg3-hud-dnd5e`.
- Provides the D&D 5e system adapter for the BG3 Inspired HUD.
- Requires `bg3-hud-core` to function.
