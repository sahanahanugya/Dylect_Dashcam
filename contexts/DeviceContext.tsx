import { createContext, useContext, useState, useEffect, useMemo, ReactNode, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ConnectionState = "not_connected" | "connecting" | "connected" | "weak_signal";

interface DeviceSettings {
  parkingMode: boolean;
  impactSensitivity: "off" | "low" | "medium" | "high";
  videoQuality: "4K" | "2K" | "1080p";
  adasEnabled: boolean;
  laneDeparture: boolean;
  collisionWarning: boolean;
  emergencyMode: boolean;
  autoRecord: boolean;
  language: string;
}

interface DeviceContextValue {
  connectionState: ConnectionState;
  lastSynced: string | null;
  deviceName: string | null;
  settings: DeviceSettings;
  setConnectionState: (state: ConnectionState) => void;
  connectDevice: (name: string) => Promise<void>;
  disconnectDevice: () => void;
  updateSettings: (partial: Partial<DeviceSettings>) => void;
}

const defaultSettings: DeviceSettings = {
  parkingMode: false,
  impactSensitivity: "medium",
  videoQuality: "2K",
  adasEnabled: true,
  laneDeparture: true,
  collisionWarning: true,
  emergencyMode: true,
  autoRecord: true,
  language: "en",
};

const DeviceContext = createContext<DeviceContextValue | null>(null);

export function DeviceProvider({ children }: { children: ReactNode }) {
  const [connectionState, setConnectionState] = useState<ConnectionState>("not_connected");
  const [lastSynced, setLastSynced] = useState<string | null>(null);
  const [deviceName, setDeviceName] = useState<string | null>(null);
  const [settings, setSettings] = useState<DeviceSettings>(defaultSettings);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem("@device_state");
        if (stored) {
          const parsed = JSON.parse(stored);
          setConnectionState(parsed.connectionState || "not_connected");
          setLastSynced(parsed.lastSynced || null);
          setDeviceName(parsed.deviceName || null);
        }
        const storedSettings = await AsyncStorage.getItem("@device_settings");
        if (storedSettings) {
          setSettings({ ...defaultSettings, ...JSON.parse(storedSettings) });
        }
      } catch {}
    })();
  }, []);

  const persist = useCallback(async (state: ConnectionState, synced: string | null, name: string | null) => {
    try {
      await AsyncStorage.setItem("@device_state", JSON.stringify({ connectionState: state, lastSynced: synced, deviceName: name }));
    } catch {}
  }, []);

  const connectDevice = useCallback(async (name: string) => {
    setConnectionState("connecting");
    await new Promise((r) => setTimeout(r, 2000));
    const now = new Date().toLocaleString();
    setConnectionState("connected");
    setLastSynced(now);
    setDeviceName(name);
    await persist("connected", now, name);
  }, [persist]);

  const disconnectDevice = useCallback(() => {
    setConnectionState("not_connected");
    setDeviceName(null);
    persist("not_connected", lastSynced, null);
  }, [persist, lastSynced]);

  const updateSettings = useCallback(async (partial: Partial<DeviceSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      AsyncStorage.setItem("@device_settings", JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    connectionState,
    lastSynced,
    deviceName,
    settings,
    setConnectionState,
    connectDevice,
    disconnectDevice,
    updateSettings,
  }), [connectionState, lastSynced, deviceName, settings, connectDevice, disconnectDevice, updateSettings]);

  return <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>;
}

export function useDevice() {
  const ctx = useContext(DeviceContext);
  if (!ctx) throw new Error("useDevice must be used within DeviceProvider");
  return ctx;
}
