# GUT Releases - Orion Drift

## Files
- **GUT-OrionDrift-v6.apk** - Patched game APK (direct binary patches)
- **GUT-OD-OBBPatcher.apk** - OBB patcher (removes .sig for integrity bypass)

## What's Patched (APK)
- All cosmetics owned (GetIsItemOwnedLuau returns true)
- Max driftium / item quantity (GetItemQuantityOwnedLuau / GetItemQuantityById return 999999)
- Pak integrity strings corrupted (bypass for mod paks)

## What's Patched (OBB)
- .sig file removed (disables pak signature enforcement)
- Spectator/Replays/Documentation folders stripped (saves space)

## Install Order (IMPORTANT)
1. Make sure original Orion Drift is installed (OBB must exist)
2. Install GUT-OD-OBBPatcher.apk, run it, tap PATCH OBB
3. Uninstall original Orion Drift
4. Install GUT-OrionDrift-v6.apk
5. Launch and play - all cosmetics and driftium should be unlocked

## Notes
- Every Ending / MeiMei menu mods removed - they were built for game version 96906324 and cause black screen on current version 101077954
- The mod authors need to rebuild them for the new version
- Native patches handle all cosmetic unlocking without mod paks
