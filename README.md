# GUT Releases - Orion Drift

## Files
- **GUT-OrionDrift-v9.apk** - Patched game APK (12 binary patches)
- **GUT-OBBPatcher-v3.apk** - OBB patcher (injects InsCosmetics into OBB)

## Install Steps
1. Uninstall the original Orion Drift
2. Install **GUT-OrionDrift-v9.apk**
3. Copy the ORIGINAL 2.59 GB OBB to `Android/obb/com.AnotherAxiom.A2/`
4. Install and run **GUT-OBBPatcher-v3.apk**
5. The patcher will inject InsCosmetics pak files into the OBB
6. Launch Orion Drift

## What the patches do

### APK patches (v9):
- 6x AxPakIntegrity string corruption (bypass integrity checks)
- GetIsItemOwnedLuau: always returns true
- GetItemQuantityOwnedLuau: returns 999999
- GetItemQuantityById: returns 999999
- SetBoostEconomyEnabledLuau: always enabled
- SetItemsRestrictedLuau: NOP (unrestricted)
- SetHeartCoreLockedLuau: NOP (unlocked)

### OBB patches (v3):
- Injects InsCosmetics v0.2.2 (kiosk unlocker, 1178 cosmetic IDs)
- Replaces WBP_CosmeticsUI and WBP_Customization widget blueprints
- Removes .sig file and unused content to free space
