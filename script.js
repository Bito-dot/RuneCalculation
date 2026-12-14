// Extended Suffix Parser & Formatter (up to Quadragintillions)
const SUFFIXES = [
    { suffix: "NoOg", value: 1e270 },
    { suffix: "OcOg", value: 1e267 },
    { suffix: "SpOg", value: 1e264 },
    { suffix: "SxOg", value: 1e261 },
    { suffix: "QnOg", value: 1e258 },
    { suffix: "QdOg", value: 1e255 },
    { suffix: "TOg", value: 1e252 },
    { suffix: "DOg", value: 1e249 },
    { suffix: "UOg", value: 1e246 },
    { suffix: "Og", value: 1e243 },
    { suffix: "NoSg", value: 1e240 },
    { suffix: "OcSg", value: 1e237 },
    { suffix: "SpSg", value: 1e234 },
    { suffix: "SxSg", value: 1e231 },
    { suffix: "QnSg", value: 1e228 },
    { suffix: "QdSg", value: 1e225 },
    { suffix: "TSg", value: 1e222 },
    { suffix: "DSg", value: 1e219 },
    { suffix: "USg", value: 1e216 },
    { suffix: "Sg", value: 1e213 },
    { suffix: "Nosg", value: 1e210 },
    { suffix: "Ocsg", value: 1e207 },
    { suffix: "Spsg", value: 1e204 },
    { suffix: "Sxsg", value: 1e201 },
    { suffix: "Qnsg", value: 1e198 },
    { suffix: "Qdsg", value: 1e195 },
    { suffix: "Tsg", value: 1e192 },
    { suffix: "Dsg", value: 1e189 },
    { suffix: "Usg", value: 1e186 },
    { suffix: "sg", value: 1e183 },
    { suffix: "NoQg", value: 1e180 },
    { suffix: "OcQg", value: 1e177 },
    { suffix: "SpQg", value: 1e174 },
    { suffix: "SxQg", value: 1e171 },
    { suffix: "QnQg", value: 1e168 },
    { suffix: "QdQg", value: 1e165 },
    { suffix: "TQg", value: 1e162 },
    { suffix: "DQg", value: 1e159 },
    { suffix: "UQg", value: 1e156 },
    { suffix: "Qg", value: 1e153 },
    { suffix: "Noqg", value: 1e150 },
    { suffix: "Ocqg", value: 1e147 },
    { suffix: "Spqg", value: 1e144 },
    { suffix: "Sxqg", value: 1e141 },
    { suffix: "Qnqg", value: 1e138 },
    { suffix: "Qdqg", value: 1e135 },
    { suffix: "Tqg", value: 1e132 },
    { suffix: "Dqg", value: 1e129 },
    { suffix: "Uqg", value: 1e126 },
    { suffix: "qg", value: 1e123 },
    { suffix: "NoTg", value: 1e120 },
    { suffix: "OcTg", value: 1e117 },
    { suffix: "SpTg", value: 1e114 },
    { suffix: "SxTg", value: 1e111 },
    { suffix: "QnTg", value: 1e108 },
    { suffix: "QdTg", value: 1e105 },
    { suffix: "TTg", value: 1e102 },
    { suffix: "DTg", value: 1e99 },
    { suffix: "UTg", value: 1e96 },
    { suffix: "Tg", value: 1e93 },
    { suffix: "NoVt", value: 1e90 },
    { suffix: "OcVt", value: 1e87 },
    { suffix: "SpVt", value: 1e84 },
    { suffix: "SxVt", value: 1e81 },
    { suffix: "QnVt", value: 1e78 },
    { suffix: "QdVt", value: 1e75 },
    { suffix: "TVt", value: 1e72 },
    { suffix: "DVt", value: 1e69 },
    { suffix: "UVt", value: 1e66 },
    { suffix: "Vt", value: 1e63 },
    { suffix: "NoDe", value: 1e60 },
    { suffix: "OcDe", value: 1e57 },
    { suffix: "SpDe", value: 1e54 },
    { suffix: "SxDe", value: 1e51 },
    { suffix: "QnDe", value: 1e48 },
    { suffix: "QdDe", value: 1e45 },
    { suffix: "TDe", value: 1e42 },
    { suffix: "DDe", value: 1e39 },
    { suffix: "UDe", value: 1e36 },
    { suffix: "De", value: 1e33 },
    { suffix: "No", value: 1e30 },
    { suffix: "Oc", value: 1e27 },
    { suffix: "Sp", value: 1e24 },
    { suffix: "Sx", value: 1e21 },
    { suffix: "Qn", value: 1e18 },
    { suffix: "Qd", value: 1e15 },
    { suffix: "T", value: 1e12 },
    { suffix: "B", value: 1e9 },
    { suffix: "M", value: 1e6 },
    { suffix: "k", value: 1e3 }
];

function parseSuffixNumber(input) {
    if (!input) return 0;
    let str = input.toString().trim();

    for (let s of SUFFIXES) {
        let regex = new RegExp(`^([0-9.]+)\\s*${s.suffix}$`);
        let match = str.match(regex);
        if (match) {
            let numPart = parseFloat(match[1]);
            return isNaN(numPart) ? 0 : numPart * s.value;
        }
    }

    let val = parseFloat(str);
    return isNaN(val) ? 0 : val;
}

function formatSuffixNumber(num) {
    if (num === 0) return "0";
    if (num < 1) {
        return num < 0.001 ? num.toExponential(2) : num.toFixed(2);
    }
    if (num < 1000) return num.toFixed(2).replace(/\.00$/, '');

    for (let s of SUFFIXES) {
        if (num >= s.value) {
            return (num / s.value).toFixed(2).replace(/\.00$/, '') + s.suffix;
        }
    }
    return num.toExponential(2);
}

function formatTime(seconds) {
    if (seconds <= 0) return "Instant";
    if (seconds < 60) return `${seconds.toFixed(2)} seconds`;

    const minutes = seconds / 60;
    if (minutes < 60) return `${minutes.toFixed(2)} minutes`;

    const hours = minutes / 60;
    if (hours < 24) return `${hours.toFixed(2)} hours`;

    const days = hours / 24;
    if (days < 7) return `${days.toFixed(2)} days`;

    const weeks = days / 7;
    if (weeks < 4.345) return `${weeks.toFixed(2)} weeks`;

    const months = days / 30.4375;
    if (months < 12) return `${months.toFixed(2)} months`;

    const years = days / 365.25;
    if (years < 1e6) return `${years.toFixed(2)} years`;

    return `${formatSuffixNumber(years)} years`;
}

