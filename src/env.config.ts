import dotenv from "dotenv";

dotenv.config({ quiet: true });

const getMandatoryEnvVar = (varName: string) => {
  const value = process.env[varName];

  if (!value) {
    throw new Error(`Environment variable ${varName} is required but not set.`);
  }

  return value;
};

const castToBoolean = (value: string): boolean => {
  const normalizedValue = value.toLowerCase();
  return normalizedValue === "true" || normalizedValue === "1";
};

export const envConfig = {
  HEADLESS: castToBoolean(getMandatoryEnvVar("HEADLESS")),
};
