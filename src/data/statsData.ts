/**
 * statsData.ts
 * ---------------------------------------------------------------------------
 * Numbers shown in the Experience / Stats counter section.
 * `value` is the final number. `suffix` is appended (e.g. "+", "%").
 * ---------------------------------------------------------------------------
 */

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
}

const statsData: Stat[] = [
  { id: 'st1', label: 'Projects Delivered', value: 50, suffix: '+' },
  { id: 'st2', label: 'Happy Clients', value: 30, suffix: '+' },
  { id: 'st3', label: 'Years of Experience', value: 4, suffix: '+' },
  { id: 'st4', label: 'Countries Served', value: 12, suffix: '+' },
];

export default statsData;
