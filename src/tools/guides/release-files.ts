// Example file of the guide to what changed for texture packs in Minecraft 26.4, shown in every language.

/**
 * 26.3's jukebox model written for 26.4, where block/cube_top is gone: block/cube_bottom_top with the
 * side texture as the bottom draws the same faces (tests/unit/guide-26-4.test.ts checks it on the jars).
 */
export const CUBE_TOP_FIX = `{
  "parent": "minecraft:block/cube_bottom_top",
  "textures": {
    "bottom": "minecraft:block/jukebox_side",
    "side": "minecraft:block/jukebox_side",
    "top": "minecraft:block/jukebox_top"
  }
}`;
