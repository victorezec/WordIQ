import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
 
 const LEVEL_WORDS: Record<number, string[]> = {
  1: ["TRIM", "MEET", "WARY", "WORE", "LOUD", "MEAL", "SICK", "STEP", "GLAD", "DUTY", "BOAT", "DUST", "YELL", "MOST", "FOOD", "OATH", "TYPE", "HOME", "HUNT", "WIRE", "VISA", "JUMP", "GANG", "CAME", "EDGE", "FILL", "BIRD", "HAND", "FEAT", "FUEL", "WOKE", "THIS", "WARM", "ROSE", "DEAL", "STOP", "VINE", "DIRT", "FUSE", "TOSS", "MASK"],
  2: ["JULY", "YARD", "DUTY", "LIVE", "SAVE", "LOVE", "POET", "WARY", "PART", "SOME", "SUIT", "TREE", "FORM", "WOOD", "HALF", "THEY", "LATE", "MODE", "NOTE", "FATE", "MOON", "HATE", "TOUR", "LUNG", "WILL", "AGED", "PLAN", "RICH", "GAIN", "GULF", "NAVY", "MUCH", "CUTE", "SLIP", "MASS", "THAT", "WEAR", "EASE", "MOLD", "HOOD", "TOSS"],
  3: ["WRAP", "TURN", "SONG", "SAIL", "YOUR", "RANK", "COPE", "SALE", "POST", "WOLF", "ELSE", "HOUR", "DAWN", "MATH", "SCAN", "COPY", "EASY", "PEEL", "GLUE", "HARD", "SIDE", "NAVY", "ITEM", "CITY", "MORE", "ROAR", "GLOW", "SOUP", "SOUL", "LOSE", "WRIT", "WHOM", "SHUT", "PARK", "WAKE", "SHOW", "DUMB", "HOPE", "LOSS", "MOVE", "LOVE"],
  4: ["READ", "CUTE", "BIRD", "HOPE", "VOLT", "MEAL", "PAST", "LUCK", "FLOW", "RISK", "ROSE", "SEND", "WHEN", "AGED", "KING", "HINT", "ISLE", "CARD", "DEAD", "BOSS", "TOOL", "EACH", "GENE", "DESK", "ROAM", "SAIL", "TINY", "STAR", "SELL", "HELL", "PAID", "MOON", "DUAL", "BELL", "WIRE", "KNEW", "NEED", "NAME", "DRUG", "EAST", "WALK"],
  5: ["WANT", "VOTE", "FOOT", "BONE", "KNOB", "WOLF", "PLOW", "WEAR", "FIND", "REEL", "TUBE", "OVER", "VIEW", "HAIL", "LOAD", "SHOW", "WERE", "DISK", "JEST", "YARN", "WENT", "SEED", "JUST", "SLAM", "EVIL", "SOLE", "SLIM", "COME", "LIED", "TALE", "PUSH", "FEET", "BAND", "ISLE", "EASY", "JAZZ", "READ", "TOWN", "ABLE", "FACT", "LUNG"],
  6: ["TONE", "SKIP", "GLUE", "TALL", "NORM", "OBEY", "WONT", "GOLF", "EXAM", "FORD", "LATE", "WARM", "SOAR", "NEAT", "BATH", "EASE", "SEEK", "PEEL", "LORE", "DOVE", "ODDS", "RELY", "FORK", "HELD", "VOID", "FAIR", "CLAP", "TUNE", "LESS", "MYTH", "LOOP", "CASE", "SNOW", "REEL", "FAIL", "THEY", "ZEAL", "NICE", "PASS", "SHIP", "BASE"],
  7: ["LIST", "PUSH", "AGED", "SAND", "KICK", "FELT", "VEST", "FITS", "BOND", "ROOF", "EASE", "MASK", "ROSE", "ICON", "WELL", "WANT", "LESS", "YARN", "FALL", "SHOT", "CART", "LORE", "WONT", "MAIN", "PACE", "MILD", "FLIP", "MOLD", "FIRM", "FUSE", "SNAP", "CREW", "SONG", "STOP", "CLIP", "STEM", "FEET", "LEAD", "DIRT", "VAST", "ONLY"],
  8: ["CAVE", "SELF", "MATH", "LIED", "GLUE", "GAIN", "HACK", "COAL", "ROAD", "GAME", "TEAM", "TEST", "LOAN", "BUSY", "JAIL", "LUNG", "USED", "CAST", "SCAN", "THAT", "GOLF", "DOOR", "FILE", "WIRE", "ZONE", "SHOE", "FOAM", "KNEE", "DEBT", "TILL", "FAIL", "SIGH", "RAIN", "COPE", "EVIL", "MASS", "DEAD", "LORE", "ZEAL", "FLEW", "ELSE"],
  9: ["NINE", "FEAR", "LEND", "SKIN", "EARN", "THIS", "PAVE", "BATH", "WALK", "TRIM", "POET", "COME", "HOOK", "OMEN", "NAIL", "BASE", "IRON", "CUTE", "HALL", "SOLE", "GLOW", "QUIT", "WELL", "FALL", "DISH", "CREW", "GOAL", "UPON", "SWIM", "PORT", "LOOP", "SAME", "CARD", "TANK", "GAIN", "DUAL", "TOWN", "OVER", "ROOF", "STOP", "DESK"],
  10: ["SAND", "HACK", "STOP", "ZEAL", "FEED", "SALT", "SELL", "HOPE", "VISA", "FOIL", "TOOL", "BALL", "BEAT", "FIRM", "ALSO", "STAY", "KNEW", "FIRE", "FOAM", "FAIR", "GLOW", "CALL", "LOSE", "CLIP", "HEAP", "ARMY", "HELM", "FOOT", "WARD", "PACE", "BULK", "SKIN", "JUMP", "WEST", "TIME", "FIND", "TEAR", "SINK", "MORE", "LEAP", "DATA"],
  11: ["OWED", "PROVE", "STAFF", "GRAVE", "LIKE", "IDLE", "FUSE", "GREAT", "QUICK", "JUST", "TORCH", "BELOW", "ODDS", "DINER", "TANK", "LIME", "MASK", "DROWN", "DENSE", "LIST", "DREW", "NINJA", "VALUE", "ONLY", "ITEM", "GEAR", "DIRT", "MAKE", "NODE", "GIFT", "GOLD", "SHOCK", "WITH", "COUNT", "FOCUS", "BURST", "MERIT", "WIDE"],
  12: ["MINT", "SHAME", "WHOSE", "PEARL", "PANEL", "SWAMP", "SHOE", "SHELL", "TROUT", "PEER", "FITS", "WILD", "GRIP", "HONOR", "PROUD", "PATCH", "SERVE", "BAND", "GHOST", "STEAM", "HEAL", "KEEN", "SEAT", "CLASS", "CHESS", "WOLF", "TRUMP", "STEEL", "HOLE", "WHIRL", "NOISE", "KIND", "CARE", "LIFE", "APPLY", "FRAME", "COAST", "PLUS"],
  13: ["HURT", "ANTIC", "ARRAY", "SERVE", "DOVE", "GAME", "WHEN", "QUEUE", "PIANO", "RIDER", "PROBE", "CART", "STATE", "ALONG", "GREET", "FRESH", "PARK", "STIFF", "GUSTO", "BATH", "LOFT", "ROOM", "WATER", "ULTRA", "PLAN", "FACE", "WRIT", "SLIP", "FEET", "YARD", "JUST", "MOTOR", "CLIMB", "POOL", "REFER", "KEEN", "SPLIT", "RELY"],
  14: ["GLOOM", "DRILL", "DEPOT", "ABOVE", "PIPE", "FLUID", "SPICE", "QUIT", "TORN", "YOUTH", "TRACE", "NOISE", "EXAM", "UNIFY", "TRAP", "FIRM", "STOCK", "TODAY", "REST", "HUGE", "SAFE", "BAND", "CATCH", "CASE", "STEAM", "SUGAR", "WARM", "GLIDE", "POUR", "PLOT", "GRAND", "MUST", "STICK", "NICE", "PALE", "CANAL", "PROSE", "FINAL", "EACH", "ALIKE"],
  15: ["LOOP", "NINJA", "CARD", "CURVE", "TIGHT", "SIXTY", "BLUE", "INDEX", "REIGN", "VAULT", "CALM", "AWAY", "HOPE", "STEP", "PIZZA", "WELL", "POUND", "DAIRY", "UTTER", "OCCUR", "TOPAZ", "GROSS", "SWING", "CORN", "LEFT", "RURAL", "ROOM", "LAUGH", "WORSE", "ULCER", "STAMP", "OUTER", "GRAB", "PILE", "CARE", "JUICE", "DRAWN"],
  16: ["TOWEL", "ENTER", "CRUSH", "FOUND", "TUNE", "BREAK", "BEING", "DITCH", "FITS", "DRAPE", "GOLD", "ABBEY", "QUEUE", "SMOKE", "GENE", "SLAVE", "DODGE", "CLAMP", "FLAG", "BRICK", "MINE", "UPSET", "SIXTY", "CAME", "COMET", "BLESS", "FEAT", "WARY", "TROOP", "FACT", "SPEED", "BELL", "GRADE", "DONE", "STAY", "VALID", "SOFT"],
  17: ["CLAIM", "KAYAK", "CHALK", "WROTE", "PAPER", "PLUS", "IDEA", "BATH", "WARY", "HALL", "TELL", "KNIT", "LOAN", "MATCH", "RIDER", "WHITE", "HEAT", "RIDE", "DULL", "HAND", "SHOP", "HUMAN", "THEN", "DISCO", "BRIEF", "ONLY", "ORAL", "CROP", "ROOT", "INTO", "FEVER", "EASE", "NINE", "SHARK", "SIXTH", "ABLE", "TINY", "PANEL"],
  18: ["RAIL", "ROAD", "PRINCE", "MINE", "STAMP", "WALL", "CHEAP", "LIME", "MALE", "VODKA", "HASTE", "MIND", "PANDA", "UPPER", "PAID", "FONT", "CABIN", "TUCK", "CORAL", "LONG", "MERIT", "STAR", "FILM", "HOLD", "MENU", "URBAN", "FOOD", "HEAP", "GLOBE", "OPEN", "LIVER", "LIMIT", "TRUE", "PUMP", "BANK", "SMART", "FLOCK"],
  19: ["COBRA", "GLAND", "FENCE", "BLOOM", "LOVER", "CLIMB", "MARSH", "TIMER", "UPON", "ROUGH", "SPICE", "GRASP", "SOUL", "TOPAZ", "YELL", "ANKLE", "MIND", "UNION", "HOLLY", "RULE", "LOSS", "COURT", "LONE", "HURRY", "CRANE", "LOFT", "GLAD", "GIFT", "LEDGE", "DREAM", "ZONE", "SING", "MOTOR", "GOLD", "GIVE", "PLAY", "TEST", "HIRE", "TRAP"],
  20: ["WHOLE", "CHIP", "IDLE", "BEAR", "SPLIT", "PLEAD", "KEEP", "JAIL", "IRON", "HOUSE", "PETAL", "STRIP", "DRIVE", "PURE", "LIMIT", "EXIST", "TUBE", "LIED", "DONE", "SPICE", "SHADE", "SENT", "QUOTA", "DUSK", "WORM", "LORRY", "PIXEL", "LEAD", "NOISE", "ROSE", "ROPE", "KNIT", "WAVE", "KIND", "EXILE", "PANEL", "ABLE", "REALM"],
  21: ["SHAME", "WATCH", "SINCE", "SHELF", "PLUCK", "BLOOM", "PROUD", "EMBER", "CRAZY", "SLIDE", "SWING", "DRIFT", "CHILL", "AUDIO", "LATER", "SUITE", "ARISE", "DINER", "PRIZE", "EIGHT", "MISER", "GRAVE", "LYRIC", "WRITE", "BELOW", "GROVE", "HIPPO", "SPEND", "LEAVE", "BASIS", "BAYOU", "SHIFT", "HARSH", "CHALK", "RAISE", "CANAL"],
  22: ["TIMER", "RIVER", "SHIRT", "AVOID", "QUERY", "FRESH", "WITCH", "COURT", "FIXED", "DRIVE", "RANCH", "SWIFT", "SIGHT", "SHAKE", "POINT", "KOALA", "ARENA", "THREE", "SWING", "DANCE", "POWER", "THIRD", "INNER", "VIGOR", "FIFTY", "LORRY", "DIVER", "BANJO", "SKULL", "ENTER", "JUICY", "NORTH", "GUARD", "NOISE", "DRAWN", "WHERE"],
  23: ["HARSH", "UNIFY", "OFTEN", "WHIRL", "MISER", "REFER", "LABEL", "BULGE", "CURVE", "MIRTH", "START", "DECOY", "MARCH", "GRAVE", "DRIVE", "BROKE", "VISOR", "SCOPE", "ANVIL", "NAIVE", "WHICH", "OLIVE", "VIRAL", "SMELL", "EXACT", "ANGER", "SLICE", "WEIRD", "UPSET", "PRINCE", "BLOOM", "FLOOD", "WHEEL", "FABLE", "GRACE", "TENSE"],
  24: ["GUILD", "SHIFT", "ENTER", "REIGN", "VIGOR", "STAMP", "BUILT", "SWIFT", "VODKA", "TRIAL", "PIANO", "LAUGH", "VIVID", "LOGIC", "CIVIL", "STOCK", "FOUND", "CHILD", "LARGE", "YOUNG", "STYLE", "SHINE", "SMOKE", "SIXTH", "FLOCK", "MOVED", "DRIED", "TRUTH", "HONOR", "PRIME", "RAPID", "WROTE", "SQUAD", "STORY", "FIFTH", "TOWER"],
  25: ["UPSET", "QUIET", "HERBS", "GRIEF", "MARSH", "SPELL", "HASTE", "LIVER", "HOLLY", "WORLD", "HONOR", "CLAMP", "ORDER", "HUMAN", "EIGHT", "IMAGE", "ATTIC", "STRAW", "ULCER", "NIGHT", "EMBER", "SLICE", "RIVER", "ENJOY", "AGAIN", "METAL", "EAGLE", "CIVIC", "BOARD", "FLUTE", "BIBLE", "CHEER", "CRAFT", "GRAZE", "CREEK", "CHEAT"],
  26: ["KAYAK", "GRACE", "JUICY", "STEAK", "STRIP", "SIGHT", "HERBS", "UNDER", "RIGID", "ABBEY", "TOPAZ", "SOLVE", "CURVE", "GUIDE", "YOUNG", "NOBLE", "GLARE", "TRUST", "UPPER", "UTTER", "CIVIL", "GLAND", "FOUND", "STICK", "PULSE", "ALBUM", "ALIVE", "STATE", "MAJOR", "CRASH", "PAPER", "SURGE", "DRESS", "BLOOM", "EAGLE", "ENJOY"],
  27: ["LEAVE", "CLOUD", "HAPPY", "MAPLE", "ARGUE", "STICK", "GUIDE", "STAIR", "PUNCH", "ENTER", "SOLVE", "LORRY", "PATCH", "OXIDE", "PRINT", "DRIVE", "QUEUE", "OZONE", "PIANO", "ABOVE", "REBEL", "VITAL", "TRAIN", "BUILT", "RALLY", "ELITE", "LAYER", "STATE", "FEVER", "WOULD", "HERBS", "REALM", "CLERK", "SHALL", "CHEST", "AWFUL"],
  28: ["PRIZE", "CHOSE", "ADMIT", "GLOOM", "TRACE", "SALAD", "GUISE", "GLAND", "EXIST", "BEGIN", "INTRO", "SEIZE", "COURT", "HORSE", "FOUND", "ANTIC", "EMBER", "CARGO", "YIELD", "ALBUM", "GUIDE", "MOTOR", "GHOST", "SMILE", "UNTIL", "SWEEP", "HYENA", "POKER", "SNAKE", "PASTE", "UTTER", "TRAIN", "DAIRY", "YOUNG", "COBRA", "GREAT"],
  29: ["HAVEN", "STOOD", "GROVE", "SURGE", "BISON", "LASER", "STRAP", "MIRTH", "HARSH", "ADORE", "SWEAR", "BELOW", "TOTAL", "PATCH", "SHADE", "LOWER", "GRAPH", "MATCH", "OLIVE", "HIPPO", "INDEX", "BLOOM", "DRESS", "BRUTE", "THICK", "STAIN", "OCCUR", "DISCO", "THINK", "ONSET", "ABOUT", "GRUEL", "WORST", "FACET", "EARLY", "VIRUS"],
  30: ["SOLVE", "CHEER", "ADOPT", "FLOAT", "SPACE", "HONOR", "PULSE", "UNTIL", "SPRAY", "ROBIN", "YEARN", "VOUCH", "HEART", "AMBER", "KAYAK", "STARE", "ROYAL", "MORAL", "STRUT", "BREAD", "GRUEL", "HONEY", "GRIEF", "WHOSE", "DENSE", "HOUSE", "AFTER", "ABYSS", "TRAIL", "CRANE", "WATCH", "STATE", "VIGOR", "COULD", "POLKA", "FLASK"],
  31: ["BRUTE", "INPUT", "ALIKE", "IMAGE", "GLOBE", "MATCH", "SLAVE", "VISTA", "STERN", "TWICE", "TOUGH", "PRIDE", "BUILT", "HORSE", "HAPPY", "DECOY", "BEGIN", "REACH", "CRAZY", "AMBER", "SNAKE", "AVOID", "SPEND", "SCORE", "BREAK", "REBEL", "WORSE", "CRAFT", "THORN", "LUCKY", "VAULT", "TOTAL", "STICK", "WRONG", "FLOUR", "TORCH"],
  32: ["FLOOR", "ENTRY", "SERVE", "ABIDE", "GUISE", "BRIEF", "VAGUE", "AGREE", "DISCO", "AWARD", "SPEAK", "THROW", "NOBLE", "DREAM", "SHADE", "DRILL", "STONE", "SENSE", "CRANE", "ASKED", "BLOOM", "SHEET", "REBEL", "GLARE", "AWAKE", "FIFTY", "WHILE", "LABEL", "VIVID", "BUYER", "LEAVE", "COUNT", "HOLLY", "CLOWN", "WROTE", "CROWN"],
  33: ["MOVED", "WATER", "TRADE", "ASIDE", "INTER", "LUCKY", "SHAFT", "GROOM", "VULVA", "SPARE", "ROYAL", "MERCY", "WASTE", "SHALL", "SWING", "BRAID", "SHEER", "HOUSE", "RANCH", "DROWN", "CARVE", "FABLE", "BANJO", "NORTH", "SHAKE", "GRILL", "MARCH", "BUILT", "GIVEN", "ISSUE", "ATLAS", "FRONT", "CLIMB", "TITLE", "EQUAL", "LIVER"],
  34: ["GUESS", "POLAR", "STICK", "ORDER", "SIXTH", "ROUND", "WEARY", "STACK", "PANEL", "WHOLE", "BROTH", "PRICE", "BATCH", "SHARK", "UPSET", "SWEPT", "EARLY", "ABIDE", "GRIEF", "KAYAK", "EXTRA", "EMPTY", "RELAX", "GRUEL", "DRINK", "ASKED", "INTER", "SMELL", "SPEED", "GROUP", "MOIST", "THORN", "VALUE", "STARE", "TOTAL", "ARGUE"],
  35: ["PEARL", "MOUND", "WHICH", "RIGHT", "PRESS", "TRICK", "SCENE", "TRAIN", "STERN", "WEIGH", "EXACT", "ENTER", "NOBLE", "PAUSE", "PROVE", "VIRAL", "TOUCH", "DRAFT", "LIMIT", "PITCH", "SALAD", "CLOUD", "BRAID", "WITCH", "AVOID", "PATCH", "SQUID", "EVERY", "FACET", "CLOWN", "WATCH", "RELAX", "SPICE", "BASIL", "LUCID", "CARGO"],
  36: ["VISTA", "ATTACH", "THORN", "GRAIN", "FIFTY", "BERRY", "CHECK", "STAND", "FLUTE", "DESIGN", "FINISH", "MENTAL", "DRIVE", "TOILET", "DRAPE", "TRIBAL", "HIPPO", "VIVID", "ENTER", "ANTIC", "OWNED", "VIRAL", "DRAWER", "ARCTIC", "BREAK", "EITHER", "YOUTH", "RIGID", "SCREEN", "VALUE", "BOTTLE", "OUGHT", "DRESS", "DETAIL", "MOUTH"],
  37: ["DECOY", "BISHOP", "SMOOTH", "SHORT", "ENGINE", "JOSTLE", "FOSTER", "IGNORE", "SISTER", "LIVER", "BROTH", "VIRUS", "TOTAL", "COVER", "BURST", "WHALE", "RAISE", "JOYFUL", "AWAKE", "DEFEND", "MORTAL", "STUDY", "RESCUE", "SHIFT", "PHONE", "UPPER", "ROUTE", "JUICY", "SOLEMN", "VENDOR", "COMMA", "WHITE", "PROVE", "ANTIC", "HUMID"],
  38: ["DOUBLE", "EXTRA", "CLASS", "ADROIT", "ENTITY", "TORCH", "GROSS", "CLONE", "EITHER", "OLIVE", "LUNAR", "SHARP", "BROWSE", "GUILD", "ENDURE", "DRIED", "ATTAIN", "ASIDE", "HAVEN", "MENTAL", "MARKET", "GENTLE", "FLIGHT", "WORSE", "STAND", "DEPLOY", "PARROT", "MARBLE", "PRICE", "BEACON", "DRAFT", "CHEAT", "PRETTY", "ANVIL", "STALE"],
  39: ["WHOSE", "PRIZE", "SLIGHT", "GRAZE", "INDEX", "GARLIC", "SURELY", "COACH", "MENTAL", "PROSE", "FUNNY", "STRUT", "PHOTO", "TRADE", "BATCH", "SWEET", "AWARD", "STAIR", "GLOOM", "COVER", "FINGER", "ANSWER", "PILLOW", "BAMBOO", "CLIMB", "ARCTIC", "STARE", "WORTH", "QUOTE", "DEGREE", "PYTHON", "RUBBER", "EXTEND", "SEVEN", "FIFTY"],
  40: ["SCORE", "REMAIN", "COMMA", "QUOTA", "PITCH", "PLUCK", "CLAMP", "WINNER", "ACCESS", "ABSENT", "LENGTH", "HOLLY", "SWIFT", "CLONE", "YEARN", "ESSAY", "WEAVE", "GREED", "PROFIT", "FACET", "STAND", "CRAZY", "SAUCE", "VICTIM", "LIGHT", "SCREEN", "PROVEN", "MARVEL", "CATTLE", "CANDLE", "SPEAK", "TRAVEL", "WHILE", "GRANT", "CHIEF"],
  41: ["COMIC", "REASON", "PUPIL", "CLINK", "PERSON", "MISHAP", "POUND", "UNIQUE", "PEACE", "GUEST", "REVEAL", "BORDER", "BASIL", "COUPON", "NURSE", "RATIO", "ONSET", "FLOCK", "BULGE", "DRAFT", "CIVIL", "COAST", "FLAME", "ASPECT", "MARCH", "COMETS", "GLORY", "EVERY", "ALTER", "CROSS", "URBAN", "SLATE", "TWEAK", "PROVE", "WRATH", "PLACE"],
  42: ["DRILL", "DRINK", "TOILET", "FOCUS", "SCOPE", "SLEEVE", "ACHIEVE", "WRITER", "DRAFT", "BAMBOO", "JAGGER", "ENGAGE", "ANGER", "RIDGE", "COMMON", "PINCER", "QUOTA", "HUMOR", "NOTCH", "PLAGUE", "DRESS", "ABOUT", "HOLLY", "DAILY", "CEDAR", "WATER", "NORMAL", "MOUNT", "ORANGE", "BULGE", "JIGSAW", "MARCH", "REBEL", "DRAWER", "SEVERE"],
  43: ["CARGO", "GHOST", "DOZENS", "ALBUM", "ULTRA", "ALWAYS", "TONGUE", "TEMPLE", "BROKEN", "MORTAL", "CENTER", "OUTLAW", "WOMAN", "YACHT", "RIDER", "JUNGLE", "STORM", "LEAVE", "SHEET", "SKULL", "HAVEN", "MAYOR", "CRITIC", "SHAKE", "JUMBLE", "WISDOM", "TOPAZ", "USEFUL", "ORDER", "BATCH", "HUNGER", "ADMIT", "EXTRA", "STONE", "ATLAS"],
  44: ["GRAZE", "ULTRA", "KERNEL", "DEFEND", "EXPORT", "MENTAL", "NINJA", "USAGE", "GOVERN", "GROVE", "AFTER", "SECTOR", "STERN", "ADORE", "SHAFT", "SLICE", "PARTY", "HOUSE", "CORAL", "DIVER", "PILOT", "ACTUAL", "KNIFE", "CLOSE", "VIRAL", "ADJUST", "POLKA", "SMOKE", "SOLVE", "CLEAT", "TIMER", "BALLOT", "EVOLVE", "SKILL", "FRANK", "ALLOW"],
  45: ["TISSUE", "GRASP", "AHEAD", "WALNUT", "WONDER", "ADORE", "TIMBER", "SALAD", "OUTER", "MONKEY", "DURING", "AWAKE", "BOLIDE", "LOOKER", "FACTOR", "RIDGE", "HAPPEN", "SPEND", "CIRCUS", "DIVINE", "BANJO", "BANANA", "SAINT", "ACQUIT", "RELAX", "ENDURE", "UNIFY", "CHEERS", "PLUSH", "SPRINT", "WINNER", "CRIMSON", "SPARE", "SPLIT", "COMIC"],
  46: ["POCKET", "OUNCE", "GRAZE", "DRIVEN", "GRAND", "PASTE", "CREDIT", "BADGE", "CLOSE", "SPLIT", "ASSURE", "DOZENS", "PUBLIC", "BUTTON", "STOOD", "BALLOT", "JUNIOR", "VOICE", "WRITER", "RIDGE", "STRICT", "PLAIN", "FORGE", "FRAME", "BISHOP", "ONSET", "BRAID", "GLEAM", "EMPIRE", "MOIST", "HUSTLE", "PULSE", "SODIUM", "PIANO", "BLAZER"],
  47: ["EXPORT", "BITER", "STILL", "WEEKLY", "UPDATE", "EXPAND", "ABSORB", "REPAIR", "BOTTOM", "SHARK", "STEREO", "MAYOR", "SMOKE", "ALBUM", "DOLLAR", "SWEAR", "AWFUL", "DREAM", "FLOOR", "STEAM", "EVOLVE", "INDEX", "BULGE", "TURBAN", "CHEER", "PROUD", "CACTUS", "DODGE", "TISSUE", "BADGE", "MARCH", "KNEEL", "RESCUE", "AUTISM", "STRUCK"],
  48: ["CRUEL", "TIMBER", "LUCKY", "BURST", "AMPLE", "DOUGH", "REALM", "CLOSE", "REPLY", "CUSTOM", "REACH", "ABOVE", "CHEERS", "AROUND", "TUMOR", "STRIP", "MIRTH", "PLAGUE", "EXPERT", "CHANGE", "FABLE", "STAFF", "BONBON", "RALLY", "GRUEL", "ONLINE", "SADLY", "DIVER", "FORGE", "PRETTY", "APART", "SIXTY", "REIGN", "CHESS", "FIFTY", "TABLE"],
  49: ["BELOW", "ARTIST", "KOALA", "TRACE", "ROUND", "GIVEN", "SPACE", "FLAGON", "SERVE", "WINNER", "MIRTH", "FINGER", "DRIED", "LOVER", "DIRECT", "QUEUE", "LOGIC", "GRILL", "MERCY", "CANNON", "CRAZY", "ANYWAY", "INNER", "BASIS", "SPOON", "ANNEX", "REACH", "MAPLE", "GRANT", "MATCH", "PLAIN", "EVOLVE", "DECADE", "SCREEN", "GOBLIN", "AMBER"],
  50: ["STANDARDIZATION", "COMPREHENSIBLE", "SOPHISTICATION", "MANIFESTATIONS", "EXEMPLIFICATION", "COMMUNICATIONS", "PERSONIFICATION", "VULNERABILITIES", "UNDERESTIMATED", "JUSTIFICATIONS", "WORTHWHILENESS", "MISREPRESENTED", "UNQUESTIONABLE", "CHARACTERIZING", "INVESTIGATIONS", "ESTABLISHMENTS", "REPRESENTATIVES", "EXTRAORDINARILY", "CATEGORIZATION", "CASTLE"],
};

 
// const ALL_WORDS = Object.values(LEVEL_WORDS).flat();
const FLOATING_WORDS = [
  'WORD', 'GAME', 'PLAY', 'RUSH', 'TILE', 'FAST', 'ZONE',
  'RACE', 'MIND', 'SPELL', 'SHARP', 'BRAIN', 'QUICK', 'MATCH',
  'SCORE', 'LEVEL', 'TRICK',
];

