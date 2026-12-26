# GUT Releases - Orion Drift

## Files
- **GUT-OrionDrift-v10.apk** - Patched game APK (14 patches)

## What's Patched (v10)

### Integrity Bypass (6 patches)
- AxPakIntegrityModule string corruption (UTF-16 and ASCII)
- Prevents infinite loading from pak integrity checks

### Ownership/Quantity (7 patches)
- GetIsItemOwnedLuau returns true (Luau callback + UFunction exec)
- GetItemQuantityById returns 999999 (Luau callback + UFunction exec)
- GetItemQuantityOwnedLuau returns 999999 (Luau callback + UFunction exec)
- BoostEconomyEnabled returns true

### v10 Fixes (vs v9)
- FIXED: Removed patch that accidentally broke SetItemQuantityById (inventory population)
- ADDED: UFunction exec thunk patches for Blueprint kiosk callers
- ADDED: GetItemQuantityOwnedLuau Luau callback patch (was missing)

## Install
1. Uninstall original Orion Drift
2. Install GUT-OrionDrift-v10.apk
3. Launch and play

No OBB patcher needed. Original OBB stays as-is.
