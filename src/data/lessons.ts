export * from "./types";
import { Level } from "./types";
import { starterLevel } from "./levels/starter";
import { elementaryLevel } from "./levels/elementary";
import { preIntermediateLevel } from "./levels/pre-intermediate";
import { intermediateLevel } from "./levels/intermediate";
import { intermediatePlusLevel } from "./levels/intermediate-plus";
import { upperIntermediateLevel } from "./levels/upper-intermediate";

export const levels: Level[] = [
  starterLevel,
  elementaryLevel,
  preIntermediateLevel,
  intermediateLevel,
  intermediatePlusLevel,
  upperIntermediateLevel,
];
