# GUT Releases - Orion Drift

## Files
- **GUT-OrionDrift-v6.apk** - Patched game APK (direct binary patches, no Frida)
- **GUT-OD-OBBPatcher.apk** - OBB patcher (injects Every Ending menu + Insnared Cosmetics)

## What's Patched (APK)
- All cosmetics owned (GetIsItemOwnedLuau returns true)
- Max driftium / item quantity (GetItemQuantityOwnedLuau / GetItemQuantityById return 999999)
- Pak integrity strings corrupted (bypass for mod paks)

## What's Patched (OBB)
- Every Ending v1.6.2 hand menu (click left stick to open)
- Insnared Cosmetics mod
- .sig file removed (disables pak signature enforcement)

## Install Order (IMPORTANT)
1. Make sure original Orion Drift is installed (OBB must exist)
2. Install GUT-OD-OBBPatcher.apk, run it, tap PATCH OBB
3. Uninstall original Orion Drift
4. Install GUT-OrionDrift-v6.apk
5. Launch and play

## Every Ending Controls
- Click LEFT thumbstick to open/close menu
- Point with RIGHT hand, press grip or trigger to select
- Tabs: Move, World, Players, Colour, Fun, Tools, Inspect, Extra, Menu