// Unified Game Data - Prisms integrated directly into Realm Categories
const gameData = {
    "Realm 1": {
        "Basic": [
            { name: "Rookie", maxLevel: 500, baseOdds: 1.25, type: "Normal", maxStats: { oof: "x101", rebirth: "x10" } },
            { name: "Learner", maxLevel: 400, baseOdds: 6.67, type: "Normal", maxStats: { rebirth: "x61", runeLuck: "x1.5" } },
            { name: "Trained", maxLevel: 300, baseOdds: 33.29, type: "Normal", maxStats: { oof: "x151", rebirth: "x61", fire: "x46", runeBulk: "+5" } },
            { name: "Skilled", maxLevel: 200, baseOdds: 200, type: "Normal", maxStats: { oof: "x501", fire: "x51", runeLuck: "x1.75" } },
            { name: "Expert", maxLevel: 150, baseOdds: "50k", type: "Normal", maxStats: { oof: "x751", fire: "x114", runeSpeed: "x1.5", runeBulk: "x3" } },
            { name: "Master", maxLevel: 115, baseOdds: "1M", type: "Normal", maxStats: { oof: "x1.73k", rebirth: "x576", fire: "x116", blaze: "x24", runeBulk: "+10" } },
            { name: "Grandmaster", maxLevel: 95, baseOdds: "40M", type: "Normal", maxStats: { oof: "x4.75k", rebirth: "x72.3", runeSpeed: "x1.5", runeBulk: "x4" } },
            { name: "Celestial", maxLevel: 75, baseOdds: "625B", type: "Normal", maxStats: { oof: "x56.3k", fire: "x1.12k", rebirth: "x5.63k", blaze: "x151", runeBulk: "x21", runeLuck: "x4" } },
            { name: "Immortal", maxLevel: 50, baseOdds: "500Sp", type: "Normal", maxStats: { oof: "x125k", fire: "x2.5k", rebirth: "x12.5k", blaze: "x251", runeBulk: "x31", runeLuck: "x6" } },
            { name: "Shadow", maxLevel: 5, baseOdds: "2.5Sx", type: "Noobinial", maxStats: { oof: "x501", blaze: "x76", prism: "x1.25", coin: "x3.5", runeBulk: "x51", bread: "x26" } },
            { name: "Phantom", maxLevel: 20, baseOdds: "2.5Oc", type: "Noobinial", maxStats: { oof: "20k", fire: "x1k", cash: "x2k", prism: "x1.35", runeBulk: "x501", bread: "x101" } },
            { name: "Atomic", maxLevel: 20, baseOdds: "300QdDe", type: "Noobinial", maxStats: { oof: "x20k", fire: "x2k", cash: "x5k", prism: "x1.25", tierLuck: "x51", tierBulk: "x26", bread: "x101" } },
            { name: "Chronos Core", maxLevel: 3, baseOdds: "3.5QnDe", type: "Noobinial", bg: "linear-gradient(135deg, #0f172a 0%, #312e81 40%, #0284c7 70%, #38bdf8 100%)", maxStats: { fire: "x3k", cash: "x1.05k", prism: "x1.14", runeBulk: "x41", tierBulk: "x61", hackPoints: "x4", wheat: "x16" } }
        ],
        "Super": [
            { name: "Initiate", maxLevel: 1500, baseOdds: 1.11, type: "Normal", maxStats: { oof: "x1.5k", fire: "x751" } },
            { name: "Adept", maxLevel: 1500, baseOdds: 13.3, type: "Normal", maxStats: { blaze: "x976", runeBulk: "x2.5" } },
            { name: "Veteran", maxLevel: 1500, baseOdds: 50, type: "Normal", maxStats: { oof: "x12.8k", rebirth: "x751", runeLuck: "x2.5" } },
            { name: "Elite", maxLevel: 250, baseOdds: "5k", type: "Normal", maxStats: { rebirth: "x1.25k", cash: "x189", runeSpeed: "x1.5" } },
            { name: "Champion", maxLevel: 175, baseOdds: "200k", type: "Normal", maxStats: { oof: "2.63k", fire: "x176", cash: "x290", runeSpeed: "x1.5" } },
            { name: "Ascended", maxLevel: 125, baseOdds: "2M", type: "Normal", maxStats: { fire: "x251", cash: "x314", runeLuck: "x3", runeSpeed: "x1.5", runeBulk: "+3" } },
            { name: "Transcendent", maxLevel: 100, baseOdds: "50M", type: "Normal", maxStats: { oof: "x3k", blaze: "x101", cash: "x401", runeLuck: "x3", runeBulk: "x6", coin: "x4" } },
            { name: "Universal", maxLevel: 75, baseOdds: "20Qn", type: "Normal", maxStats: { oof: "x901", fire: "x1.12k", cash: "x901", runeLuck: "x4.5", runeBulk: "x8.5", tierLuck: "x51", coin: "x5.5" } },
            { name: "Omnipotent", maxLevel: 50, baseOdds: "12.5Oc", type: "Normal", maxStats: { blaze: "x2k", fire: "x2.25k", cash: "x2k", runeLuck: "x7", runeBulk: "x16" } },
            { name: "Eclipse", maxLevel: 10, baseOdds: "250Sx", type: "Noobinial", maxStats: { oof: "x1k", fire: "x251", prism: "x1.25", runeBulk: "x101", bread: "x51" } },
            { name: "Void", maxLevel: 25, baseOdds: "2.5No", type: "Noobinial", maxStats: { oof: "x25k", blaze: "x626", cash: "x2.5k", prism: "x1.35", runeLuck: "x3", runeBulk: "1k", bread: "x126" } },
            { name: "Primordial", maxLevel: 25, baseOdds: "5UDe", type: "Noobinial", maxStats: { oof: "x25k", rebirth: "x12.5k", fire: "2.5k", tierLuck: "x51", prismRuneSpeed: "x3.5", tierBulk: "x13.5", wheat: "x126", bread: "x76" } },
            { name: "Oblivion Sigil", maxLevel: 10, baseOdds: "300QnDe", type: "Noobinial", maxStats: { oof: "x1M", tierLuck: "x201", prismRuneSpeed: "x2.5", prism: "x1.1", runeSpeed: "x3", tierBulk: "x151", wheat: "x31", coin: "x3.5" } }
        ],
        "Advanced": [
            { name: "Little", maxLevel: 600, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x1.2k", wheat: "x3.5" } },
            { name: "Lesser", maxLevel: 500, baseOdds: "100k", type: "Normal", maxStats: { cash: "x251", rebirth: "x251", wheat: "x6" } },
            { name: "Standard", maxLevel: 400, baseOdds: "1M", type: "Normal", maxStats: { fire: "x201", cash: "x801", oof: "2k", bread: "x3.5" } },
            { name: "Greater", maxLevel: 300, baseOdds: "50M", type: "Normal", maxStats: { fire: "x451", rebirth: "x601", blaze: "x31", wheat: "x6" } },
            { name: "Superior", maxLevel: 200, baseOdds: "200M", type: "Normal", maxStats: { cash: "x601", oof: "x2k", bread: "x11" } },
            { name: "Prime", maxLevel: 150, baseOdds: "100B", type: "Normal", maxStats: { cash: "x751", rebirth: "x1.5k", blaze: "x76", runeLuck: "x2.5", wheat: "x16" } },
            { name: "Apex", maxLevel: 125, baseOdds: "1T", type: "Normal", maxStats: { fire: "x501", cash: "x939", oof: "x2.5k", runeBulk: "x4", runeLuck: "x3", bread: "x11" } },
            { name: "Ethereal", maxLevel: 100, baseOdds: "50T", type: "Normal", maxStats: { cash: "x1k", oof: "x2.75k", rebirth: "x3k", blaze: "x101", runeLuck: "x4", bread: "x16" } },
            { name: "Divine", maxLevel: 75, baseOdds: "200Qd", type: "Normal", maxStats: { fire: "x601", cash: "x939", oof: "2.63k", blaze: "x151", coin: "x5", runeBulk: "x7", runeLuck: "x5" } },
            { name: "Infinite", maxLevel: 50, baseOdds: "17.5Oc", type: "Normal", maxStats: { oof: "x2.5k", rebirth: "x2k", fire: "x501", cash: "x751", blaze: "x151", runeBulk: "x11", runeLuck: "x6", bread: "x26" } },
            { name: "Abyss", maxLevel: 15, baseOdds: "25Sp", type: "Noobinial", maxStats: { oof: "x1.5k", cash: "x601", prism: "x1.25", runeLuck: "x3", runeBulk: "x189", bread: "x76" } },
            { name: "Enigma", maxLevel: 30, baseOdds: "2.5De", type: "Noobinial", maxStats: { oof: "x30k", fire: "x1.5k", blaze: "x751", prism: "x1.35", runeBulk: "x2.5k", bread: "x151" } },
            { name: "Seraphim's Tear", maxLevel: 6, baseOdds: "100TDe", type: "Noobinial", maxStats: { oof: "x60k", rebirth: "x3k", fire: "x601", tierLuck: "x19", tierBulk: "x13", wheat: "x31", bread: "x19" } },
            { name: "Aetherion", maxLevel: 4, baseOdds: "12.5SxDe", type: "Noobinial", maxStats: { oof: "x40k", fire: "x4k", hackPoints: "x3", prism: "x1.14", tierBulk: "x101", tierLuck: "x61", coin: "x5" } }
        ],
        "Hacker": [
            { name: "Script", maxLevel: 600, baseOdds: 1.01, type: "Normal", maxStats: { hackPoints: "x7.5", oof: "x1.2k", wheat: "x4" } },
            { name: "Protocol", maxLevel: 500, baseOdds: "100Qd", type: "Normal", maxStats: { hackPoints: "x7.5", oof: "x2.5k", cash: "x751", wheat: "x7" } },
            { name: "Cipher", maxLevel: 400, baseOdds: "10Sx", type: "Normal", maxStats: { hackPoints: "x10", rebirth: "x601", fire: "x201", bread: "x6", runeSpeed: "x1.1" } },
            { name: "Exploit", maxLevel: 300, baseOdds: "1000Sp", type: "Normal", maxStats: { hackPoints: "x13", oof: "x3k", rebirth: "x901", wheat: "x11" } },
            { name: "Kernel", maxLevel: 200, baseOdds: "1No", type: "Normal", maxStats: { hackPoints: "x21", cash: "x1k", bread: "x16" } },
            { name: "Root", maxLevel: 150, baseOdds: "1De", type: "Normal", maxStats: { hackPoints: "x51", oof: "x3.75k", blaze: "x76", wheat: "x26", runeBulk: "x1.5" } },
            { name: "Backdoor", maxLevel: 125, baseOdds: "1UDe", type: "Normal", maxStats: { hackPoints: "x101", fire: "x626", cash: "x1.25k", runeSpeed: "x1.2" } },
            { name: "Rootkit", maxLevel: 20, baseOdds: "1000Sp", type: "Noobinial", maxStats: { oof: "x10k", cash: "x2k", rebirth: "x2k", bread: "x501", hackPoints: "x5", runeBulk: "x2", runeLuck: "x2" } },
            { name: "Masterkey", maxLevel: 30, baseOdds: "20Oc", type: "Noobinial", maxStats: { oof: "x60k", fire: "x6k", blaze: "x3k", wheat: "x1.5k", coin: "x1.5k", hackPoints: "x6", runeBulk: "x2.5", runeLuck: "x2.5" } },
            { name: "Stuxnet", maxLevel: 22, baseOdds: "52.4No", type: "Noobinial", maxStats: { oof: "x440k", fire: "x11k", coin: "x56", hackPoints: "x4", tierBulk: "x155", tierLuck: "x111", prism: "x1.25" } },
            { name: "Glitched", maxLevel: 25000, baseOdds: "50Vt", type: "Normal", maxStats: { hackPoints: "x2.5M", fire: "x12.5k", ash: "x7.5k", planks: "x5k", runeLuck: "x1.25" } },
            { name: "Firewall", maxLevel: 8000, baseOdds: "20TVt", type: "Normal", maxStats: { hackPoints: "x120k", wood: "x3.2k", bread: "x80k", bones: "x4", runeLuck: "x1.3" } },
            { name: "Connor Hacked it", maxLevel: "5B", baseOdds: "75SxVt", type: "Normal", maxStats: { hackPoints: "x251", oof: "x51", bones: "x3", sand: "x16", shovelDamage: "x51", souls: "x6", runeLuck: "x2.25" } },
            { name: "Anti-Cheat", maxLevel: 200, baseOdds: "2OcVt", type: "Normal", maxStats: { hackPoints: "x4k", souls: "x7", cash: "x401", meat: "x3.5", coin: "x11", runeLuck: "x1.25", prism: "x1.05", runeBulk: "x1.25" } },
            { name: "Unstoppable Virus", maxLevel: 40, baseOdds: "1DVt", type: "Noobinial", maxStats: { oof: "x21", hackPoints: "x51", souls: "x81", tierLuck: "x11", prism: "x1.3", runeBulk: "x1.25", prismRuneBulk: "x1.75", prismRuneLuck: "x21" } }
        ],
        "Pro Hacker": [
            { name: "Network", maxLevel: "N/A", baseOdds: 1.01, type: "Normal" },
            { name: "Security", maxLevel: "N/A", baseOdds: "1NoVt", type: "Normal" },
            { name: "WLAN", maxLevel: "N/A", baseOdds: "100QnTg", type: "Normal" },
            { name: "Cryptography", maxLevel: "N/A", baseOdds: "10Dqg", type: "Normal" },
            { name: "Encryption", maxLevel: "N/A", baseOdds: "1Noqg", type: "Normal" },
            { name: "Decryption", maxLevel: "N/A", baseOdds: "10QnQg", type: "Normal" },
            { name: "Ceasar", maxLevel: "N/A", baseOdds: "1.5SpQg", type: "Normal" },
            { name: "Affine", maxLevel: "N/A", baseOdds: "10SpQg", type: "Normal" },
            { name: "Hill", maxLevel: "N/A", baseOdds: "75SpQg", type: "Normal" },
            { name: "Brute Force", maxLevel: "N/A", baseOdds: "5QnTg", type: "Noobinial" },
            { name: "DDOS Attack", maxLevel: "N/A", baseOdds: "20QnTg", type: "Noobinial" },
            { name: "SQL Injection", maxLevel: "N/A", baseOdds: "100QnTg", type: "Noobinial" },
            { name: "Unstoppable Hacker", maxLevel: "N/A", baseOdds: "500QnTg", type: "Noobinial" },
        ],
        "Cosmic Prism": [
            { name: "Lucent", maxLevel: 5000, baseOdds: 2.5, type: "Prism", maxStats: { oof: "x57.3k", cash: "x57.3k", bread: "x1.14k" } },
            { name: "Chroma", maxLevel: 4500, baseOdds: 4, type: "Prism", maxStats: { oof: "x370k", tierBulk: "x16", runeBulk: "x11" } },
            { name: "Fractal", maxLevel: 135, baseOdds: 20, type: "Prism", maxStats: { prismRuneBulk: "+100", blaze: "x101", wheat: "x16" } },
            { name: "Refraction", maxLevel: 3500, baseOdds: 100, type: "Prism", maxStats: { prismRuneSpeed: "x3", fire: "x101", oof: "x1.4M", tierLuck: "x11", runeBulk: "x11" } },
            { name: "Tessellation", maxLevel: 3000, baseOdds: 200, type: "Prism", maxStats: { prismRuneBulk: "+220", oof: "x1.8M", blaze: "x101", bread: "x6k", runeBulk: "x11" } },
            { name: "Hyperlight", maxLevel: 2500, baseOdds: 333, type: "Prism", maxStats: { prismRuneSpeed: "x4", cash: "x501", oof: "x5M", tierBulk: "x11", runeBulk: "x11" } },
            { name: "Prism God", maxLevel: 2000, baseOdds: "1k", type: "Prism", maxStats: { prismRuneBulk: "+400", fire: "x501", oof: "x10M", runeBulk: "x2.5" } },
            { name: "Voidglass", maxLevel: 75, baseOdds: "1M", type: "Prism", maxStats: { prismRuneSpeed: "x2.33", prismRuneBulk: "+375", cash: "x1.88k", oof: "x750k", tierBulk: "x21" } },
            { name: "Godshard", maxLevel: 25, baseOdds: "100M", type: "Noobinial Prism", maxStats: { prismRuneSpeed: "x19", prismRuneBulk: "+1.25k", oof: "x2.5M", bread: "x51", coin: "x13.5" } },
            { name: "Ultimate Shard", maxLevel: 25, baseOdds: "250B", type: "Noobinial Prism", maxStats: { prism: "x1.5", cash: "x1.25k", oof: "x25M", bread: "x51", coin: "x13.5", runeBulk: "x2.25", tierLuck: "x51" } }
        ],
        "Awakend": [
            { name: "Potential", maxLevel: 111, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x51", hackPoints: "x28.8", water: "x28.8", gem: "x28.8", planks: "x28.8", tierLuck: "x6.55", coin: "x2.11", seaPoints: "x1.5" } },
            { name: "Limitless", maxLevel: 500, baseOdds: "1QdVt", type: "Normal", maxStats: { oof: "x326", coin: "x11", yang: "x26", alienCash: "x3" } },
            { name: "Incomparable", maxLevel: 550, baseOdds: "1SpVt", type: "Normal", maxStats: { oof: "x691", coin: "x17.5", yin: "x28.5", chips: "x3" } },
            { name: "Unfathomable", maxLevel: 850, baseOdds: "1000NoVt", type: "Normal", maxStats: { oof: "x1.5k", coin: "x35", yang: "x86", pearl: "x851" } },
            { name: "Unmatched", maxLevel: 1333, baseOdds: "1.0e102", type: "Normal", maxStats: { oof: "x2.75k", coin: "x67.7", yin: "x134", trashCash: "x13.3k" } },
            { name: "Unbelievable", maxLevel: 2000, baseOdds: "1.0e111", type: "Normal", maxStats: { oof: "x4.5k", coin: "x121", yang: "x301", seaPoints: "x401" } },
            { name: "Untouchable", maxLevel: 5000, baseOdds: "1.0e120", type: "Normal", maxStats: { oof: "x7.5k", coin: "x351", yin: "x751", fire: "x15k", cash: "x50k", seaPoints: "x51" } },
            { name: "Unstoppable", maxLevel: 10000, baseOdds: "1.0e129", type: "Normal", maxStats: { oof: "x15k", coin: "x801", yang: "x2k", yin: "x1.5k", seaPoints: "x201", blaze: "x301", fire: "x10k", cash: "x10k" } },
            { name: "Unrivaled", maxLevel: 12000, baseOdds: "1.0e138", type: "Normal", maxStats: { oof: "x12.5k", coin: "x10.8k", fire: "x3k", cash: "x3k", seaPoints: "x21", yang: "x3k", yin: "x2.4k" } },
            { name: "Unconquerable", maxLevel: 35000, baseOdds: "1.0e147", type: "Normal", maxStats: { oof: "x2.5k", runeBulk: "x1.05", seaPoints: "x35k", tierLuck: "x2k", swordDamage: "x6", yang: "x8.75k", yin: "x7k", coin: "x3.5k" } },
            { name: "Unforgettable", maxLevel: 100000, baseOdds: "1.0e156", type: "Normal", maxStats: { oof: "x1.5k", fire: "x1M", blaze: "x1M", cash: "x1M", tierLuck: "x10k", tierBulk: "x3", runeBulk: "x1.25", runeLuck: "x1.25" } },
            { name: "Otherworldly", maxLevel: 15000, baseOdds: "1.5UTg", type: "Noobinial", maxStats: { oof: "x1k", tierLuck: "x10k", tierBulk: "x3.5", yin: "x375k", runeBulk: "x1.35", runeLuck: "x1.35", coin: "x375k", prismRuneBulk: "x1.25" } },
            { name: "Cosmic Origin", maxLevel: 10000, baseOdds: "10QdTg", type: "Noobinial", maxStats: { oof: "x101", tierLuck: "x101", tierBulk: "x1.5", authority: "x11", runeBulk: "x1.5", runeLuck: "x1.5", coin: "x100k", thunder: "x25" } },
        ]
    },
    "Realm 2": {
        "Snowy": [
            { name: "Snow", maxLevel: 500, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x1k", water: "x16" } },
            { name: "Frost", maxLevel: 400, baseOdds: "1Qn", type: "Normal", maxStats: { oof: "x2k", ice: "x16" } },
            { name: "Ice", maxLevel: 300, baseOdds: "100Qn", type: "Normal", maxStats: { oof: "x2.25k", water: "x21", ice: "x26", runeLuck: "x2" } },
            { name: "Hail", maxLevel: 200, baseOdds: "2Sx", type: "Normal", maxStats: { water: "x31", ice: "x31", coin: "x4" } },
            { name: "Glacier", maxLevel: 150, baseOdds: "100Sp", type: "Normal", maxStats: { oof: "1.5k", ice: "x41", runeSpeed: "x1.5", runeBulk: "x2", runeLuck: "x1.75" } },
            { name: "Blizzard", maxLevel: 115, baseOdds: "500DDe", type: "Normal", maxStats: { water: "x47", ice: "x58.5", ash: "x18.2", runeBulk: "x2" } },
            { name: "Tundra", maxLevel: 95, baseOdds: "2QdDe", type: "Normal", maxStats: { oof: "x1.19k", wood: "x72.3", water: "x5", fire: "x951", ash: "x24.8", runeSpeed: "x1.5" } },
            { name: "Arctic", maxLevel: 75, baseOdds: "400OcDe", type: "Normal", maxStats: { oof: "x1.19k", water: "x5", fire: "x951", runeLuck: "x1.5" } },
            { name: "Permafrost", maxLevel: 50, baseOdds: "190Vt", type: "Normal", maxStats: { oof: "x751", ice: "x38.5", wood: "x101", fire: "x500k", ash: "x51", runeLuck: "x5" } },
            { name: "Whiteout", maxLevel: 10, baseOdds: "500SxDe", type: "Noobinial", maxStats: { oof: "x501", ice: "x8.5", wood: "x61", gems: "x7.5", ash: "x9.5", runeBulk: "x3.5" } },
            { name: "Icebound", maxLevel: 15, baseOdds: "500SpDe", type: "Noobinial", maxStats: { oof: "x1.12k", ice: "x16", tierLuck: "x151", gems: "x12.3", oreDamage: "x8.5", runeSpeed: "x2.88" } },
            { name: "Everfrost", maxLevel: 10, baseOdds: "150OcDe", type: "Noobinial", maxStats: { oof: "x1k", ice: "x31", prism: "x1.5", gems: "x11", oreDamage: "x7.75", runeBulk: "x4.25" } }
        ],
        "Deepcore": [
            { name: "Dust", maxLevel: 500, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x1k", oreStats: "x3" } },
            { name: "Pebble", maxLevel: 400, baseOdds: "10Sx", type: "Normal", maxStats: { gems: "x7", oof: "x801", oreStats: "x2.1", ice: "x11" } },
            { name: "Hollow", maxLevel: 300, baseOdds: "20Sx", type: "Normal", maxStats: { fire: "x15k", oreDamage: "x1.14", gems: "x5", ice: "x21" } },
            { name: "Echo", maxLevel: 200, baseOdds: "10Sp", type: "Normal", maxStats: { oof: "x801", oreStats: "x2.5", runeLuck: "x2", ice: "x51" } },
            { name: "Stalagmite", maxLevel: 150, baseOdds: "200Sp", type: "Normal", maxStats: { oof: "x601", oreDamage: "x1.14", gems: "x2.5", fire: "x38.5", ice: "x81" } },
            { name: "Cavern", maxLevel: 115, baseOdds: "50Oc", type: "Normal", maxStats: { oof: "x864", gems: "x2.5", water: "x38", runeLuck: "x2" } },
            { name: "Crystalborn", maxLevel: 95, baseOdds: "10No", type: "Normal", maxStats: { oreDamage: "x1.14", oreStats: "x2", ice: "x24.8", runeLuck: "x2.25" } },
            { name: "Earthshaker", maxLevel: 75, baseOdds: "10De", type: "Normal", maxStats: { gems: "x57.3", oreDamage: "x2.5", runeBulk: "x6", runeSpeed: "x2" } },
            { name: "Golemheart", maxLevel: 50, baseOdds: "100UDe", type: "Normal", maxStats: { gems: "x126", oreDamage: "x16", oof: "x500k", runeLuck: "x6" } },
            { name: "Stone Titan", maxLevel: 15, baseOdds: "10No", type: "Noobinial", maxStats: { gems: "x46", oreStats: "x8.5", oof: "x751", oreDamage: "x2.25", tierBulk: "x46" } },
            { name: "Cave Guardian", maxLevel: 25, baseOdds: "7.5De", type: "Noobinial", maxStats: { gems: "x26", oreStats: "x16", oof: "x2.5k", runeSpeed: "x1.5", tierLuck: "x51" } },
            { name: "Deep Spirit", maxLevel: 30, baseOdds: "250De", type: "Noobinial", maxStats: { gems: "x61", prism: "x1.2", oreDamage: "x2", tierBulk: "x46", tierLuck: "x76" } }
        ],
        "Shard": [
            { name: "Air Shard", maxLevel: 75, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x4", gems: "x15", stars: "x151" } },
            { name: "Water Shard", maxLevel: 250, baseOdds: "1.5QdVt", type: "Normal", maxStats: { gems: "x16", oreStats: "x3", ice: "x250B", oof: "x8.5" } },
            { name: "Earth Shard", maxLevel: 240, baseOdds: "400QnVt", type: "Normal", maxStats: { coin: "x13", oof: "x13", oreStats: "x10", stars: "x73", sand: "x240B" } },
            { name: "Fire Shard", maxLevel: 230, baseOdds: "75SpVt", type: "Normal", maxStats: { gems: "x10", stars: "x93", oof: "x17.1", moon: "x12.5", chips: "x7" } },
            { name: "Ice Shard", maxLevel: 200, baseOdds: "12NoVt", type: "Normal", maxStats: { gems: "x15", oof: "x19", oreStats: "x4.75", stars: "x71", runeLuck: "x1.5", oreDamage: "x1.25" } },
            { name: "Poison Shard", maxLevel: 185, baseOdds: "125UTg", type: "Normal", maxStats: { gems: "x21", oreStats: "x2", stars: "x93.5", planets: "x10.19", oof: "x17.7" } },
            { name: "Metal Shard", maxLevel: 175, baseOdds: "1.5e104", type: "Normal", maxStats: { oreStats: "x5", coin: "x18.5", oof: "x18.5", stars: "x132", runeLuck: "x1.5" } },
            { name: "Light Shard", maxLevel: 160, baseOdds: "3.2e106", type: "Normal", maxStats: { oreDamage: "x2.5", oof: "x25", stars: "x121", coin: "x9", blackholes: "x9", oreStats: "x3", hackPoints: "x10" } },
            { name: "Shadow Shard", maxLevel: 150, baseOdds: "4.0e108", type: "Normal", maxStats: { oreStats: "x4", oof: "x31", stars: "x226", gems: "x2", coin: "x31", runeLuck: "x16", hackPoints: "x16" } },
            { name: "Galactic Shard", maxLevel: 100, baseOdds: "5QdVt", type: "Noobinial", maxStats: { gems: "x101", prism: "x1.05", oreDamage: "x1.5", oof: "x51", stars: "x2.5k", alienCash: "x201", planets: "x501", oreStats: "x2" } },
            { name: "Elemental Shard", maxLevel: 75, baseOdds: "100QdVt", type: "Noobinial", maxStats: { gems: "x189", tierLuck: "x4.75", knowledge: "x16", oreDamage: "x6", stars: "x150k", alienCash: "x151", planets: "x751", runeBulk: "x2" } },
            { name: "Dragon Shard", maxLevel: 50, baseOdds: "2QnVt", type: "Noobinial", maxStats: { gems: "x251", tierLuck: "x11", knowledge: "x26", oof: "x251", chips: "x26", alienCash: "x126", runeSpeed: "x1.5", runeBulk: "x1.75" } }
        ],
        "Winter": [
            { name: "Icey", maxLevel: 145, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x37.29", water: "x1.67k" } },
            { name: "Snowflake", maxLevel: 150, baseOdds: "1OcVt", type: "Normal", maxStats: { oof: "x76", water: "x1.2k", ice: "x226" } },
            { name: "Cold", maxLevel: 155, baseOdds: "10DTg", type: "Normal", maxStats: { oof: "x117", ice: "x776", water: "x195" } },
            { name: "Freezing", maxLevel: 160, baseOdds: "100SxTg", type: "Normal", maxStats: { oof: "x161", water: "x2.4k", ice: "x33" } },
            { name: "Frozen", maxLevel: 165, baseOdds: "1000qg", type: "Normal", maxStats: { oof: "x207", ice: "x496" } },
            { name: "The North", maxLevel: 170, baseOdds: "10Qnqg", type: "Normal", maxStats: { oof: "x256", water: "x299", ice: "x341" } },
            { name: "Snowman", maxLevel: 175, baseOdds: "100Noqg", type: "Normal", maxStats: { oof: "x307", ice: "x325", water: "x1.84k" } },
            { name: "Ice Age", maxLevel: 180, baseOdds: "1QdQg", type: "Normal", maxStats: { oof: "x361", water: "x1.17k", ice: "x433" } },
            { name: "Frozen Water", maxLevel: 185, baseOdds: "10OcQg", type: "Normal" },
            { name: "Winter Wonder", maxLevel: "N/A", baseOdds: "3Qdsg", type: "Normal" },
            { name: "Frostwave", maxLevel: "N/A", baseOdds: "2qg", type: "Noobinial" },
            { name: "Absolute Zero", maxLevel: "N/A", baseOdds: "5qg", type: "Noobinial" }
        ],
        "Lumber Jack": [
            { name: "Tree", maxLevel: 170, baseOdds: 1.01, type: "Normal" },
            { name: "Sap", maxLevel: 175, baseOdds: "20OcVt", type: "Normal" },
            { name: "Log", maxLevel: 180, baseOdds: "35TTg", type: "Normal" },
            { name: "Timber", maxLevel: 185, baseOdds: "60OcTg", type: "Normal" },
            { name: "Stick", maxLevel: 190, baseOdds: "100Tqg", type: "Normal" },
            { name: "Hardwood", maxLevel: 195, baseOdds: "150Ocqg", type: "Normal" },
            { name: "Forest", maxLevel: 200, baseOdds: "225TQg", type: "Normal" },
            { name: "Woodland", maxLevel: 205, baseOdds: "300OcQg", type: "Normal" },
            { name: "Stump", maxLevel: 210, baseOdds: "17.5Qdsg", type: "Normal" },
            { name: "Deepwood", maxLevel: 215, baseOdds: "200Qdsg", type: "Normal" },
            { name: "Legend of the Woods", maxLevel: "N/A", baseOdds: "10qg", type: "Noobinial" },
            { name: "Ashes of a God", maxLevel: "N/A", baseOdds: "30qg", type: "Noobinial" }
        ]
    },
    "Realm 3": {
        "Dunes": [
            { name: "Marrow", maxLevel: 500, baseOdds: 1.01, type: "Normal", maxStats: { meat: "x101", gems: "x6", oof: "x1.25k" } },
            { name: "Femur", maxLevel: 350, baseOdds: "333k", type: "Normal", maxStats: { bones: "x101", swordDamage: "x2.5", wood: "x4.5" } },
            { name: "Skull", maxLevel: 200, baseOdds: "1B", type: "Normal", maxStats: { meat: "x121", planks: "x31", oof: "x1k" } },
            { name: "Dune", maxLevel: 200, baseOdds: "375B", type: "Normal", maxStats: { meat: "x121", runeLuck: "x3.5", oof: "x1.4k", bones: "x31" } },
            { name: "Oasis", maxLevel: 200, baseOdds: "43.5Qd", type: "Normal", maxStats: { water: "x31", oof: "x2k", bones: "x31" } },
            { name: "Mirage", maxLevel: 200, baseOdds: "250Qn", type: "Normal", maxStats: { water: "x81", oof: "x3k", meat: "x29", tierLuck: "x31", swordDamage: "x3" } },
            { name: "Sunspire", maxLevel: 200, baseOdds: "4.29Sp", type: "Normal", maxStats: { ice: "x31", oof: "x3.5k", souls: "x6", runeLuck: "x2" } },
            { name: "Eternal Sand", maxLevel: 200, baseOdds: "5.08Oc", type: "Normal", maxStats: { souls: "x31", oof: "x31", meat: "x31", bones: "x31", ash: "x31", runeSpeed: "x1.45" } },
            { name: "Sphinx", maxLevel: 7500, baseOdds: "30DDe", type: "Noobinial", maxStats: { souls: "x15k", oof: "x75k", meat: "x18.79k", bones: "x7.5M", tierLuck: "x6", runeSpeed: "x2" } },
            { name: "Anubis", maxLevel: 50, baseOdds: "75NoDe", type: "Noobinial", maxStats: { souls: "251", oof: "5k", tierLuck: "x26", bones: "x26", sand: "x51", runeSpeed: "x4.75" } },
            { name: "Ancient Fragment", maxLevel: 65, baseOdds: "35Vt", type: "Noobinial", maxStats: { souls: "x131", sand: "x4", runeBulk: "x2.5", oof: "x326", tierLuck: "x17.3", bones: "x4.25" } }
        ],
        "Sunfire": [
            { name: "Ashen", maxLevel: 6500, baseOdds: 1.01, type: "Normal", maxStats: { souls: "x3", oof: "x1.3k" } },
            { name: "Parched", maxLevel: 6000, baseOdds: "43.5M", type: "Normal", maxStats: { bones: "x46", oof: "x6k" } },
            { name: "Cactus", maxLevel: 5500, baseOdds: "6.9B", type: "Normal", maxStats: { oof: "x3.3k", bones: "x81", runeLuck: "x1.5" } },
            { name: "Scorch", maxLevel: 5000, baseOdds: "3.65T", type: "Normal", maxStats: { oof: "x3.75k", meat: "x91", tierLuck: "x100" } },
            { name: "Spark", maxLevel: 4500, baseOdds: "44.6Sx", type: "Normal", maxStats: { oof: "x5.63k", meat: "x61" } },
            { name: "Flare", maxLevel: 4250, baseOdds: "4.34Oc", type: "Normal", maxStats: { souls: "x5", oof: "x6.38k", bones: "x25", runeSpeed: "x1.5" } },
            { name: "Desert Jewel", maxLevel: 4000, baseOdds: "7.52UDe", type: "Normal", maxStats: { souls: "x6", oof: "x8k", runeBulk: "x1.5", tierLuck: "x6" } },
            { name: "Solar Titan", maxLevel: 3750, baseOdds: "2.67QdDe", type: "Normal", maxStats: { souls: "x41", oof: "x15k", tierBulk: "x6", tierLuck: "x16", runeLuck: "x3" } },
            { name: "Immortal Sun", maxLevel: 3500, baseOdds: "3.94SpDe", type: "Normal", maxStats: { souls: "x31", oof: "x350k", bones: "x36", runeBulk: "x1.5", runeLuck: "x3.5" } },
            { name: "Pharaoh", maxLevel: 75, baseOdds: "200NoDe", type: "Noobinial", maxStats: { sand: "x5", bones: "x4", oof: "x75k", runeBulk: "x4", runeSpeed: "x1.5", prism: "x1.5", shovelDamage: "x2" } },
            { name: "Horus", maxLevel: 80, baseOdds: "1.5Vt", type: "Noobinial", maxStats: { sand: "x11", souls: "x161", oof: "x4M", runeBulk: "x4", runeSpeed: "x2", runeLuck: "x2", tierLuck: "x41" } },
            { name: "Secret of Egypt", maxLevel: 60, baseOdds: "300Vt", type: "Noobinial", maxStats: { souls: "x1.5k", sand: "x10", runeBulk: "x2", runeSpeed: "x1.6", oof: "x601", tierLuck: "x13", tierBulk: "x7" } }
        ],
        "Sunstone Prism": [
            { name: "Cinderfall", maxLevel: 35000, baseOdds: 1.01, type: "Prism", maxStats: { oof: "x351", fire: "x1.75k" } },
            { name: "Shadowflare", maxLevel: 25000, baseOdds: "1.5B", type: "Prism", maxStats: { prismRuneLuck: "x11", prismRuneBulk: "+1k", cash: "x1.25M", wood: "x2.5k" } },
            { name: "Dawnshard", maxLevel: 20000, baseOdds: "75B", type: "Prism", maxStats: { prismRuneBulk: "x5", wheat: "x5k", bread: "x400k" } },
            { name: "Lumina", maxLevel: 12500, baseOdds: "1.5T", type: "Prism", maxStats: { prismRuneSpeed: "x4", prismRuneLuck: "x11", bread: "x125k", water: "x1.88k" } },
            { name: "Pyrestone", maxLevel: 10000, baseOdds: "22.5T", type: "Prism", maxStats: { prismRuneLuck: "x10", ice: "x2.5k", wood: "x50k", oof: "x201" } },
            { name: "Helios", maxLevel: 5000, baseOdds: "500T", type: "Prism", maxStats: { prismRuneLuck: "x21", prismRuneBulk: "+1.5k", meat: "x26", planks: "x1k", ash: "x1.5k", shovelDamage: "x3" } },
            { name: "Starforge", maxLevel: 2000, baseOdds: "20Qd", type: "Prism", maxStats: { prismRuneLuck: "x76", prismRuneBulk: "+1k", planks: "x5k", bones: "x100", hackPoints: "x1.5k", bread: "x100k", gems: "x10" } },
            { name: "Celestia", maxLevel: 750, baseOdds: "1.5Qn", type: "Prism", maxStats: { prismRuneBulk: "x5", coin: "x376", sand: "x1.5", tierLuck: "x38.5", souls: "x51", footballRuneBulk: "x1.5", oof: "x38.5" } },
            { name: "Eternis", maxLevel: 45, baseOdds: "75T", type: "Noobinial Prism", maxStats: { prismRuneSpeed: "x5", prismRuneBulk: "+3k", oof: "x46", prism: "x1.1", runeBulk: "x2.5", sand: "x2.5", souls: "x91", footballRuneBulk: "x3.5" } },
            { name: "Omnira", maxLevel: 35, baseOdds: "1.25Qd", type: "Noobinial Prism", maxStats: { prismRuneBulk: "x4", prismRuneLuck: "x18.5", prism: "x1.25", oof: "x71", sand: "x4.5", souls: "x176", runeBulk: "x1.25", tierLuck: "x71" } }
        ],
        "Mini Noobinial": [
            { name: "Mini Noob", maxLevel: 30000, baseOdds: 1.01, type: "Noobinial", maxStats: { souls: "x3", sand: "x16", runeBulk: "x1.1", meat: "x6", oof: "x91", coin: "x301" } },
            { name: "Noob", maxLevel: 25000, baseOdds: "8M", type: "Noobinial", maxStats: { tierLuck: "x2", sand: "x501", runeBulk: "x1.25", stars: "x2", spacePoints: "x1.5", planets: "x2.75", moon: "x3", oof: "x16" } },
            { name: "Big Noob", maxLevel: 22500, baseOdds: "100Sp", type: "Noobinial", maxStats: { oof: "x201", yin: "x2.25", yang: "x1.5", chips: "x2.5", alienCash: "x3", knowledge: "x2.5", shovelDamage: "x501", sand: "x11.3k" } },
            { name: "Huge Noob", maxLevel: 20000, baseOdds: "1.5SxDe", type: "Noobinial", maxStats: { oof: "x301", yang: "x3.5", yin: "x1.5", coin: "x201", shovelDamage: "x76", bubbles: "x51  ", sand: "x4M", coral: "x25k" } },
            { name: "Giant Noob", maxLevel: 17500, baseOdds: "300QdVt", type: "Noobinial", maxStats: { oof: "x251", coin: "x176", shovelDamage: "x5k", spacePoints: "x1.75k", sand: "x17.5M", tierLuck: "x36", coral: "x17.5M" } },
            { name: "Colossal Noob", maxLevel: 12500, baseOdds: "1.5Tg", type: "Noobinial", maxStats: { oof: "x376", coin: "x251", shovelDamage: "x10k", coral: "x26", sand: "x6.25k", tierLuck: "x201", runeBulk: "x2", runeLuck: "x7.5" } },
            { name: "Biggest Noob of all time", maxLevel: 5000, baseOdds: "10Tg", type: "Noobinial", maxStats: { oof: "x2.5k", coin: "x501", coral: "x51", trashCash: "x500k", sand: "x5k", tierLuck: "x251", runeBulk: "x2.5", runeLuck: "x8.5" } },
            { name: "The Ultimate Noob", maxLevel: 10000, baseOdds: "1QdTg", type: "Noobinial", maxStats: { oof: "x51", coin: "x1k", sand: "x10Qn", tierBulk: "x2", tierLuck: "x101", runeBulk: "x1.5", runeLuck: "x1.25", prism: "x1.05" } },
            { name: "The Worst", maxLevel: "N/A", baseOdds: "150OcTg", type: "Noobinial" }
        ]
    },
    "Realm 4": {
        "Starlight": [
            { name: "Moonlight", maxLevel: 650, baseOdds: 1.01, type: "Normal", maxStats: { stars: "x5", moon: "x6", oof: "x294" } },
            { name: "Sunlight", maxLevel: 500, baseOdds: "500De", type: "Normal", maxStats: { moon: "x7.5", planets: "x7", oof: "x126" } },
            { name: "Invasion", maxLevel: 450, baseOdds: "80DDe", type: "Normal", maxStats: { stars: "x25.5", planets: "x5", runeLuck: "x1.25", oof: "x91" } },
            { name: "Alien", maxLevel: 400, baseOdds: "225QdDe", type: "Normal", maxStats: { stars: "x15", planets: "x5.5", moon: "x7", oof: "x81" } },
            { name: "Universe", maxLevel: 375, baseOdds: "925SpDe", type: "Normal", maxStats: { stars: "x21", planets: "x3.25", moon: "x7", oof: "x151" } },
            { name: "Gravity", maxLevel: 350, baseOdds: "15UVt", type: "Normal", maxStats: { stars: "x16", blackholes: "x30", moon: "x11.5", oof: "x88.5", runeLuck: "x1.35" } },
            { name: "Dimensional", maxLevel: 325, baseOdds: "1QnVt", type: "Normal", maxStats: { moon: "x7", blackholes: "x4", planets: "x4", oof: "x49.7", tierLuck: "x5.5" } },
            { name: "Meteor", maxLevel: 300, baseOdds: "75UTg", type: "Normal", maxStats: { stars: "x91", oof: "x46", tierBulk: "x2.5", alienCash: "x8", blackholes: "x4", runeLuck: "x3" } },
            { name: "Nebula", maxLevel: 275, baseOdds: "2DTg", type: "Normal", maxStats: { stars: "x28.5", tierLuck: "x7", runeBulk: "x1.5", runeLuck: "x1.75", alienCash: "x46", oof: "x28.5" } },
            { name: "Supernova", maxLevel: 525, baseOdds: "200DVt", type: "Noobinial", maxStats: { alienXP: "x12.5", runeSpeed: "x4", oof: "x1.58k", planets: "x61", runeBulk: "x1.5", prism: "x1.05", alienCash: "x25", tierLuck: "x27.3" } },
            { name: "Galactic Chaos", maxLevel: 500, baseOdds: "2.25TVt", type: "Noobinial", maxStats: { prism: "x1.1", blackholes: "x1k", oof: "x2.5k", runeBulk: "x3", runeLuck: "x2", alienXP: "x10", knowledge: "x101", tierLuck: "x51" } },
            { name: "Chaotic Destruction", maxLevel: 200, baseOdds: "15QnVt", type: "Noobinial", maxStats: { stars: "x100k", oof: "x2k", runeBulk: "x2", runeLuck: "x25", chips: "x10", alienXP: "x500", planets: "x3k", tierLuck: "x31" } }
        ],
        "Cosma": [
            { name: "Asteroid", maxLevel: 750, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x8", stars: "x21", alienCash: "x2" } },
            { name: "Comet", maxLevel: 700, baseOdds: "150UDe", type: "Normal", maxStats: { planets: "x5", spacePoints: "x3", knowledge: "x4", runeLuck: "x2.5", oof: "x15" } },
            { name: "Satellite", maxLevel: 650, baseOdds: "3QdDe", type: "Normal", maxStats: { alienCash: "x4.5", oof: "x20.5", blackholes: "x3", planets: "x4.75", runeSpeed: "x1.5" } },
            { name: "Orbit", maxLevel: 575, baseOdds: "700SxDe", type: "Normal", maxStats: { runeLuck: "x1.5", prism: "x1.05", knowledge: "x2", stars: "x101", oof: "x24" } },
            { name: "Cluster", maxLevel: 500, baseOdds: "17.5NoDe", type: "Normal", maxStats: { planets: "x3", alienXP: "x1.5", alienCash: "x1.9", moon: "x8", oof: "x26" } },
            { name: "Quasar", maxLevel: 400, baseOdds: "525QdVt", type: "Normal", maxStats: { tierLuck: "x6", blackholes: "x4", runeBulk: "x1.75", alienCash: "x2.5", stars: "x101", knowledge: "x2.5", oof: "x25" } },
            { name: "Pulsar", maxLevel: 300, baseOdds: "2.5e101", type: "Normal", maxStats: { blackholes: "x35", stars: "x6k", runeBulk: "x1.5", runeLuck: "x1.6", alienXP: "x5", oof: "x22", coin: "x151" } },
            { name: "Black Hole", maxLevel: 250, baseOdds: "1.0e103", type: "Normal", maxStats: { alienCash: "51", runeBulk: "x3.5", stars: "x12.5k", tierLuck: "x4", runeSpeed: "x1.75", planets: "x25", blackholes: "x12.5", oof: "x21" } },
            { name: "Magnetar", maxLevel: 475, baseOdds: "7.5TVt", type: "Noobinial", maxStats: { runeSpeed: "x5", oof: "x4.75k", stars: "x238k", alienCash: "x951", runeLuck: "x48.5", Planets: "x4.75k", alienXP: "x30", tierLuck: "x96" } },
            { name: "Event Horizon", maxLevel: 450, baseOdds: "50TVt", type: "Noobinial", maxStats: { runeBulk: "x4", blackholes: "x9k", prism: "x1.25", oof: "x9k", knowledge: "x226", alienCash: "x2.25k", tierLuck: "x136", tierBulk: "x41" } },
            { name: "Elemental Creation", maxLevel: 100, baseOdds: "200QnVt", type: "Noobinial", maxStats: { runeBulk: "x3", runeSpeed: "x2", oof: "x2.5k", alienCash: "x501", tierLuck: "x36", tierBulk: "x16", knowledge: "x101", blackholes: "x1k" } }
        ],
        "Light": [
            { name: "White", maxLevel: 15, baseOdds: 1.01, type: "Normal", maxStats: { yang: "x10", sand: "x15Qd", stars: "x4", knowledge: "x4", alienCash: "x5" } },
            { name: "Divine Light", maxLevel: 65, baseOdds: "15NoDe", type: "Normal", maxStats: { oof: "x2.95", yang: "x8", stars: "x66", coin: "x4.25" } },
            { name: "Daylight", maxLevel: 75, baseOdds: "1TVt", type: "Normal", maxStats: { oof: "x4", yang: "x9", stars: "x301", coin: "x8.5" } },
            { name: "Elemental Of Light", maxLevel: 100, baseOdds: "1SpVt", type: "Normal", maxStats: { yang: "x7", stars: "x10k", planets: "x26", blackholes: "x11" } },
            { name: "Protected", maxLevel: 150, baseOdds: "1UTg", type: "Normal", maxStats: { oof: "x10", yang: "x8.5", stars: "x1.5k", planets: "x16" } },
            { name: "Creation", maxLevel: 200, baseOdds: "1.0e108", type: "Normal", maxStats: { stars: "x400k", planets: "x151", yang: "x100", blackholes: "x51", coin: "x41" } },
            { name: "Angelic Goodness", maxLevel: 250, baseOdds: "1.0e120", type: "Normal", maxStats: { oof: "x26", yang: "x50", tierLuck: "x26", stars: "x25M", blackholes: "x251", planets: "x6.25k", runeLuck: "x1.5" } },
            { name: "Absolute Divinity", maxLevel: 100, baseOdds: "100SxVt", type: "Noobinial", maxStats: { oof: "x201", yang: "x100", alienCash: "x1k", coin: "x1k", tierLuck: "x36", stars: "x100B", runeBulk: "x1.25", runeLuck: "x7.5" } },
            { name: "Light Genesis", maxLevel: 100, baseOdds: "750SxVt", type: "Noobinial", maxStats: { chips: "x1.5", oof: "x301", yang: "x125", prism: "x1.2", tierLuck: "x51", coin: "x1.5k", runeBulk: "x1.5", runeLuck: "x3.75" } },
            { name: "Ultimate Light", maxLevel: 250, baseOdds: "2OcVt", type: "Noobinial", maxStats: { oof: "x51", yang: "x251", coin: "x1.25k", prism: "x1.1", tierLuck: "x63.5", tierBulk: "x13.5", runeBulk: "x1.2", runeLuck: "x5" } }
        ],
        "Dark": [
            { name: "Black", maxLevel: 15, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x1.45", yin: "x10", ice: "x15Qd", chips: "x3" } },
            { name: "Infinite Darkness", maxLevel: 65, baseOdds: "1TVt", type: "Normal", maxStats: { yin: "x8", stars: "x66", coin: "x4.25", bones: "x65Qd" } },
            { name: "Midnight", maxLevel: 75, baseOdds: "1TVt", type: "Normal", maxStats: { oof: "x4.75", yin: "x7", stars: "x301", coin: "x8.5" } },
            { name: "Dark Elemental", maxLevel: 100, baseOdds: "1SpVt", type: "Normal", maxStats: { oof: "x9", yin: "x4", stars: "x1k", planets: "x11" } },
            { name: "Doomed", maxLevel: 150, baseOdds: "1UTg", type: "Normal", maxStats: { yin: "x3", stars: "x15k", planets: "x38.5", blackholes: "x16" } },
            { name: "Destruction", maxLevel: 200, baseOdds: "1.0e108", type: "Normal", maxStats: { planets: "x151", yin: "x50", oof: "x21", stars: "x400k", blackholes: "x51" } },
            { name: "Demonic Evil", maxLevel: 250, baseOdds: "1.0e120", type: "Normal", maxStats: { stars: "x25M", blackholes: "x251", oof: "x51", yin: "x100", planets: "x751", coin: "x126", runeBulk: "x1.1", tierLuck: "x51" } },
            { name: "Absolute Darkness", maxLevel: 100, baseOdds: "2.5SpVt", type: "Noobinial", maxStats: { oof: "x1k", yin: "x100", chips: "x7.5", knowledge: "x1k", tierLuck: "x101", tierBulk: "x26", runeBulk: "x2", runeLuck: "x7.5" } },
            { name: "Dark Genesis", maxLevel: 75, baseOdds: "50SpVt", type: "Noobinial", maxStats: { oof: "x1.88k", yin: "x100", chips: "x2", prism: "x1.2", tierLuck: "x57.3", tierBulk: "x12.2", runeBulk: "x2.5", runeLuck: "x10" } },
            { name: "Ultimate Darkness", maxLevel: 200, baseOdds: "25OcVt", type: "Noobinial", maxStats: { oof: "x201", yin: "x201", coin: "x10k", prism: "x1.14", tierLuck: "x201", tierBulk: "x21", runeBulk: "x1.4", runeLuck: "x10" } }
        ]
    },
    "Realm 5": {
        "Underwater": [
            { name: "Water", maxLevel: 250, baseOdds: 1.01, type: "Normal", maxStats: { bubbles: "x6" } },
            { name: "Bubbles", maxLevel: 250, baseOdds: "10B", type: "Normal", maxStats: { bubbles: "x9" } },
            { name: "Pond", maxLevel: 250, baseOdds: "10Qd", type: "Normal", maxStats: { air: "x6" } },
            { name: "Lake", maxLevel: 250, baseOdds: "10Sx", type: "Normal", maxStats: { coral: "x6" } },
            { name: "River", maxLevel: 250, baseOdds: "1No", type: "Normal", maxStats: { bubbles: "x16" } },
            { name: "Pool", maxLevel: 250, baseOdds: "10DDe", type: "Normal", maxStats: { air: "x11", coral: "x11" } },
            { name: "Sea", maxLevel: 250, baseOdds: "10SxDe", type: "Normal", maxStats: { bubbles: "x26" } },
            { name: "Ocean", maxLevel: 250, baseOdds: "100NoDe", type: "Normal", maxStats: { bubbles: "x101" } },
            { name: "Deep Sea", maxLevel: 250, baseOdds: "10UVt", type: "Normal", maxStats: { bubbles: "x251" } },
            { name: "Tidal Wave", maxLevel: 250, baseOdds: "3.5OcVt", type: "Noobinial", maxStats: { oof: "x2.5k", bubbles: "x1.25k", air: "x501", coral: "x501", yin: "x1k", runeLuck: "x5", runeBulk: "x10", prism: "x1.02" } },
            { name: "Tsunami", maxLevel: 500, baseOdds: "3.5NoVt", type: "Noobinial", maxStats: { oof: "x12.5k", bubbles: "x7.5k", air: "x2.5k", coral: "x2.5k", yin: "x5k", yang: "x5k", runeBulk: "x5", prism: "x1.04" } },
            { name: "Infinite Flood", maxLevel: 450, baseOdds: "200NoVt", type: "Noobinial", maxStats: { oof: "x11.3k", coin: "x901", bubbles: "x901", coral: "x1.35k", tierLuck: "x451", tierBulk: "x3.5", runeBulk: "x1.35", prism: "x1.25" } }
        ],
        "Atlantis": [
            { name: "Underwater", maxLevel: 250, baseOdds: 1.01, type: "Normal", maxStats: { bubbles: "x51" } },
            { name: "Ancient City", maxLevel: 250, baseOdds: "10Qd", type: "Normal", maxStats: { oil: "x38.5", air: "x26" } },
            { name: "Mermaid", maxLevel: 250, baseOdds: "10Sx", type: "Normal", maxStats: { seaPoints: "x51", bubbles: "x76" } },
            { name: "Sea Monument", maxLevel: 250, baseOdds: "1No", type: "Normal", maxStats: { trashCash: "x76", coral: "x51" } },
            { name: "Fish", maxLevel: 250, baseOdds: "10DDe", type: "Normal", maxStats: { oof: "x376", pearl: "x76" } },
            { name: "Coral", maxLevel: 250, baseOdds: "10SxDe", type: "Normal", maxStats: { bubbles: "x501", seaPoints: "x251" } },
            { name: "Sea shell", maxLevel: 250, baseOdds: "100NoDe", type: "Normal", maxStats: { oof: "x1k", oil: "x250" } },
            { name: "Pearl", maxLevel: 250, baseOdds: "1TVt", type: "Normal", maxStats: { bubbles: "x2.5k", trashCash: "x501" } },
            { name: "Natural Disaster", maxLevel: 250, baseOdds: "10SxVt", type: "Normal", maxStats: { oof: "x2.5k", seaPoints: "x1.25k", hackPoints: "x1.25T" } },
            { name: "Secret of Atlantis", maxLevel: 100, baseOdds: "250OcVt", type: "Noobinial", maxStats: { oof: "5k", bubbles: "x10k", pearl: "x1.5k", oil: "x2k", seaPoints: "x2k", runeLuck: "x15", runeBulk: "x5", prism: "x1.06" } },
            { name: "Poseidon", maxLevel: 500, baseOdds: "88NoVt", type: "Noobinial", maxStats: { oof: "x50k", bubbles: "x100k", oil: "x20k", trashCash: "x901", seaPoints: "x1.5k", runeLuck: "x20", runeBulk: "x3", prism: "x1.08" } },
            { name: "Lord of Atlantis", maxLevel: 375, baseOdds: "1.11Tg", type: "Noobinial", maxStats: { oof: "x7.5k", tierLuck: "x751", tierBulk: "x6", coin: "x1.88k", seaPoints: "x376", prismRuneBulk: "x3", runeBulk: "x1.5", prism: "x1.35" } }
        ],
        "Aquatic Prism": [
            { name: "Water Molecule", maxLevel: 75, baseOdds: 1.01, type: "Prism", maxStats: { oof: "x4.75", hackPoints: "x76", bubbles: "x26" } },
            { name: "Aqua", maxLevel: 25000, baseOdds: "350Oc", type: "Prism", maxStats: { prismRuneLuck: "x3", prismRuneBulk: "+7.5k", coin: "x26", bubbles: "x100", air: "x71", oof: "x1k" } },
            { name: "Atlantic", maxLevel: 20000, baseOdds: "3.25No", type: "Prism", maxStats: { prismRuneBulk: "x3", coral: "x141", pearl: "x86", oof: "x601" } },
            { name: "Take a shower", maxLevel: 15000, baseOdds: "35No", type: "Prism", maxStats: { prismRuneBulk: "+15k", prismRuneLuck: "x6", coin: "x51", oil: "x129", trashCash: "x131", oof: "x1.5k" } },
            { name: "Low Tide", maxLevel: 10000, baseOdds: "444No", type: "Prism", maxStats: { prismRuneLuck: "x7", bubbles: "x751", yang: "x5M", yin: "x500k", coral: "x1k", seaPoints: "x101", oof: "x201" } },
            { name: "Underwater Crystal", maxLevel: 7500, baseOdds: "5De", type: "Prism", maxStats: { prismRuneLuck: "x3", chips: "x26", air: "x151", oil: "x251", pearl: "x226", oof: "x1.5k", prismRuneBulk: "+20k" } },
            { name: "Oceanic Wonder", maxLevel: 5000, baseOdds: "67.5De", type: "Prism", maxStats: { prismRuneLuck: "x8.5", prismRuneBulk: "+30k", bubbles: "x2.25k", seaPoints: "x61", trashCash: "x351", coral: "x1k", coin: "x151", prism: "x1.1" } },
            { name: "Submerged", maxLevel: 3500, baseOdds: "1UDe", type: "Prism", maxStats: { prismRuneBulk: "x5", seaPoints: "x4", coral: "x151", tierLuck: "x176", oil: "x101", prism: "x1.2", pearl: "x126", oof: "x1.75k" } },
            { name: "Water Elemental", maxLevel: 2500, baseOdds: "2.5TDe", type: "Prism", maxStats: { prismRuneBulk: "x1.2", seaPoints: "x3.5", coral: "x5", tierLuck: "x4.5", pearl: "x51", bubbles: "x51", oof: "x71" } },
            { name: "Whirlpool", maxLevel: 200, baseOdds: "2.5Sx", type: "Noobinial Prism", maxStats: { prismRuneSpeed: "x5", prismRuneBulk: "+75k", oof: "x601", prism: "x1.35", runeBulk: "x2.5", tierLuck: "x151", coin: "x201", coral: "x21" } },
            { name: "Prismatic Water", maxLevel: 175, baseOdds: "15Sx", type: "Noobinial Prism", maxStats: { prismRuneBulk: "x4", prismRuneLuck: "x351", prism: "x1.5", oof: "x876", seaPoints: "x201", coin: "x876", runeBulk: "x1.5", tierLuck: "x264" } },
            { name: "Prismatic Ocean", maxLevel: 150, baseOdds: "55Sx", type: "Noobinial Prism", maxStats: { prismRuneBulk: "x2", prismRuneLuck: "x2", prism: "x1.1", oof: "x1.5k", seaPoints: "x201", coin: "x151", runeBulk: "x1.2", tierLuck: "x76" } }
        ],
        "Mini Non Noobinial": [
            { name: "Pro", maxLevel: 165000, baseOdds: 1.01, type: "Normal", maxStats: { bubbles: "x3", coral: "x3", oof: "x5", yang: "x16.5k" } },
            { name: "Very Pro", maxLevel: 150000, baseOdds: "500OcDe", type: "Normal", maxStats: { bubbles: "x3", coral: "x3", oof: "x501", sand: "x501", yin: "x7.5k" } },
            { name: "Insanely Pro", maxLevel: 150000, baseOdds: "500OcVt", type: "Normal", maxStats: { seaPoints: "x15", coral: "x5", pearl: "x1k", oof: "x1.25k", shovelDamage: "x500", yin: "x3k", yang: "x7.5k" } },
            { name: "Dedicated Pro", maxLevel: 125000, baseOdds: "200OcTg", type: "Normal", maxStats: { pearl: "x750k", coral: "x62.5M", oil: "x750k", oof: "x1k", sand: "x20M", shovelDamage: "x50", yin: "x6.25k", yang: "x12.5k" } },
            { name: "Awakened Pro", maxLevel: 100000, baseOdds: "50Ocqg", type: "Normal", maxStats: { coral: "x10k", trashCash: "x10k", tierLuck: "x101", oof: "x251", yin: "x10k", yang: "x25k", runeLuck: "x10", coin: "x1k" } },
            { name: "One of the Best", maxLevel: 200000, baseOdds: "200Qg", type: "Normal", maxStats: { coral: "x50k", tierLuck: "x201", oof: "x126", yin: "x50k", yang: "x200k", runeLuck: "x2.5", runeBulk: "x2", coin: "x251" } },
            { name: "The Best", maxLevel: 25000, baseOdds: "4UQg", type: "Normal", maxStats: { coral: "x100k", tierLuck: "x501", oof: "x76", yin: "x12.5k", yang: "x50k", runeLuck: "x2.5", runeBulk: "x1.75", coin: "x501" } },
            { name: "Infinite Skill", maxLevel: "N/A", baseOdds: "690SxQg", type: "Normal", maxStats: { oof: "x51", tierLuck: "x20.09k", tierBulk: "x10", runeLuck: "x1.75", runeBulk: "x1.5", prism: "x1.05", coin: "x2M", cash: "x200k" } },
            { name: "The Absolute Best", maxLevel: "N/A", baseOdds: "200Tsg", type: "Normal" }
        ]
    },
    "Realm 6": {
        "Ares": [
            { name: "Warrior", maxLevel: 25000, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x1k", glory: "x2", coin: "x251" } },
            { name: "Clash", maxLevel: 25000, baseOdds: "1QdVt", type: "Normal", maxStats: { oof: "x2k", momentum: "x11", coin: "x501" } },
            { name: "Bloodshed", maxLevel: "N/A", baseOdds: "10DTg", type: "Normal" },
            { name: "Rage", maxLevel: "N/A", baseOdds: "100qg", type: "Normal" },
            { name: "Valor", maxLevel: "N/A", baseOdds: "1Noqg", type: "Normal" },
            { name: "Carnage", maxLevel: "N/A", baseOdds: "10Qg", type: "Normal" },
            { name: "Dominion", maxLevel: 25000, baseOdds: "1UQg", type: "Normal", maxStats: { oof: "x7k", glory: "x3", momentum: "x3", tierLuck: "x26", coin: "x25k" } },
            { name: "Conquest", maxLevel: 1000, baseOdds: "100UQg", type: "Normal", maxStats: { oof: "x8k", colosseumDamage: "x2.5", colosseumHp: "x2.5", runeBulk: "x1.2", runeLuck: "x1.2", tierLuck: "x51", glory: "x6", momentum: "x6" } },
            { name: "War Eternal", maxLevel: "N/A", baseOdds: "10DQg", type: "Normal" },
            { name: "War Immortal", maxLevel: "N/A", baseOdds: "2.5DTg", type: "Noobinial" },
            { name: "Wrath Eternal", maxLevel: "N/A", baseOdds: "15DTg", type: "Noobinial" },
            { name: "Wrath Immortal", maxLevel: "N/A", baseOdds: "10TTg", type: "Noobinial" }
        ],
        "Apollo": [
            { name: "Whisper", maxLevel: 25000, baseOdds: 1.01, type: "Normal", maxStats: { oof: "x5k", radiance: "x2.5", coin: "x251" } },
            { name: "Glow", maxLevel: 25000, baseOdds: "20QdVt", type: "Normal", maxStats: { oof: "x10k", radiance: "x2", yin: "x1.25k", yang: "x1.25k" } },
            { name: "Lyric", maxLevel: 25000, baseOdds: "300DTg", type: "Normal", maxStats: { oof: "x15k", radiance: "x5.5", momentum: "x3.25", glory: "x5", coin: "x12.5k" } },
            { name: "Pulse", maxLevel: 25000, baseOdds: "4Uqg", type: "Normal", maxStats: { oof: "x20k", radiance: "x3.25", chariotStrength: "x30", momentum: "x3", chariotNoobPower: "x400", glory: "x4", coin: "x2.5k" } },
            { name: "Harmony", maxLevel: 25000, baseOdds: "50Noqg", type: "Normal", maxStats: { oof: "x25k", radiance: "x1.75", yin: "x2.5k", yang: "x2.5k" } },
            { name: "Shine", maxLevel: "N/A", baseOdds: "100Qg", type: "Normal" },
            { name: "Oracle", maxLevel: 25000, baseOdds: "2DQg", type: "Normal", maxStats: { oof: "x35k", momentum: "x6", glory: "x6", radiance: "x35", starlight: "x35", coin: "x6.25k", tierLuck: "x11" } },
            { name: "Divinity", maxLevel: "N/A", baseOdds: "50DQg", type: "Normal" },
            { name: "Solar Crown", maxLevel: "N/A", baseOdds: "1TQg", type: "Normal" },
            { name: "Beyond the Stars", maxLevel: "N/A", baseOdds: "9.75DTg", type: "Noobinial" },
            { name: "Beyond the Galaxy", maxLevel: "N/A", baseOdds: "35DTg", type: "Noobinial" },
            { name: "Beyond the Multiverse", maxLevel: "N/A", baseOdds: "35TTg", type: "Noobinial" }
        ],
        "Zeus": [
            { name: "Bolt", maxLevel: "N/A", baseOdds: 1.01, type: "Normal" },
            { name: "Cloud", maxLevel: "N/A", baseOdds: "10SpVt", type: "Normal" },
            { name: "Storm", maxLevel: "N/A", baseOdds: "20DTg", type: "Normal" },
            { name: "Thunder", maxLevel: "N/A", baseOdds: "30SpTg", type: "Normal" },
            { name: "Charge", maxLevel: "N/A", baseOdds: "50Dqg", type: "Normal" },
            { name: "Strike", maxLevel: "N/A", baseOdds: "75Spqg", type: "Normal" },
            { name: "Tempest", maxLevel: "N/A", baseOdds: "50TQg", type: "Normal" },
            { name: "Skyking", maxLevel: "N/A", baseOdds: "1QdQg", type: "Normal" },
            { name: "Olympian", maxLevel: "N/A", baseOdds: "20QdQg", type: "Normal" },
            { name: "Thunder Lord", maxLevel: "N/A", baseOdds: "3.5TTg", type: "Noobinial" },
            { name: "Eternal Thunder", maxLevel: "N/A", baseOdds: "150TTg", type: "Noobinial" },
            { name: "Godlike Lightning", maxLevel: "N/A", baseOdds: "100QdTg", type: "Noobinial" }
        ],
        "Colosseum": [
            { name: "Strength", maxLevel: "N/A", baseOdds: 1.01, type: "Normal" },
            { name: "Health", maxLevel: "N/A", baseOdds: "10QdTg", type: "Normal" },
            { name: "Mobility", maxLevel: "N/A", baseOdds: "15Dqg", type: "Normal" },
            { name: "Defence", maxLevel: "N/A", baseOdds: "22.5Qg", type: "Normal" },
            { name: "Combat", maxLevel: "N/A", baseOdds: "35OcQg", type: "Normal" },
            { name: "Battle", maxLevel: "N/A", baseOdds: "2.75NoQg", type: "Normal" },
            { name: "Showdown", maxLevel: "N/A", baseOdds: "200NoQg", type: "Normal" },
            { name: "Powerful Chakra", maxLevel: "N/A", baseOdds: "7.5SxTg", type: "Noobinial" },
            { name: "Powerful Aura", maxLevel: "N/A", baseOdds: "50SxTg", type: "Noobinial" },
            { name: "Powerful Duelist", maxLevel: "N/A", baseOdds: "350SxTg", type: "Noobinial" },
            { name: "Powerful Champion", maxLevel: "N/A", baseOdds: "2SpTg", type: "Noobinial" }
        ]
    },
    "Realm 7": {
        "Sakura": [
            { name: "Bud", maxLevel: 145, baseOdds: 1.01, type: "Normal" },
            { name: "Blossom", maxLevel: 150, baseOdds: "1SpVt", type: "Normal" },
            { name: "Petal", maxLevel: 155, baseOdds: "1UTg", type: "Normal" },
            { name: "Bloom", maxLevel: 160, baseOdds: "1QnTg", type: "Normal" },
            { name: "Hanami", maxLevel: 165, baseOdds: "1NoTg", type: "Normal" },
            { name: "Spring Breeze", maxLevel: 170, baseOdds: "1Tqg", type: "Normal" },
            { name: "Cherry Spirit", maxLevel: 175, baseOdds: "1000Sxqg", type: "Normal" },
            { name: "Eternal Sakura", maxLevel: 180, baseOdds: "1UQg", type: "Normal" },
            { name: "Cherry Blossom", maxLevel: 185, baseOdds: "1QnQg", type: "Normal" },
            { name: "Divine Petals", maxLevel: 100, baseOdds: "25sg", type: "Normal" },
            { name: "Untouchable Sakura", maxLevel: 75, baseOdds: "10OcTg", type: "Noobinial" }
        ],
        "Torii": [
            { name: "Gate", maxLevel: 425, baseOdds: 1.01, type: "Normal" },
            { name: "Shrine", maxLevel: 400, baseOdds: "10SpVt", type: "Normal" },
            { name: "Lantern", maxLevel: 375, baseOdds: "15UTg", type: "Normal" },
            { name: "Offering", maxLevel: 350, baseOdds: "22.5QnTg", type: "Normal" },
            { name: "Sacred Rope", maxLevel: 325, baseOdds: "35NoTg", type: "Normal" },
            { name: "Kami", maxLevel: 300, baseOdds: "52.5Tqg", type: "Normal" },
            { name: "Divine Gate", maxLevel: 275, baseOdds: "75Spqg", type: "Normal" },
            { name: "Torii Lord", maxLevel: 250, baseOdds: "120UQg", type: "Normal" },
            { name: "Destiny", maxLevel: 225, baseOdds: "175QnQg", type: "Normal" },
            { name: "The True Path", maxLevel: 200, baseOdds: "250sg", type: "Normal" },
            { name: "Divine Gates", maxLevel: 175, baseOdds: "75OcTg", type: "Noobinial" }
        ],
        "Bushido": [
            { name: "Honor", maxLevel: 850, baseOdds: 1.01, type: "Normal" },
            { name: "Discipline", maxLevel: 825, baseOdds: "2OcVt", type: "Normal" },
            { name: "Courage", maxLevel: 800, baseOdds: "4TTg", type: "Normal" },
            { name: "Loyalty", maxLevel: 775, baseOdds: "15OcTg", type: "Normal" },
            { name: "Katana", maxLevel: 750, baseOdds: "55Tqg", type: "Normal" },
            { name: "Ronin", maxLevel: 725, baseOdds: "200Ocqg", type: "Normal" },
            { name: "Shogun", maxLevel: "N/A", baseOdds: "750TQg", type: "Normal" },
            { name: "Way of the Warrior", maxLevel: "N/A", baseOdds: "2.75OcQg", type: "Normal" },
            { name: "Fight Strategy", maxLevel: "N/A", baseOdds: "125Usg", type: "Normal" },
            { name: "Eternal Style", maxLevel: "N/A", baseOdds: "1000Usg", type: "Normal" },
            { name: "Ultimate Weapons", maxLevel: "N/A", baseOdds: "625OcTg", type: "Noobinial" }
        ],
        "Oni": [
            { name: "Horn", maxLevel: 100, baseOdds: 1.01, type: "Normal" },
            { name: "Club", maxLevel: 95, baseOdds: "2OcVt", type: "Normal" },
            { name: "Mask", maxLevel: 90, baseOdds: "10TTg", type: "Normal" },
            { name: "Fury", maxLevel: 85, baseOdds: "50OcTg", type: "Normal" },
            { name: "Demon", maxLevel: 80, baseOdds: "250Tqg", type: "Normal" },
            { name: "Inferno", maxLevel: 75, baseOdds: "1.25Noqg", type: "Normal" },
            { name: "Oni Lord", maxLevel: "N/A", baseOdds: "6QdQg", type: "Normal" },
            { name: "Oni King", maxLevel: "N/A", baseOdds: "30NoQg", type: "Normal" },
            { name: "Oni of the Darkness", maxLevel: "N/A", baseOdds: "10Dsg", type: "Normal" },
            { name: "Oni of Doom", maxLevel: "N/A", baseOdds: "50Dsg", type: "Normal" },
            { name: "Oni Supreme", maxLevel: "N/A", baseOdds: "5NoTg", type: "Noobinial" }
        ],
    },

    "Events": {
        "Football": [
            { name: "Scuff", maxLevel: 1500, baseOdds: 1.12, type: "Normal", maxStats: { goals: "x5.5", oof: "x151" } },
            { name: "Fade", maxLevel: 1250, baseOdds: "10", type: "Normal", maxStats: { goals: "x7.6", rebirth: "x251" } },
            { name: "Stitch", maxLevel: 1000, baseOdds: "1k", type: "Normal", maxStats: { goals: "x11.5", fire: "x151" } },
            { name: "Kickoff", maxLevel: 625, baseOdds: "100k", type: "Normal", maxStats: { goals: "x14.2", cash: "x110" } },
            { name: "Dribble", maxLevel: 400, baseOdds: "10M", type: "Normal", maxStats: { goals: "x19", coin: "x4", footballRuneBulk: "+400" } },
            { name: "Tackle", maxLevel: 250, baseOdds: "1T", type: "Normal", maxStats: { goals: "x31", water: "x16", wheat: "x11", footballRuneLuck: "x2" } },
            { name: "Corner", maxLevel: 150, baseOdds: "100Qd", type: "Normal", maxStats: { goals: "x5", gems: "x13", bread: "x13", footballRuneBulk: "+300" } },
            { name: "Volley", maxLevel: 100, baseOdds: "10Sx", type: "Normal", maxStats: { goals: "x41", ash: "x5", footballRuneLuck: "x4" } },
            { name: "Header", maxLevel: 150, baseOdds: "100No", type: "Normal", maxStats: { goals: "x106", tierLuck: "x42.2", tierBulk: "x34.79", footballRuneLuck: "x4", footballRuneBulk: "x9" } },
            { name: "Finale", maxLevel: 20, baseOdds: "1Sx", type: "Noobinial", maxStats: { goals: "x25", oof: "x21", cash: "x7", fire: "x17", footballRuneBulk: "x71" } },
            { name: "Victory", maxLevel: 20, baseOdds: "100Sx", type: "Noobinial", maxStats: { goals: "x21", wheat: "x21", coin: "x7", bread: "x17", footballRuneBulk: "x16" } },
            { name: "Iconic", maxLevel: 20, baseOdds: "2.5Sp", type: "Noobinial", maxStats: { goals: "x36", oreDamage: "x2", gems: "x2", oreStats: "x3", prism: "x1.2", footballRuneBulk: "x5" } }
        ],
        "Spooky": [
            { name: "Creepy", maxLevel: "155M", baseOdds: 1.11, type: "Normal", maxStats: { ghost: "x31M" } },
            { name: "Haunted", maxLevel: "60M", baseOdds: 10, type: "Normal", maxStats: { spookyOof: "x15M" } },
            { name: "Ghastly", maxLevel: "35M", baseOdds: "5k", type: "Normal", maxStats: { candyCorn: "x2", ghost: "x70M" } },
            { name: "Wicked", maxLevel: "185M", baseOdds: "75k", type: "Normal", maxStats: { halloweenLuck: "x2", halloweenBulk: "+10", spookyOof: "x74M" } },
            { name: "Cursed", maxLevel: "550M", baseOdds: "1M", type: "Normal", maxStats: { spookyOof: "x440M", ghost: "x27.5M", halloweenBulk: "+25" } },
            { name: "Spectral", maxLevel: "1.6B", baseOdds: "15M", type: "Normal", maxStats: { spookyOof: "x2.4B", candyCorn: "x1.3" } },
            { name: "Zombie", maxLevel: "4.5B", baseOdds: "500M", type: "Normal", maxStats: { spookyOof: "x3.38B", ghost: "x1.12B", halloweenBulk: "+50" } },
            { name: "Treats", maxLevel: "14B", baseOdds: "20B", type: "Normal", maxStats: { spookyOof: "x7B", ghost: "x14B", halloweenBulk: "+100" } },
            { name: "Spooky", maxLevel: "37.5B", baseOdds: "500B", type: "Normal", maxStats: { spookyOof: "x46.9B", ghost: "x28.1B", halloweenBulk: "+125", halloweenLuck: "x1.5" } },
            { name: "Revenant", maxLevel: "65T", baseOdds: "333Qd", type: "Noobinial", maxStats: { spookyOof: "x195T", ghost: "x65T", candyCorn: "x1.25", halloweenBulk: "x3.5", halloweenLuck: "x1.25" } },
            { name: "Lich", maxLevel: "17T", baseOdds: "125Qn", type: "Noobinial", maxStats: { spookyOof: "x68T", ghost: "x51T", pumpkin: "x34T", candyCorn: "x1.75", pumpkinXp: "x12.8T", halloweenBulk: "x4.5", halloweenLuck: "x1.75" } },
            { name: "Necromancer", maxLevel: "1.5T", baseOdds: "250Sx", type: "Noobinial", maxStats: { spookyOof: "x7.5T", ghost: "x6T", pumpkin: "x4.5T", candyCorn: "x2.5", pumpkinXp: "x3T", sweets: "x1.5T", halloweenBulk: "x5.5", halloweenLuck: "x2.25" } },
            { name: "Banshee", maxLevel: "777777", baseOdds: "5UDe", type: "Noobinial", maxStats: { spookyOof: "x7.78M", ghost: "x7.78M", pumpkin: "x5.83M", pumpkinXp: "x5.83M", sweets: "x19.39M", candyCorn: "x4.5", halloweenBulk: "x11.5", halloweenLuck: "x3" } }
        ],
        "Pumpkin": [
            { name: "Nightfall", maxLevel: "12.5M", baseOdds: 1.01, type: "Normal", maxStats: { spookyOof: "x1.88M", ghost: "x6.25M", pumpkin: "x6.25M" } },
            { name: "Black Cat", maxLevel: "85M", baseOdds: "250M", type: "Normal", maxStats: { spookyOof: "x63.8M", pumpkin: "x21.29M" } },
            { name: "Raven", maxLevel: "550M", baseOdds: "50B", type: "Normal", maxStats: { ghost: "x7", pumpkin: "x110M" } },
            { name: "Pumpkin", maxLevel: "3.5B", baseOdds: "10T", type: "Normal", maxStats: { sweets: "x875M", halloweenLuck: "x1.25" } },
            { name: "Tombstone", maxLevel: "13B", baseOdds: "1.25Qd", type: "Normal", maxStats: { sweets: "x2.6B", pumpkin: "x1.3B", pumpkinXp: "x13B", halloweenBulk: "+1k" } },
            { name: "Graveyard", maxLevel: "45B", baseOdds: "35Qd", type: "Normal", maxStats: { sweets: "x22.5B", pumpkin: "x36B", halloweenLuck: "x1.25" } },
            { name: "Coven", maxLevel: "160B", baseOdds: "1Qn", type: "Normal", maxStats: { sweets: "x80B", pumpkinXp: "x480B", halloweenBulk: "x1.3", halloweenLuck: "x1.3" } },
            { name: "Cobweb", maxLevel: "315B", baseOdds: "20Qn", type: "Normal", maxStats: { spookyOof: "x315B", pumpkinXp: "x158B", pumpkin: "x394B", sweets: "x189B", halloweenBulk: "x1.75", halloweenLuck: "x1.75" } },
            { name: "Scarecrow", maxLevel: "415B", baseOdds: "400Qn", type: "Normal", maxStats: { ghost: "x249B", pumpkinXp: "x415B", pumpkin: "x311B", sweets: "x332B", halloweenBulk: "x3", halloweenLuck: "x3" } },
            { name: "Coffin", maxLevel: "45T", baseOdds: "6.5Qn", type: "Noobinial", maxStats: { spookyOof: "x180T", ghost: "x90T", pumpkin: "x33.79T", candyCorn: "x1.5", halloweenBulk: "x4", halloweenLuck: "x1.5" } },
            { name: "Witch Fire", maxLevel: "7.5T", baseOdds: "5Sx", type: "Noobinial", maxStats: { spookyOof: "37.5T", ghost: "x30T", pumpkin: "x22.5T", candyCorn: "x2", pumpkinXp: "x15T", sweets: "x7.5T", halloweenBulk: "x5", halloweenLuck: "x2" } },
            { name: "Ghost Rider", maxLevel: "360B", baseOdds: "25Sp", type: "Noobinial", maxStats: { spookyOof: "4.5T", ghost: "3.6T", pumpkin: "2.7T", candyCorn: "x3", pumpkinXp: "1.8T", sweets: "900B", halloweenBulk: "x11", prism: "x1.2" } },
            { name: "Headless Horseman", maxLevel: "2500", baseOdds: "200DDe", type: "Noobinial", maxStats: { spookyOof: "125k", ghost: "125k", pumpkin: "62.5k", halloweenSpeed: "x7.5", sweets: "x250k", candyCorn: "x251", halloweenBulk: "x18.5", halloweenLuck: "x10" } }
        ],
        "Witch": [
            { name: "Broomstick", maxLevel: "2750", baseOdds: 1.01, type: "Normal", maxStats: { pumpkin: "x2.06k", pumpkinXp: "x8.25k", sweets: "x689", darkMagic: "x1.38k" } },
            { name: "Cauldron", maxLevel: "7500", baseOdds: "100T", type: "Normal", maxStats: { ghost: "x1.88k", spookyOof: "x2.25k", darkMagic: "x5.25k" } },
            { name: "Hex Dust", maxLevel: "40000", baseOdds: "200Sx", type: "Normal", maxStats: { ghost: "x20k", pumpkin: "x10k", eyeBalls: "x40k", halloweenBulk: "+5k" } },
            { name: "Nightbrew", maxLevel: "47500", baseOdds: "400No", type: "Normal", maxStats: { spookyOof: "x19k", pumpkinXp: "x23.79k", sweets: "x47.5k", darkMagic: "x33.29k" } },
            { name: "Crow", maxLevel: "72500", baseOdds: "10UDe", type: "Normal", maxStats: { ghost: "x36.29k", spookyOof: "x14.5k", pumpkin: "x54.4k", pumpkinXp: "x36.29k", sweets: "x18.1k", darkMagic: "x10.9k" } },
            { name: "Spellbound", maxLevel: "100k", baseOdds: "2.5DDe", type: "Normal", maxStats: { ghost: "x125k", spookyOof: "x100k", pumpkin: "x75k", pumpkinXp: "x150k", sweets: "x45k", darkMagic: "x35k", eyeBalls: "x75k", halloweenBulk: "+30k" } },
            { name: "Moonhex", maxLevel: "95k", baseOdds: "30DDe", type: "Normal", maxStats: { ghost: "x119k", spookyOof: "x95k", pumpkin: "x71.3k", pumpkinXp: "x47.5k", sweets: "x23.79k", darkMagic: "x9.5k" } },
            { name: "Spellbook", maxLevel: "111k", baseOdds: "240DDe", type: "Normal", maxStats: { spells: "x111k", spookyOof: "x111k", spellLuck: "x11.1k", spellBulk: "x2.22k", sweets: "x556k", pumpkin: "x556k", darkMagic: "x55.59k", halloweenBulk: "+60k" } },
            { name: "Covenmist", maxLevel: "125k", baseOdds: "1.75TDe", type: "Normal", maxStats: { spells: "x188k", spookyOof: "x250k", spellLuck: "x25k", spellBulk: "x6.25k", sweets: "x1.25M", pumpkin: "x938k", darkMagic: "x125k", halloweenBulk: "+90k" } },
            { name: "Hagshadow", maxLevel: "19.5M", baseOdds: "75De", type: "Noobinial", maxStats: { candyCorn: "x6.25", spookyOof: "x293M", eyeBalls: "x975k", spellBulk: "x11", spellLuck: "x9.75M", spells: "x58.5M", darkMagic: "x29.3M", halloweenBulk: "x8" } },
            { name: "Witchbane", maxLevel: "60k", baseOdds: "750UDe", type: "Noobinial", maxStats: { candyCorn: "x4.5", spookyOof: "x3M", itemGenerator: "x601", spellBulk: "x6", spellLuck: "x300k", spells: "x600k", darkMagic: "x1.2M", halloweenBulk: "x15" } },
            { name: "Eldritch", maxLevel: 100, baseOdds: "150TDe", type: "Noobinial", maxStats: { candyCorn: "x51", halloweenSpeed: "x5", itemGenerator: "x6", spellBulk: "x2", spellLuck: "x1k", spells: "x10k", darkMagic: "x20k", halloweenBulk: "x36" } }
        ],
        "Thanksgiving": [
            { name: "Harvest", maxLevel: 225, baseOdds: 1.05, type: "Normal", maxStats: { turkeyOof: "x79.7" } },
            { name: "Cranberry", maxLevel: 200, baseOdds: "20", type: "Normal", maxStats: { feathers: "x301", thanksgivingBulk: "+14" } },
            { name: "Cornucopia", maxLevel: 175, baseOdds: "500", type: "Normal", maxStats: { turkeyOof: "x88.5", thanksgivingBulk: "+35", thanksgivingLuck: "x1.75" } },
            { name: "Gravy", maxLevel: 175, baseOdds: "500k", type: "Normal", maxStats: { thanksgivingBulk: "+50", turkeyOof: "x1.75k", feathers: "x614", turkeyDamage: "x3" } },
            { name: "Pilgrim", maxLevel: 225, baseOdds: "15M", type: "Normal", maxStats: { turkeyOof: "x2.7k", feathers: "x282", thanksgivingBulk: "+100" } },
            { name: "Maple", maxLevel: 225, baseOdds: "850M", type: "Normal", maxStats: { turkeyOof: "x1.58k", feathers: "x395", turkeyDamage: "x2", thanksgivingBulk: "+100" } },
            { name: "Harvest King", maxLevel: "N/A", baseOdds: "1Qn", type: "Noobinial" },
            { name: "Harvest Lord", maxLevel: "N/A", baseOdds: "200Qn", type: "Noobinial" },
        ],
        "Turkey": [
            { name: "Gobbler", maxLevel: 60, baseOdds: 1.01, type: "Normal", maxStats: { turkeyOof: "x73", pies: "x2.5" } },
            { name: "Drumstick", maxLevel: 75, baseOdds: "300M", type: "Normal", maxStats: { pies: "x3", feathers: "x170" } },
            { name: "Wishbone", maxLevel: 75, baseOdds: "5B", type: "Normal", maxStats: { feathers: "x151", turkeyOof: "x451" } },
            { name: "Roasted", maxLevel: 75, baseOdds: "60B", type: "Normal", maxStats: { turkeyDamage: "x4.5", thanksgivingBulk: "+150", pies: "x8.5" } },
            { name: "Turkey", maxLevel: 90, baseOdds: "2T", type: "Normal", maxStats: { feathers: "x100", turkeyDamage: "x3" } },
            { name: "Turkey Lord", maxLevel: 75, baseOdds: "35T", type: "Normal", maxStats: { feathers: "x46", thanksgivingBulk: "+200", turkeyOof: "x38.5" } },
            { name: "Eternal Feast", maxLevel: 65, baseOdds: "750T", type: "Normal", maxStats: { feathers: "x131", turkeyDamage: "x33.5", turkeyOof: "x66" } },
            { name: "Harvest Crown", maxLevel: 50, baseOdds: "15Qd", type: "Normal", maxStats: { feathers: "x176", turkeyDamage: "x6", turkeyOof: "x126", thanksgivingBulk: "+350" } },
            { name: "Thanksgiving", maxLevel: "N/A", baseOdds: "12.5Qn", type: "Noobinial" },
            { name: "Gratitude", maxLevel: "N/A", baseOdds: "3.5Sx", type: "Noobinial" }
        ],
        "Snow": [
            { name: "Flake", maxLevel: 10, baseOdds: 1.05, type: "Normal", maxStats: { snow: "x11" } },
            { name: "Drift", maxLevel: 10, baseOdds: "12.5", type: "Normal", maxStats: { snow: "x3.5" } },
            { name: "Frost", maxLevel: 12, baseOdds: "100", type: "Normal", maxStats: { jingles: "x19", snow: "x2.1", christmasLuck: "x3.5" } },
            { name: "Avalanche", maxLevel: 15, baseOdds: "10k", type: "Normal", maxStats: { snow: "x2", jingles: "x76", christmasLuck: "x1.5", christmasBulk: "+5" } },
            { name: "Polar Vortex", maxLevel: "N/A", baseOdds: "15Qd", type: "Normal", maxStats: { snow: "x1.25", jingles: "x2", gifts: "x4.75", christmasBulk: "x2.5", christmasLuck: "x1.5" } },
        ],
        "Jingle": [
            { name: "Chime", maxLevel: 10, baseOdds: 1.11, type: "Normal", maxStats: { jingles: "x6", snow: "x1.5", christmasBulk: "+10", christmasLuck: "x6" } },
            { name: "Carol", maxLevel: 12, baseOdds: "150k", type: "Normal", maxStats: { jingles: "x13", christmasBulk: "+25", christmasLuck: "x3" } },
            { name: "Sleighbell", maxLevel: 15, baseOdds: "800k", type: "Normal", maxStats: { jingles: "x12.3", christmasBulk: "+50" } },
            { name: "Choir", maxLevel: 14, baseOdds: "3M", type: "Normal", maxStats: { jingles: "x18.5", christmasLuck: "x1.5" } },
            { name: "Harmony", maxLevel: 10, baseOdds: "50M", type: "Normal", maxStats: { jingles: "x23.5", snow: "x1.5", christmasBulk: "+150" } },
            { name: "Mega Bell", maxLevel: "N/A", baseOdds: "225Qd", type: "Normal" }
        ],
        "Gift": [
            { name: "Ribbon", maxLevel: 10, baseOdds: 1.11, type: "Normal", maxStats: { gifts: "x8", jingles: "x46", snow: "x1.8" } },
            { name: "Wrapping", maxLevel: 15, baseOdds: "1M", type: "Normal", maxStats: { gifts: "x12.3", jingles: "x12.3", christmasBulk: "+750" } },
            { name: "Stocking", maxLevel: 12, baseOdds: "50M", type: "Normal", maxStats: { gifts: "x7", snow: "x2.5", christmasBulk: "+900" } },
            { name: "Present", maxLevel: 10, baseOdds: "50B", type: "Normal", maxStats: { gifts: "x16", snow: "x2", jingles: "x4.5", christmasLuck: "x1.75", christmasBulk: "+1.5k" } },
            { name: "Hamper", maxLevel: 25, baseOdds: "325B", type: "Normal", maxStats: { snow: "x1.5", jingles: "x26", gifts: "x22.3", christmasLuck: "x2", christmasBulk: "+7.5k" } },
            { name: "Santa's Sack", maxLevel: 50, baseOdds: "2T", type: "Normal", maxStats: { snow: "x26", jingles: "x51", gifts: "x26", christmasBulk: "+25k", christmasLuck: "x2" } },
            { name: "Christmas Miracle", maxLevel: "N/A", baseOdds: "3.5Qn", type: "Normal" },
        ]
    }
};

// UI Elements
const speedInput = document.getElementById("speedSec");
const speedBoost = document.getElementById("speedBoost");
const bulkInput = document.getElementById("bulk");
const bulkBoost = document.getElementById("bulkBoost");
const luckInput = document.getElementById("luck");
const luckBoost = document.getElementById("luckBoost");
const hideInstantToggle = document.getElementById("hideInstantToggle");

const prismSpeedInput = document.getElementById("prismSpeedSec");
const prismSpeedBoost = document.getElementById("prismSpeedBoost");
const prismBulkInput = document.getElementById("prismBulk");
const prismBulkBoost = document.getElementById("prismBulkBoost");
const prismLuckInput = document.getElementById("prismLuck");
const prismLuckBoost = document.getElementById("prismLuckBoost");
const prismHideInstantToggle = document.getElementById("prismHideInstantToggle");

const realmContainer = document.getElementById("realmContainer");
const categoryContainer = document.getElementById("categoryContainer");
const rpsOutput = document.getElementById("rpsOutput");
const prismRpsOutput = document.getElementById("prismRpsOutput");
const runeResultContainer = document.getElementById("runeResultContainer");

const halloweenSpeedInput = document.getElementById("halloweenSpeedSec");
const halloweenSpeedBoost = document.getElementById("halloweenSpeedBoost");
const halloweenBulkInput = document.getElementById("halloweenBulk");
const halloweenBulkBoost = document.getElementById("halloweenBulkBoost");
const halloweenLuckInput = document.getElementById("halloweenLuck");
const halloweenLuckBoost = document.getElementById("halloweenLuckBoost");
const halloweenHideInstantToggle = document.getElementById("halloweenHideInstantToggle");
const halloweenRpsOutput = document.getElementById("halloweenRpsOutput");

const standardControls = document.getElementById("standardControls");
const halloweenControls = document.getElementById("halloweenControls");

const thanksgivingSpeedInput = document.getElementById("thanksgivingSpeedSec");
const thanksgivingSpeedBoost = document.getElementById("thanksgivingSpeedBoost");
const thanksgivingBulkInput = document.getElementById("thanksgivingBulk");
const thanksgivingBulkBoost = document.getElementById("thanksgivingBulkBoost");
const thanksgivingLuckInput = document.getElementById("thanksgivingLuck");
const thanksgivingLuckBoost = document.getElementById("thanksgivingLuckBoost");
const thanksgivingHideInstantToggle = document.getElementById("thanksgivingHideInstantToggle");
const thanksgivingRpsOutput = document.getElementById("thanksgivingRpsOutput");

const thanksgivingControls = document.getElementById("thanksgivingControls");
const thanksgivingMetrics = document.getElementById("thanksgivingMetrics");

const christmasSpeedInput = document.getElementById("christmasSpeedSec");
const christmasSpeedBoost = document.getElementById("christmasSpeedBoost");
const christmasBulkInput = document.getElementById("christmasBulk");
const christmasBulkBoost = document.getElementById("christmasBulkBoost");
const christmasLuckInput = document.getElementById("christmasLuck");
const christmasLuckBoost = document.getElementById("christmasLuckBoost");
const christmasHideInstantToggle = document.getElementById("christmasHideInstantToggle");
const christmasRpsOutput = document.getElementById("christmasRpsOutput");

const christmasControls = document.getElementById("christmasControls");
const christmasMetrics = document.getElementById("christmasMetrics");

let activeRealm = "";
let activeCategory = "";

function saveInputsToStorage() {
    localStorage.setItem("rune_speedSec", speedInput ? speedInput.value : "");
    localStorage.setItem("rune_speedBoost", speedBoost ? speedBoost.checked : false);
    localStorage.setItem("rune_bulk", bulkInput ? bulkInput.value : "");
    localStorage.setItem("rune_bulkBoost", bulkBoost ? bulkBoost.checked : false);
    localStorage.setItem("rune_luck", luckInput ? luckInput.value : "");
    localStorage.setItem("rune_luckBoost", luckBoost ? luckBoost.checked : false);
    if (hideInstantToggle) localStorage.setItem("rune_hideInstant", hideInstantToggle.checked);

    localStorage.setItem("prism_speedSec", prismSpeedInput ? prismSpeedInput.value : "");
    localStorage.setItem("prism_speedBoost", prismSpeedBoost ? prismSpeedBoost.checked : false);
    localStorage.setItem("prism_bulk", prismBulkInput ? prismBulkInput.value : "");
    localStorage.setItem("prism_bulkBoost", prismBulkBoost ? prismBulkBoost.checked : false);
    localStorage.setItem("prism_luck", prismLuckInput ? prismLuckInput.value : "");
    localStorage.setItem("prism_luckBoost", prismLuckBoost ? prismLuckBoost.checked : false);
    if (prismHideInstantToggle) localStorage.setItem("prism_hideInstant", prismHideInstantToggle.checked);

    localStorage.setItem("active_realm", activeRealm);
    localStorage.setItem("active_category", activeCategory);

    localStorage.setItem("halloween_speedSec", halloweenSpeedInput ? halloweenSpeedInput.value : "");
    localStorage.setItem("halloween_speedBoost", halloweenSpeedBoost ? halloweenSpeedBoost.checked : false);
    localStorage.setItem("halloween_bulk", halloweenBulkInput ? halloweenBulkInput.value : "");
    localStorage.setItem("halloween_bulkBoost", halloweenBulkBoost ? halloweenBulkBoost.checked : false);
    localStorage.setItem("halloween_luck", halloweenLuckInput ? halloweenLuckInput.value : "");
    localStorage.setItem("halloween_luckBoost", halloweenLuckBoost ? halloweenLuckBoost.checked : false);
    if (halloweenHideInstantToggle) localStorage.setItem("halloween_hideInstant", halloweenHideInstantToggle.checked);

    localStorage.setItem("thanksgiving_speedSec", thanksgivingSpeedInput ? thanksgivingSpeedInput.value : "");
    localStorage.setItem("thanksgiving_speedBoost", thanksgivingSpeedBoost ? thanksgivingSpeedBoost.checked : false);
    localStorage.setItem("thanksgiving_bulk", thanksgivingBulkInput ? thanksgivingBulkInput.value : "");
    localStorage.setItem("thanksgiving_bulkBoost", thanksgivingBulkBoost ? thanksgivingBulkBoost.checked : false);
    localStorage.setItem("thanksgiving_luck", thanksgivingLuckInput ? thanksgivingLuckInput.value : "");
    localStorage.setItem("thanksgiving_luckBoost", thanksgivingLuckBoost ? thanksgivingLuckBoost.checked : false);
    if (thanksgivingHideInstantToggle) localStorage.setItem("thanksgiving_hideInstant", thanksgivingHideInstantToggle.checked);

    localStorage.setItem("active_realm", activeRealm);
    localStorage.setItem("active_category", activeCategory);

    localStorage.setItem("christmas_speedSec", christmasSpeedInput ? christmasSpeedInput.value : "");
    localStorage.setItem("christmas_speedBoost", christmasSpeedBoost ? christmasSpeedBoost.checked : false);
    localStorage.setItem("christmas_bulk", christmasBulkInput ? christmasBulkInput.value : "");
    localStorage.setItem("christmas_bulkBoost", christmasBulkBoost ? christmasBulkBoost.checked : false);
    localStorage.setItem("christmas_luck", christmasLuckInput ? christmasLuckInput.value : "");
    localStorage.setItem("christmas_luckBoost", christmasLuckBoost ? christmasLuckBoost.checked : false);
    if (christmasHideInstantToggle) localStorage.setItem("christmas_hideInstant", christmasHideInstantToggle.checked);

    localStorage.setItem("active_realm", activeRealm);
    localStorage.setItem("active_category", activeCategory);
}

function loadSavedInputs() {
    if (speedInput && localStorage.getItem("rune_speedSec") !== null) speedInput.value = localStorage.getItem("rune_speedSec");
    if (speedBoost && localStorage.getItem("rune_speedBoost") !== null) speedBoost.checked = localStorage.getItem("rune_speedBoost") === "true";
    if (bulkInput && localStorage.getItem("rune_bulk") !== null) bulkInput.value = localStorage.getItem("rune_bulk");
    if (bulkBoost && localStorage.getItem("rune_bulkBoost") !== null) bulkBoost.checked = localStorage.getItem("rune_bulkBoost") === "true";
    if (luckInput && localStorage.getItem("rune_luck") !== null) luckInput.value = localStorage.getItem("rune_luck");
    if (luckBoost && localStorage.getItem("rune_luckBoost") !== null) luckBoost.checked = localStorage.getItem("rune_luckBoost") === "true";
    if (hideInstantToggle && localStorage.getItem("rune_hideInstant") !== null) hideInstantToggle.checked = localStorage.getItem("rune_hideInstant") === "true";

    if (prismSpeedInput && localStorage.getItem("prism_speedSec") !== null) prismSpeedInput.value = localStorage.getItem("prism_speedSec");
    if (prismSpeedBoost && localStorage.getItem("prism_speedBoost") !== null) prismSpeedBoost.checked = localStorage.getItem("prism_speedBoost") === "true";
    if (prismBulkInput && localStorage.getItem("prism_bulk") !== null) prismBulkInput.value = localStorage.getItem("prism_bulk");
    if (prismBulkBoost && localStorage.getItem("prism_bulkBoost") !== null) prismBulkBoost.checked = localStorage.getItem("prism_bulkBoost") === "true";
    if (prismLuckInput && localStorage.getItem("prism_luck") !== null) prismLuckInput.value = localStorage.getItem("prism_luck");
    if (prismLuckBoost && localStorage.getItem("prism_luckBoost") !== null) prismLuckBoost.checked = localStorage.getItem("prism_luckBoost") === "true";
    if (prismHideInstantToggle && localStorage.getItem("prism_hideInstant") !== null) prismHideInstantToggle.checked = localStorage.getItem("prism_hideInstant") === "true";

    if (halloweenSpeedInput && localStorage.getItem("halloween_speedSec") !== null) halloweenSpeedInput.value = localStorage.getItem("halloween_speedSec");
    if (halloweenSpeedBoost && localStorage.getItem("halloween_speedBoost") !== null) halloweenSpeedBoost.checked = localStorage.getItem("halloween_speedBoost") === "true";
    if (halloweenBulkInput && localStorage.getItem("halloween_bulk") !== null) halloweenBulkInput.value = localStorage.getItem("halloween_bulk");
    if (halloweenBulkBoost && localStorage.getItem("halloween_bulkBoost") !== null) halloweenBulkBoost.checked = localStorage.getItem("halloween_bulkBoost") === "true";
    if (halloweenLuckInput && localStorage.getItem("halloween_luck") !== null) halloweenLuckInput.value = localStorage.getItem("halloween_luck");
    if (halloweenLuckBoost && localStorage.getItem("halloween_luckBoost") !== null) halloweenLuckBoost.checked = localStorage.getItem("halloween_luckBoost") === "true";
    if (halloweenHideInstantToggle && localStorage.getItem("halloween_hideInstant") !== null) halloweenHideInstantToggle.checked = localStorage.getItem("halloween_hideInstant") === "true";

    if (thanksgivingSpeedInput && localStorage.getItem("thanksgiving_speedSec") !== null) thanksgivingSpeedInput.value = localStorage.getItem("thanksgiving_speedSec");
    if (thanksgivingSpeedBoost && localStorage.getItem("thanksgiving_speedBoost") !== null) thanksgivingSpeedBoost.checked = localStorage.getItem("thanksgiving_speedBoost") === "true";
    if (thanksgivingBulkInput && localStorage.getItem("thanksgiving_bulk") !== null) thanksgivingBulkInput.value = localStorage.getItem("thanksgiving_bulk");
    if (thanksgivingBulkBoost && localStorage.getItem("thanksgiving_bulkBoost") !== null) thanksgivingBulkBoost.checked = localStorage.getItem("thanksgiving_bulkBoost") === "true";
    if (thanksgivingLuckInput && localStorage.getItem("thanksgiving_luck") !== null) thanksgivingLuckInput.value = localStorage.getItem("thanksgiving_luck");
    if (thanksgivingLuckBoost && localStorage.getItem("thanksgiving_luckBoost") !== null) thanksgivingLuckBoost.checked = localStorage.getItem("thanksgiving_luckBoost") === "true";
    if (thanksgivingHideInstantToggle && localStorage.getItem("thanksgiving_hideInstant") !== null) thanksgivingHideInstantToggle.checked = localStorage.getItem("thanksgiving_hideInstant") === "true";

    if (christmasSpeedInput && localStorage.getItem("christmas_speedSec") !== null) christmasSpeedInput.value = localStorage.getItem("christmas_speedSec");
    if (christmasSpeedBoost && localStorage.getItem("christmas_speedBoost") !== null) christmasSpeedBoost.checked = localStorage.getItem("christmas_speedBoost") === "true";
    if (christmasBulkInput && localStorage.getItem("christmas_bulk") !== null) christmasBulkInput.value = localStorage.getItem("christmas_bulk");
    if (christmasBulkBoost && localStorage.getItem("christmas_bulkBoost") !== null) christmasBulkBoost.checked = localStorage.getItem("christmas_bulkBoost") === "true";
    if (christmasLuckInput && localStorage.getItem("christmas_luck") !== null) christmasLuckInput.value = localStorage.getItem("christmas_luck");
    if (christmasLuckBoost && localStorage.getItem("christmas_luckBoost") !== null) christmasLuckBoost.checked = localStorage.getItem("christmas_luckBoost") === "true";
    if (christmasHideInstantToggle && localStorage.getItem("christmas_hideInstant") !== null) christmasHideInstantToggle.checked = localStorage.getItem("christmas_hideInstant") === "true";
}

function initRealms() {
    if (!realmContainer) return;
    realmContainer.innerHTML = "";

    const realms = Object.keys(gameData);
    const savedRealm = localStorage.getItem("active_realm");
    activeRealm = (savedRealm && gameData[savedRealm]) ? savedRealm : realms[0];

    realms.forEach(realm => {
        let btn = document.createElement("button");
        btn.className = `btn-select ${realm === activeRealm ? "active" : ""}`;
        btn.textContent = realm;
        btn.addEventListener("click", () => {
            activeRealm = realm;
            document.querySelectorAll("#realmContainer .btn-select").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            updateCategories();
        });
        realmContainer.appendChild(btn);
    });

    updateCategories();
}

function updateCategories() {
    if (!categoryContainer) return;
    categoryContainer.innerHTML = "";
    if (!gameData[activeRealm]) return;

    const categories = Object.keys(gameData[activeRealm]);
    const savedCategory = localStorage.getItem("active_category");
    activeCategory = (savedCategory && gameData[activeRealm][savedCategory]) ? savedCategory : categories[0];

    categories.forEach(category => {
        let btn = document.createElement("button");
        btn.className = `btn-select ${category === activeCategory ? "active" : ""}`;
        btn.textContent = category;
        btn.addEventListener("click", () => {
            activeCategory = category;
            document.querySelectorAll("#categoryContainer .btn-select").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            calculate();
        });
        categoryContainer.appendChild(btn);
    });

    calculate();
}

const standardPrismMetrics = document.getElementById("standardPrismMetrics");
const halloweenMetrics = document.getElementById("halloweenMetrics");

function calculate() {
    const isHalloweenCategory = ["spooky", "pumpkin", "witch"].includes(activeCategory.toLowerCase());
    const isThanksgivingCategory = ["thanksgiving", "turkey"].includes(activeCategory.toLowerCase());
    const isChristmasCategory = ["snow", "jingle", "gift"].includes(activeCategory.toLowerCase());
    const isPrismCategory = activeCategory.toLowerCase().includes("prism");

    // Toggle Dynamic Backgrounds
    document.body.classList.toggle("halloween-active", isHalloweenCategory);
    document.body.classList.toggle("thanksgiving-active", isThanksgivingCategory);
    document.body.classList.toggle("christmas-active", isChristmasCategory);

    // Toggle Input Panel Visibility
    const isEventCategory = isHalloweenCategory || isThanksgivingCategory || isChristmasCategory;
    if (standardControls) standardControls.style.display = isEventCategory ? "none" : "block";
    if (halloweenControls) halloweenControls.style.display = isHalloweenCategory ? "block" : "none";
    if (thanksgivingControls) thanksgivingControls.style.display = isThanksgivingCategory ? "block" : "none";
    if (christmasControls) christmasControls.style.display = isChristmasCategory ? "block" : "none";

    // Toggle Metric Box Visibility
    if (standardPrismMetrics) standardPrismMetrics.style.display = isEventCategory ? "none" : "block";
    if (halloweenMetrics) halloweenMetrics.style.display = isHalloweenCategory ? "block" : "none";
    if (thanksgivingMetrics) thanksgivingMetrics.style.display = isThanksgivingCategory ? "block" : "none";
    if (christmasMetrics) christmasMetrics.style.display = isChristmasCategory ? "block" : "none";

    // 1. Calculate Standard Rune Stats
    let rawSpeedSec = parseFloat(speedInput.value);
    if (isNaN(rawSpeedSec) || rawSpeedSec < 0.05) rawSpeedSec = 0.05;
    let runeFinalSpeed = (1 / rawSpeedSec) * (speedBoost.checked ? 2.0 : 1.0);
    let runeFinalBulk = parseSuffixNumber(bulkInput.value) * (bulkBoost.checked ? 2.0 : 1.0);
    let runeFinalLuck = parseSuffixNumber(luckInput.value) * (luckBoost.checked ? 2.0 : 1.0);
    const runeTotalRps = runeFinalSpeed * runeFinalBulk;

    // 2. Calculate Prism Stats
    let rawPrismSpeedSec = parseFloat(prismSpeedInput.value);
    if (isNaN(rawPrismSpeedSec) || rawPrismSpeedSec < 0.05) rawPrismSpeedSec = 0.05;
    let prismFinalSpeed = (1 / rawPrismSpeedSec) * (prismSpeedBoost.checked ? 2.0 : 1.0);
    let prismFinalBulk = parseSuffixNumber(prismBulkInput.value) * (prismBulkBoost.checked ? 2.0 : 1.0);
    let prismFinalLuck = parseSuffixNumber(prismLuckInput.value) * (prismLuckBoost.checked ? 2.0 : 1.0);
    const prismTotalRps = prismFinalSpeed * prismFinalBulk;

    // 3. Calculate Halloween Stats
    let rawHallowSpeedSec = parseFloat(halloweenSpeedInput?.value || 1);
    if (isNaN(rawHallowSpeedSec) || rawHallowSpeedSec < 0.05) rawHallowSpeedSec = 0.05;
    let hallowFinalSpeed = (1 / rawHallowSpeedSec) * (halloweenSpeedBoost?.checked ? 2.0 : 1.0);
    let hallowFinalBulk = parseSuffixNumber(halloweenBulkInput?.value) * (halloweenBulkBoost?.checked ? 2.0 : 1.0);
    let hallowFinalLuck = parseSuffixNumber(halloweenLuckInput?.value) * (halloweenLuckBoost?.checked ? 2.0 : 1.0);
    const hallowTotalRps = hallowFinalSpeed * hallowFinalBulk;

    // 4. Calculate Thanksgiving Stats
    let rawThanksSpeedSec = parseFloat(thanksgivingSpeedInput?.value || 0.2);
    if (isNaN(rawThanksSpeedSec) || rawThanksSpeedSec < 0.05) rawThanksSpeedSec = 0.05;
    let thanksFinalSpeed = (1 / rawThanksSpeedSec) * (thanksgivingSpeedBoost?.checked ? 2.0 : 1.0);
    let thanksFinalBulk = parseSuffixNumber(thanksgivingBulkInput?.value) * (thanksgivingBulkBoost?.checked ? 2.0 : 1.0);
    let thanksFinalLuck = parseSuffixNumber(thanksgivingLuckInput?.value) * (thanksgivingLuckBoost?.checked ? 2.0 : 1.0);
    const thanksTotalRps = thanksFinalSpeed * thanksFinalBulk;

    // 5. Calculate Christmas Stats
    let rawChristmasSpeedSec = parseFloat(christmasSpeedInput?.value || 0.2);
    if (isNaN(rawChristmasSpeedSec) || rawChristmasSpeedSec < 0.05) rawChristmasSpeedSec = 0.05;
    let christmasFinalSpeed = (1 / rawChristmasSpeedSec) * (christmasSpeedBoost?.checked ? 2.0 : 1.0);
    let christmasFinalBulk = parseSuffixNumber(christmasBulkInput?.value) * (christmasBulkBoost?.checked ? 2.0 : 1.0);
    let christmasFinalLuck = parseSuffixNumber(christmasLuckInput?.value) * (christmasLuckBoost?.checked ? 2.0 : 1.0);
    const christmasTotalRps = christmasFinalSpeed * christmasFinalBulk;

    // Update RPS Displays
    if (rpsOutput) rpsOutput.innerText = formatSuffixNumber(runeTotalRps);
    if (prismRpsOutput) prismRpsOutput.innerText = formatSuffixNumber(prismTotalRps);
    if (halloweenRpsOutput) halloweenRpsOutput.innerText = formatSuffixNumber(hallowTotalRps);
    if (thanksgivingRpsOutput) thanksgivingRpsOutput.innerText = formatSuffixNumber(thanksTotalRps);
    if (christmasRpsOutput) christmasRpsOutput.innerText = formatSuffixNumber(christmasTotalRps);

    if (!activeRealm || !activeCategory || !gameData[activeRealm] || !gameData[activeRealm][activeCategory]) {
        if (runeResultContainer) runeResultContainer.innerHTML = "";
        return;
    }

    const itemsList = gameData[activeRealm][activeCategory];
    if (!itemsList || itemsList.length === 0) return;

    const shouldHideInstant = isChristmasCategory
        ? (christmasHideInstantToggle ? christmasHideInstantToggle.checked : false)
        : isThanksgivingCategory
            ? (thanksgivingHideInstantToggle ? thanksgivingHideInstantToggle.checked : false)
            : isHalloweenCategory
                ? (halloweenHideInstantToggle ? halloweenHideInstantToggle.checked : false)
                : isPrismCategory
                    ? (prismHideInstantToggle ? prismHideInstantToggle.checked : false)
                    : (hideInstantToggle ? hideInstantToggle.checked : false);

    let htmlOutput = "";

    itemsList.forEach(item => {
        const isNoobinial = item.type.toLowerCase().includes("noobinial");

        let currentLuck, currentRps;
        if (isChristmasCategory) {
            currentLuck = christmasFinalLuck;
            currentRps = christmasTotalRps;
        } else if (isThanksgivingCategory) {
            currentLuck = thanksFinalLuck;
            currentRps = thanksTotalRps;
        } else if (isHalloweenCategory) {
            currentLuck = hallowFinalLuck;
            currentRps = hallowTotalRps;
        } else if (isPrismCategory) {
            currentLuck = prismFinalLuck;
            currentRps = prismTotalRps;
        } else {
            currentLuck = runeFinalLuck;
            currentRps = runeTotalRps;
        }

        const effectiveLuck = isNoobinial ? 1.0 : (currentLuck > 0 ? currentLuck : 1.0);
        const rawBaseOdds = parseSuffixNumber(item.baseOdds);
        const effectiveOdds = rawBaseOdds / effectiveLuck;
        const avgSeconds = currentRps > 0 ? effectiveOdds / currentRps : 0;
        const isInstant = effectiveOdds <= 1 || avgSeconds < 0.01;

        if (shouldHideInstant && isInstant && !isNoobinial) return;

        let oddsDisplay = isInstant ? `<span class="instant">Instant Collect</span>` : `1 / ${formatSuffixNumber(effectiveOdds)} chance`;
        let timeDisplay = isInstant ? `<span class="instant">Instant</span>` : formatTime(avgSeconds);

        // Label mapping for custom stats
        const statLabels = {
            oof: "Max Oof",
            rebirth: "Max Rebirth",
            fire: "Max Fire",
            runeBulk: "Max Rune Bulk",
            runeLuck: "Max Rune Luck",
            runeSpeed: "Max Rune Speed",
            blaze: "Max Blaze",
            prism: "Max Prism",
            coin: "Max Coin",
            bread: "Max Bread",
            cash: "Max Cash",
            tierLuck: "Max Tier Luck",
            tierBulk: "Max Tier Bulk",
            hackPoints: "Max Hack Points",
            wheat: "Max Wheat",
            prismRuneSpeed: "Max Prism Rune Speed",
            planks: "Max Planks",
            ice: "Max Ice",
            ash: "Max Ash",
            wood: "Max Wood",
            gems: "Max Gems",
            bones: "Max Bones",
            sand: "Max Sand",
            water: "Max Water",
            shovelDamage: "Max Shovel Damage",
            swordDamage: "Max Sword Damage",
            oreDamage: "Max Ore Damage",
            oreStats: "Max Ore Stats",
            souls: "Max Souls",
            meat: "Max Meat",
            prismRuneLuck: "Max Prism Rune Luck",
            prismRuneBulk: "Max Prism Rune Bulk",
            goals: "Max Goals",
            footballRuneLuck: "Max Football Rune Luck",
            footballRuneBulk: "Max Football Rune Bulk",
            stars: "Max Stars",
            moon: "Max Moon",
            chips: "Max Chips",
            planets: "Max Planets",
            blackholes: "Max Blackholes",
            spacePoints: "Max Space Points",
            alienCash: "Max Alien Cash",
            alienXP: "Max Alien XP",
            yang: "Max Yang",
            yin: "Max Yin",
            knowledge: "Max Knowledge",
            swordDamage: "Max Sword Damage",
            bubbles: "Max Bubbles",
            air: "Max Air",
            coral: "Max Coral",
            oil: "Max Oil",
            trashCash: "Max Trash Cash",
            pearl: "Max Pearl",
            seaPoints: "Max Sea Points",
            glory: "Max Glory",
            momentum: "Max Momentum",
            thunder: "Max Thunder",
            radiance: "Max Radiance",
            starlight: "Max Starlight",
            burden: "Max Burden",
            authority: "Max Authority",
            chariotStrength: "Max Chariot Strength",
            chariotNoobPower: "Max Chariot Noob Power",
            colosseumDamage: "Max Colosseum Damage",
            colosseumHp: "Max Colosseum HP",
            spookyOof: "Max Spooky Oof",
            ghost: "Max Ghost",
            pumpkin: "Max Pumpkin",
            pumpkinXp: "Max Pumpkin XP",
            sweets: "Max Sweets",
            candyCorn: "Max Candy Corn",
            halloweenLuck: "Max Halloween Luck",
            halloweenBulk: "Max Halloween Bulk",
            halloweenSpeed: "Max Halloween Speed",
            darkMagic: "Max Dark Magic",
            eyeBalls: "Max Eyeballs",
            spells: "Max Spells",
            spellLuck: "Max Spell Luck",
            spellBulk: "Max Spell Bulk",
            itemGenerator: "Max Item Generator",
            turkeyOof: "Max Turkey Oof",
            turkeyDamage: "Max Turkey Damage",
            feathers: "Max Feathers",
            pies: "Max Pies",
            thanksgivingLuck: "Max Thanksgiving Luck",
            thanksgivingBulk: "Max Thanksgiving Bulk",
            snow: "Max Snow",
            jingles: "Max Jingles",
            gifts: "Max Gifts",
            christmasLuck: "Max Christmas Luck",
            christmasBulk: "Max Christmas Bulk",
        };

        // Dynamically build stat rows for stats that exist in gameData
        let statsHtml = "";
        if (item.maxStats) {
            Object.entries(item.maxStats).forEach(([key, value]) => {
                if (value) {
                    const label = statLabels[key] || key;
                    statsHtml += `<div class="rune-stat"><strong>${label}:</strong> <code>${value}</code></div>`;
                }
            });
        }

        // Only output the expansion section if at least one stat exists
        let expandSection = "";
        if (statsHtml !== "") {
            expandSection = `
        <div class="rune-expand-content">
          <div class="expand-divider"></div>
          ${statsHtml}
        </div>`;
        }

        htmlOutput += `
  <div class="rune-card ${isPrismCategory ? "prism-card" : ""} ${isNoobinial ? "noobinial" : ""}" 
       data-name="${item.name.toLowerCase().replace(/\s+/g, '-')}"
       data-type="${item.type.toLowerCase().replace(/\s+/g, '-')}"
       style="${item.bg ? `background: ${item.bg} !important;` : ''}">
    <div class="rune-title">${item.name}${item.maxLevel ? `<span class="rune-level">(Lvl. ${item.maxLevel})</span>` : ''}</div>
    <div class="rune-badge">${activeCategory} • <span class="rune-type">${item.type}</span></div>
    <div class="rune-stat"><strong>Base Odds:</strong> 1 / ${formatSuffixNumber(rawBaseOdds)}</div>
    <div class="rune-stat"><strong>Effective Odds:</strong> ${oddsDisplay}</div>
    <div class="rune-stat"><strong>Avg Time to Get:</strong> <code>${timeDisplay}</code></div>

    ${expandSection}
  </div>
`;
    });

    if (runeResultContainer) runeResultContainer.innerHTML = htmlOutput;
    saveInputsToStorage();
}

// Event Listeners - Runes
[halloweenSpeedInput, halloweenSpeedBoost, halloweenBulkInput, halloweenBulkBoost, halloweenLuckInput, halloweenLuckBoost, halloweenHideInstantToggle].forEach(el => {
    if (el) {
        el.addEventListener("input", calculate);
        el.addEventListener("change", calculate);
    }
});

if (hideInstantToggle) hideInstantToggle.addEventListener("change", calculate);
[speedInput, speedBoost, bulkInput, bulkBoost, luckInput, luckBoost].forEach(el => {
    if (el) {
        el.addEventListener("input", calculate);
        el.addEventListener("change", calculate);
    }
});

if (speedInput) {
    speedInput.addEventListener("blur", () => {
        if (parseFloat(speedInput.value) < 0.05 || isNaN(parseFloat(speedInput.value))) {
            speedInput.value = "0.05";
            calculate();
        }
    });
}

// Event Listeners - Prisms
if (prismHideInstantToggle) prismHideInstantToggle.addEventListener("change", calculate);
[prismSpeedInput, prismSpeedBoost, prismBulkInput, prismBulkBoost, prismLuckInput, prismLuckBoost].forEach(el => {
    if (el) {
        el.addEventListener("input", calculate);
        el.addEventListener("change", calculate);
    }
});

if (prismSpeedInput) {
    prismSpeedInput.addEventListener("blur", () => {
        if (parseFloat(prismSpeedInput.value) < 0.05 || isNaN(parseFloat(prismSpeedInput.value))) {
            prismSpeedInput.value = "0.05";
            calculate();
        }
    });
}

[thanksgivingSpeedInput, thanksgivingSpeedBoost, thanksgivingBulkInput, thanksgivingBulkBoost, thanksgivingLuckInput, thanksgivingLuckBoost, thanksgivingHideInstantToggle
].forEach(el => {
    if (el) {
        el.addEventListener("input", calculate);
        el.addEventListener("change", calculate);
    }
});

if (thanksgivingSpeedInput) {
    thanksgivingSpeedInput.addEventListener("blur", () => {
        if (parseFloat(thanksgivingSpeedInput.value) < 0.05 || isNaN(parseFloat(thanksgivingSpeedInput.value))) {
            thanksgivingSpeedInput.value = "0.05";
            calculate();
        }
    });
}

[christmasSpeedInput, christmasSpeedBoost, christmasBulkInput, christmasBulkBoost, christmasLuckInput, christmasLuckBoost, christmasHideInstantToggle
].forEach(el => {
    if (el) {
        el.addEventListener("input", calculate);
        el.addEventListener("change", calculate);
    }
});

if (christmasSpeedInput) {
    christmasSpeedInput.addEventListener("blur", () => {
        if (parseFloat(christmasSpeedInput.value) < 0.05 || isNaN(parseFloat(christmasSpeedInput.value))) {
            christmasSpeedInput.value = "0.05";
            calculate();
        }
    });
}

// Initialization
document.addEventListener("DOMContentLoaded", () => {
    loadSavedInputs();
    initRealms();
});