function shuffleWordSafe(word: string) {
  if (word.length <= 1) return word.split('');
  let shuffled = word.split('');
  do {
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  } while (shuffled.join('') === word);
  return shuffled;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const FloatingWord = ({ text }: { text: string }) => {
  const startY = Math.random() * SCREEN_HEIGHT; // random start position
  const animY = useRef(new Animated.Value(startY)).current;
  const animX = useRef(Math.random() * (SCREEN_WIDTH - 100)).current;
  const rotation = useRef(Math.random() * 360).current;
  const fontSize = 16 + Math.random() * 12;

  const SPEED = 50;  
  const distance = startY + 50; 
  const duration = (distance / SPEED) * 1000;  

  useEffect(() => {
    const loop = () => {
      Animated.timing(animY, {
        toValue: -50,
        duration,
        useNativeDriver: true,
      }).start(() => {
         
        const newStart = SCREEN_HEIGHT + Math.random() * 100;
        animY.setValue(newStart);
        loop();
      });
    };
    loop();
  }, []);

  return (
    <Animated.Text
      style={{
        position: 'absolute',
        top: 0,
        left: animX,
        transform: [{ translateY: animY }, { rotate: `${rotation}deg` }],
        color: '#ffffff1a',
        fontSize,
        fontWeight: 'bold',
      }}
    >
      {text}
    </Animated.Text>
  );
};

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const levelNumber = parseInt(params.level as string, 10) || 1;
  const words = LEVEL_WORDS[levelNumber] || ['APPLE', 'BANANA', 'ORANGE'];

  const [currentWordIndex, setCurrentWordIndex] = useState(
    () => Math.floor(Math.random() * words.length)
  );
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);
  const [selectedLetters, setSelectedLetters] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [seconds, setSeconds] = useState(0);

 
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [modalType, setModalType] = useState<'correct' | 'wrong'>('wrong');
  const modalScale = useRef(new Animated.Value(0)).current;
 
  const [stats, setStats] = useState<{ correct: number; wrong: number; total: number }>({
    correct: 0,
    wrong: 0,
    total: 0,
  });

  const currentWord = words[currentWordIndex];
 
  useEffect(() => { loadStats(); }, []);
  const loadStats = async () => {
    const data = await SecureStore.getItemAsync(`level-${levelNumber}-stats`);
    if (data) setStats(JSON.parse(data));
  };
  const saveStats = async (newStats: typeof stats) => {
    setStats(newStats);
    await SecureStore.setItemAsync(`level-${levelNumber}-stats`, JSON.stringify(newStats));
  };

  // Initialize
  useEffect(() => {
    const shuffled = shuffleWordSafe(currentWord);
    setScrambledLetters(shuffled);
    setSelectedLetters(Array(currentWord.length).fill(''));
  }, [currentWordIndex]);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const showMessage = (message: string, type: 'correct' | 'wrong') => {
    setModalMessage(message);
    setModalType(type);
    setModalVisible(true);
    modalScale.setValue(0);
    Animated.spring(modalScale, { toValue: 1, useNativeDriver: true, friction: 5, tension: 50 }).start();
    setTimeout(() => setModalVisible(false), 1200);
  };

  const handleLetterPress = (letter: string, index: number) => {
    const firstEmpty = selectedLetters.findIndex((l) => l === '');
    if (firstEmpty === -1) return;

    const newSelected = [...selectedLetters];
    newSelected[firstEmpty] = letter;
    setSelectedLetters(newSelected);

    const newScrambled = [...scrambledLetters];
    newScrambled[index] = '';
    setScrambledLetters(newScrambled);

    if (newSelected.every((l) => l !== '')) {
      setAttempts((prev) => prev + 1);
      let newStats = { ...stats, total: stats.total + 1 };
      const attemptWord = newSelected.join('');

      if (attemptWord === currentWord) {
        newStats.correct += 1;
        showMessage(`Correct! ${currentWord}`, 'correct');
        saveStats(newStats);
        setTimeout(goToNextWord, 1200);
      } else {
        newStats.wrong += 1;
        showMessage('Wrong! Try again', 'wrong');
        saveStats(newStats);
        setTimeout(() => {
          setSelectedLetters(Array(currentWord.length).fill(''));
          setScrambledLetters(shuffleWordSafe(currentWord));
        }, 500);
      }
    }
  };

  const goToNextWord = () => {
    let nextIndex;
    do { nextIndex = Math.floor(Math.random() * words.length); } while (nextIndex === currentWordIndex);
    setCurrentWordIndex(nextIndex);
    setSelectedLetters(Array(words[nextIndex].length).fill(''));
    setScrambledLetters(shuffleWordSafe(words[nextIndex]));
  };

  const resetStats = async () => {
    const reset = { correct: 0, wrong: 0, total: 0 };
    setStats(reset);
    await SecureStore.setItemAsync(`level-${levelNumber}-stats`, JSON.stringify(reset));
  };

  return (
    <View style={styles.container}>
     
      {FLOATING_WORDS.map((word, i) => (
        <FloatingWord key={i} text={word} />
      ))}

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.replace('/level-selection')}>
          <MaterialIcons name="arrow-back-ios" size={28} color="#fff" />
        </TouchableOpacity>
        <View style={styles.stats}>
          <MaterialIcons name="timer" size={24} color="#fff" />
          <Text style={styles.statText}>{seconds}s</Text>
        </View>
        <View style={styles.stats}>
          <MaterialIcons name="history" size={24} color="#fff" />
          <Text style={styles.statText}>{attempts}</Text>
        </View>
      </View>

      <Text style={styles.levelText}>Level {levelNumber}</Text>

      {/* Word boxes */}
      <View style={styles.wordContainer}>
        {selectedLetters.map((letter, idx) => (
          <View key={idx} style={styles.box}>
            <Text style={styles.boxText}>{letter}</Text>
          </View>
        ))}
      </View>

      {/* Scrambled letters */}
      <View style={styles.lettersContainer}>
        {scrambledLetters.map((letter, idx) =>
          letter !== '' ? (
            <TouchableOpacity key={idx} style={styles.letterButton} onPress={() => handleLetterPress(letter, idx)}>
              <Text style={styles.letterText}>{letter}</Text>
            </TouchableOpacity>
          ) : null
        )}
      </View>

      {/* Stats & Reset */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          Correct: {stats.correct} | Wrong: {stats.wrong} | Total: {stats.total}
        </Text>
        <TouchableOpacity onPress={resetStats}>
          <Text style={styles.resetText}>Reset Stats</Text>
        </TouchableOpacity>
      </View>

      {/* Modal */}
      <Modal transparent visible={modalVisible} animationType="none">
        <View style={styles.modalBackground}>
          <Animated.View
            style={[
              styles.modalContainer,
              modalType === 'correct' ? styles.correctBox : styles.wrongBox,
              { transform: [{ scale: modalScale }] },
            ]}
          >
            <Text style={styles.modalText}>{modalMessage}</Text>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1c1f26', padding: 20, alignItems: 'center' },
  topBar: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginBottom: 20, marginTop: 20 },
  stats: { flexDirection: 'row', alignItems: 'center' },
  statText: { color: '#fff', marginLeft: 5, fontWeight: 'bold' },
  levelText: { fontSize: 24, color: '#fff', fontWeight: 'bold', marginBottom: 30 },
  wordContainer: { flexDirection: 'row', marginBottom: 50, flexWrap: 'wrap', justifyContent: 'center', gap: 5 },
  box: { width: 50, height: 50, marginHorizontal: 5, borderWidth: 2, borderColor: '#fff', justifyContent: 'center', alignItems: 'center', borderRadius: 5 },
  boxText: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
  lettersContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  letterButton: { width: 50, height: 50, margin: 5, backgroundColor: '#2a2d38', justifyContent: 'center', alignItems: 'center', borderRadius: 5 },
  letterText: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
  statsContainer: { marginTop: 20, alignItems: 'center' },
  statsText: { fontSize: 12, color: '#ccc', marginBottom: 5 },
  resetText: { fontSize: 12, color: '#1e90ff' },
  modalBackground: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContainer: { padding: 20, borderRadius: 10, minWidth: '60%', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
  correctBox: { backgroundColor: '#28a745' },
  wrongBox: { backgroundColor: '#ff6b6b' },
  modalText: { color: '#fff', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});