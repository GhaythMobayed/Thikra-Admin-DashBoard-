import FingerprintJS from '@fingerprintjs/fingerprintjs';
import ApiStorage from './src/redux/ApiStorage';
// Initialize an agent at application startup.
const fpPromise = FingerprintJS.load();

export async function getDeviceFingerprint() {
  const deviceId = await ApiStorage.getDeviceId();
  if (deviceId) {
    return deviceId;
  } else {
    const fp = await fpPromise;
    const result = await fp.get();
    const visitorId = result.visitorId;
    console.log("Device Fingerprint:", visitorId);
    await ApiStorage.setDeviceId(visitorId);
    return visitorId;
  }

}

