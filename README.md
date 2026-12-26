# GUT Releases - Orion Drift

## Files
- **GUT-OrionDrift-v3.apk** - Patched Orion Drift with bypass + all cosmetics + max driftium

## Install

1. Uninstall the original Orion Drift
2. Install **GUT-OrionDrift-v3.apk** via SideQuest/ADB
3. Launch Orion Drift

No OBB patcher needed. The mods work through native function patching at runtime.

## What's Included (v3)

### AxPakIntegrity Bypass
- Disables pak signature enforcement
- Corrupts integrity check strings at known binary offsets
- Nulls data pointers to enforcement strings

### All Cosmetics Unlocked
- Patches GetIsItemOwnedLuau native exec to always return true
- Every cosmetic item shows as owned

### Max Driftium (999999)
- Patches GetItemQuantityOwnedLuau and GetItemQuantityById native execs
- Returns 999999 for all item quantity checks
- Driftium (HardCurrency) shows max balance

### How It Works
All mods are applied through the Frida gadget script at runtime when libUnreal.so loads. The script patches ARM64 machine code at known offsets in the native exec functions from the UE5 reflection registrar table. No mod pak files needed.

## Package Info
- Game package: `com.AnotherAxiom.A2`
- Game version: 101077954
