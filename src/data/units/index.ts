import { unit1, unit2, unit3 } from './unit1to3';
import { unit4, unit5 } from './unit4to5';
import { unit6, unit7, unit8 } from './unit6to8';
import { unit9, unit10 } from './unit9to10';
import { UnitData } from '../../types';

export const allUnits: UnitData[] = [
  unit1,
  unit2,
  unit3,
  unit4,
  unit5,
  unit6,
  unit7,
  unit8,
  unit9,
  unit10
];

export function getUnitByNumber(num: number): UnitData | undefined {
  return allUnits.find(u => u.unitNumber === num);
}

export function getUnitsByTheme(themeId: string): UnitData[] {
  return allUnits.filter(u => u.themeId === themeId);
}
