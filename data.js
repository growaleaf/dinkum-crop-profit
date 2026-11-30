const CROPS = [
  {
    "name": "Rice",
    "season": "Year-round",
    "daysToGrow": 9,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 120,
    "sellPrice": 144,
    "profitPerHarvest": 24,
    "profitPerDay": 2.67
  },
  {
    "name": "Sugar Cane",
    "season": "Year-round",
    "daysToGrow": 12,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 400,
    "sellPrice": 560,
    "profitPerHarvest": 160,
    "profitPerDay": 13.33
  },
  {
    "name": "Wheat",
    "season": "Year-round",
    "daysToGrow": 9,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 360,
    "sellPrice": 216,
    "profitPerHarvest": -144,
    "profitPerDay": -16.0
  },
  {
    "name": "Coffee Bean",
    "season": "Spring",
    "daysToGrow": 16,
    "singleHarvest": false,
    "regrowDays": 10,
    "regrowsEveryRaw": "10 days",
    "seedCost": 13600,
    "sellPrice": 295,
    "profitPerHarvest": -13305,
    "profitPerDay": -831.56
  },
  {
    "name": "Potato",
    "season": "Spring",
    "daysToGrow": 10,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 640,
    "sellPrice": 640,
    "profitPerHarvest": 0,
    "profitPerDay": 0.0
  },
  {
    "name": "Green Bean",
    "season": "Spring and Summer",
    "daysToGrow": 11,
    "singleHarvest": false,
    "regrowDays": 5,
    "regrowsEveryRaw": "5 days",
    "seedCost": 1360,
    "sellPrice": 295,
    "profitPerHarvest": -1065,
    "profitPerDay": -96.82
  },
  {
    "name": "Onion",
    "season": "Spring and Summer",
    "daysToGrow": 7,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 540,
    "sellPrice": 450,
    "profitPerHarvest": -90,
    "profitPerDay": -12.86
  },
  {
    "name": "Beetroot",
    "season": "Summer",
    "daysToGrow": 7,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 570,
    "sellPrice": 1425,
    "profitPerHarvest": 855,
    "profitPerDay": 122.14
  },
  {
    "name": "Mighty Spread",
    "season": "Summer",
    "daysToGrow": 15,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 300000,
    "sellPrice": 120000,
    "profitPerHarvest": -180000,
    "profitPerDay": -12000.0
  },
  {
    "name": "Watermelon",
    "season": "Summer",
    "daysToGrow": 11,
    "singleHarvest": false,
    "regrowDays": 7,
    "regrowsEveryRaw": "7 days",
    "seedCost": 385,
    "sellPrice": 3080,
    "profitPerHarvest": 2695,
    "profitPerDay": 245.0
  },
  {
    "name": "Tomato",
    "season": "Summer and Autumn",
    "daysToGrow": 11,
    "singleHarvest": false,
    "regrowDays": 6,
    "regrowsEveryRaw": "6 days",
    "seedCost": 1620,
    "sellPrice": 351,
    "profitPerHarvest": -1269,
    "profitPerDay": -115.36
  },
  {
    "name": "Cabbage",
    "season": "Autumn",
    "daysToGrow": 8,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 700,
    "sellPrice": 1750,
    "profitPerHarvest": 1050,
    "profitPerDay": 131.25
  },
  {
    "name": "Pumpkin",
    "season": "Autumn",
    "daysToGrow": 11,
    "singleHarvest": false,
    "regrowDays": 7,
    "regrowsEveryRaw": "7 days",
    "seedCost": 780,
    "sellPrice": 3120,
    "profitPerHarvest": 2340,
    "profitPerDay": 212.73
  },
  {
    "name": "Corn",
    "season": "Autumn and Winter",
    "daysToGrow": 11,
    "singleHarvest": false,
    "regrowDays": 6,
    "regrowsEveryRaw": "6 days",
    "seedCost": 1100,
    "sellPrice": 358,
    "profitPerHarvest": -742,
    "profitPerDay": -67.45
  },
  {
    "name": "Carrot",
    "season": "Winter",
    "daysToGrow": 7,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 570,
    "sellPrice": 475,
    "profitPerHarvest": -95,
    "profitPerDay": -13.57
  },
  {
    "name": "Kale",
    "season": "Winter",
    "daysToGrow": 6,
    "singleHarvest": true,
    "regrowDays": null,
    "regrowsEveryRaw": "Single harvest",
    "seedCost": 760,
    "sellPrice": 1520,
    "profitPerHarvest": 760,
    "profitPerDay": 126.67
  }
];

// Planner arithmetic, shared between the page and test.js.
// Single-harvest crops: each harvest needs a fresh seed, so cost scales with harvests.
// Regrow crops: one seed buys the plant, which then regrows on its own every regrowDays.
// Returns null when the crop cannot be planned (unparsed regrow interval) per the CHARTER rule:
// "if the text cannot be parsed to a number, show 'see source' and exclude from the planner."
function computeHarvests(crop, daysAvailable) {
  if (daysAvailable < crop.daysToGrow) {
    return { harvests: 0, netProfit: 0 };
  }
  if (crop.singleHarvest) {
    var harvests = Math.floor(daysAvailable / crop.daysToGrow);
    return { harvests: harvests, netProfit: harvests * crop.profitPerHarvest };
  }
  if (typeof crop.regrowDays !== "number") {
    return null;
  }
  var extraDays = daysAvailable - crop.daysToGrow;
  var harvests = 1 + Math.floor(extraDays / crop.regrowDays);
  var netProfit = harvests * crop.sellPrice - crop.seedCost;
  return { harvests: harvests, netProfit: netProfit };
}

if (typeof module !== "undefined") module.exports = { CROPS: CROPS, computeHarvests: computeHarvests };
