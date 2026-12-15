import dotenv from "dotenv";

dotenv.config({ quiet: true });

const getOptionalBooleanEnvVar = (varName: string, defaultValue: boolean) => {
  const value = process.env[varName];

  if (value === undefined) {
    return defaultValue;
  }

  return castToBoolean(value);
};

const castToBoolean = (value: string): boolean => {
  const normalizedValue = value.toLowerCase();
  return normalizedValue === "true" || normalizedValue === "1";
};

export const envConfig = {
  HEADLESS: getOptionalBooleanEnvVar("HEADLESS", true),
};
