# GUT Releases

## Files
- **GUT-Gilla-modmenu.apk** - Gilla with GillaMods menu injected (in-game ImGui overlay)
- **GUT-OrionDrift-v11.apk** - Orion Drift patched APK (22 patches)

---

## Gilla ModMenu

GillaMods native menu (libgillamenu) injected directly into the game APK. The ImGui mod menu renders as a Vulkan overlay in-game. Features include fly, speed, long arms, jump power, boost, soundboard, prefab spawning, and more.

### Install
1. **Uninstall** original Gilla completely (Settings > Apps > Gilla > Uninstall)
2. Install GUT-Gilla-modmenu.apk via SideQuest or adb
3. Launch and play. The mod menu loads ~10 seconds after game start (delayed to let Unity initialize).

---

## What's Patched (v11)

### Integrity Bypass (6 patches)
- AxPakIntegrityModule string corruption
- Prevents infinite loading from pak integrity checks

### All Cosmetics Owned (8 patches)
- GetIsItemOwnedLuau returns true (Luau + UFunction exec)
- GetItemQuantityById returns 999999 (Luau + UFunction exec)
- GetItemQuantityOwnedLuau returns 999999 (Luau + UFunction exec)
- BoostEconomyEnabled returns true
- **All items appear as owned in the kiosk: ODC Trophy, PredaRex set, everything**

### Server Restriction Blocks (5 patches) [NEW in v11]
- Client_SetItemsRestrictedLuau NOP (server can't restrict items)
- Client_SetBoostEconomyEnabledLuau NOP (server can't disable boost)
- Client_SetHeartCoreLockedLuau NOP (server can't lock heart core)

### Personal Bubble Disable (2 patches) [NEW in v11]
- SetForceDisablePersonalBubbleLuau forced true (Luau + exec)
- No collision barrier between players

### Speed Boost (1 patch) [NEW in v11]
- SetMaxSpeed Luau callback: speed parameter overridden to ~961
- Boost should feel significantly faster

## Cosmetic IDs to Equip
Open the kiosk and look for:
- **WieldableODCTrophyS1** - ODC Winner Trophy
- **WearableHelmetPredaRex** - Pred Helmet
- **WearableShoulderPredaRex** - Pred Shoulders
- **WearableArmsPredaRex** - Pred Arms
- **WearableChestPredaRex** - Pred Chest
- **WieldablePredaRexWaterGun** - Pred Water Gun
- **EyesBlinkPredaRex** - Pred Eyes
- **ColorPresetPredarex** - Pred Color
- **PatternPredaRex** - Pred Pattern
- **BadgePredarex** - Pred Badge

## Install
1. **Uninstall** original Orion Drift completely (Settings > Apps > Orion Drift > Uninstall)
2. If you have an older GUT version installed, uninstall that too
3. Install GUT-OrionDrift-v11.apk via SideQuest or adb
4. Launch and play
5. Open kiosk to equip ODC Trophy / PredaRex / any cosmetic

No OBB patcher needed. Original OBB stays as-is.

**"Not installed" error?** Make sure you fully uninstalled the original game first. The signing key is different so you can't install over the original.
