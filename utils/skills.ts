// TODO: Verify XP values against the Hypixel Skyblock wiki for the target game version.
export const skills = [
    "farming",
    "mining",
    "combat",
    "foraging",
    "fishing",
    "enchanting",
    "alchemy",
    "carpentry",
    "runecrafting",
    "social",
    "taming",
] as const;
export type Skill = (typeof skills)[number];

// Cumulative XP required for each level. Index 0 = level 0.
// Standard Hypixel Skyblock skill curve through level 60; verify before relying on it.
export const skillXPValues = [
    0, 50, 175, 375, 675, 1175, 1925, 2925, 4425, 6425, 9925, 14925, 22425, 32425, 47425, 67425,
    97425, 147425, 222425, 322425, 522425, 822425, 1222425, 1722425, 2322425, 3022425, 3822425,
    4722425, 5722425, 6822425, 8022425, 9322425, 10722425, 12222425, 13822425, 15522425, 17322425,
    19222425, 21222425, 23322425, 25522425, 27822425, 30222425, 32722425, 35322425, 38072425,
    40972425, 44072425, 47472425, 51172425, 55172425, 59472425, 64072425, 68972425, 74172425,
    79672425, 85472425, 91572425, 97972425, 104672425, 111672425, 999999999,
] as const;

export function skillXPToLevel(xp: number) {
    const maxLevel = skillXPValues.length - 2; // last real level before sentinel
    let level = 0;
    while ((skillXPValues[level] ?? Number.POSITIVE_INFINITY) <= xp) {
        level++;
    }
    level--;
    level = Math.min(level, maxLevel);
    let remaining = null;
    if (level < maxLevel) {
        remaining = skillXPValues[level + 1]! - xp;
    }
    return { level, remaining };
}
