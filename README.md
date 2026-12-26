# GUT Releases - Orion Drift

## GUT-OrionDrift-v9.apk
No-root patched Orion Drift for Meta Quest.

**12 patches applied directly to libUnreal.so:**

### Integrity Bypass (6 patches)
- AxPakIntegrity enforcement string corruption (UTF-16 x4)
- integrity_check / IntegrityCk string corruption (ASCII x2)
- Prevents the pak integrity module from blocking game load

### Cosmetics & Currency (3 patches)
- **GetIsItemOwnedLuau** -> always returns true (all cosmetics unlocked)
- **GetItemQuantityOwnedLuau** -> returns 999999 (max driftium)
- **GetItemQuantityById** -> returns 999999

### Gameplay (3 patches - NEW in v9)
- **SetBoostEconomyEnabledLuau** -> always returns true (boost economy always on)
- **SetItemsRestrictedLuau** -> NOP (items can never be restricted)
- **SetHeartCoreLockedLuau** -> NOP (heart core stays unlocked)

## Install
1. Uninstall original Orion Drift if installed
2. Install GUT-OrionDrift-v9.apk via SideQuest or adb
3. Copy the ORIGINAL OBB (2.59 GB) to `Android/obb/com.AnotherAxiom.A2/`
4. Launch the game

**Important:** Use the ORIGINAL unmodified OBB. Do NOT remove the .sig file.
