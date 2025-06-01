# Welcome to Phongtot for Work
## Build IOS
### Build on EAS server
1. Update version, build number
2. Run `eas build -p ios`
### Build local
1. Update version, build number
2. Run prebuild `npx expo prebuild --platform ios`
3. Build:
   Enter xcode, open 'ios' folder, run Archive


## Build Android
### Build on EAS server
1. Update version, build number
2. Run `eas build -p android`

Build APK: `eas build -p android --profile preview`
### Build local
1. Update version, build number
2. Run `eas build -p android --local`

Build APK: `eas build -p android --profile preview --local`

## Submit
- iOS: eas submit -p ios
- Android: eas submit -p android