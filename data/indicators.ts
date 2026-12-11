/* Generated from world-atlas country ids + World Bank indicators. */
export type Reading = { value: number; year: number };

export type CountryRecord = {
  id: string;
  iso2: string;
  name: string;
  region: string;
  /** [longitude, latitude] of the capital, when known. */
  capital: [number, number] | null;
  life: Reading | null;
  income: Reading | null;
  internet: Reading | null;
  urban: Reading | null;
};

export const DATA_NOTE = "World Bank, latest value per country (2015–2025).";

export const countries: CountryRecord[] = [
  {
    "id": "004",
    "iso2": "AF",
    "name": "Afghanistan",
    "region": "Southern Asia",
    "capital": [
      69.1761,
      34.5228
    ],
    "life": {
      "value": 66.3,
      "year": 2024
    },
    "income": {
      "value": 417,
      "year": 2024
    },
    "internet": {
      "value": 16.1,
      "year": 2024
    },
    "urban": {
      "value": 25.9,
      "year": 2025
    }
  },
  {
    "id": "248",
    "iso2": "AX",
    "name": "Åland Islands",
    "region": "Northern Europe",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "008",
    "iso2": "AL",
    "name": "Albania",
    "region": "Southern Europe",
    "capital": [
      19.8172,
      41.3317
    ],
    "life": {
      "value": 79.8,
      "year": 2024
    },
    "income": {
      "value": 12998,
      "year": 2025
    },
    "internet": {
      "value": 85.9,
      "year": 2024
    },
    "urban": {
      "value": 58.9,
      "year": 2025
    }
  },
  {
    "id": "012",
    "iso2": "DZ",
    "name": "Algeria",
    "region": "Northern Africa",
    "capital": [
      3.05097,
      36.7397
    ],
    "life": {
      "value": 76.5,
      "year": 2024
    },
    "income": {
      "value": 6051,
      "year": 2025
    },
    "internet": {
      "value": 77.4,
      "year": 2024
    },
    "urban": {
      "value": 75.8,
      "year": 2025
    }
  },
  {
    "id": "016",
    "iso2": "AS",
    "name": "American Samoa",
    "region": "Polynesia",
    "capital": [
      -170.691,
      -14.2846
    ],
    "life": {
      "value": 73,
      "year": 2024
    },
    "income": {
      "value": 18017,
      "year": 2022
    },
    "internet": null,
    "urban": {
      "value": 80.5,
      "year": 2025
    }
  },
  {
    "id": "020",
    "iso2": "AD",
    "name": "Andorra",
    "region": "Southern Europe",
    "capital": [
      1.5218,
      42.5075
    ],
    "life": {
      "value": 84.2,
      "year": 2024
    },
    "income": {
      "value": 54292,
      "year": 2025
    },
    "internet": {
      "value": 94.4,
      "year": 2024
    },
    "urban": {
      "value": 88.9,
      "year": 2025
    }
  },
  {
    "id": "024",
    "iso2": "AO",
    "name": "Angola",
    "region": "Sub-Saharan Africa",
    "capital": [
      13.242,
      -8.81155
    ],
    "life": {
      "value": 64.8,
      "year": 2024
    },
    "income": {
      "value": 3129,
      "year": 2025
    },
    "internet": {
      "value": 40.7,
      "year": 2024
    },
    "urban": {
      "value": 71.5,
      "year": 2025
    }
  },
  {
    "id": "660",
    "iso2": "AI",
    "name": "Anguilla",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "010",
    "iso2": "AQ",
    "name": "Antarctica",
    "region": "",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "028",
    "iso2": "AG",
    "name": "Antigua and Barbuda",
    "region": "Latin America and the Caribbean",
    "capital": [
      -61.8456,
      17.1175
    ],
    "life": {
      "value": 77.8,
      "year": 2024
    },
    "income": {
      "value": 24819,
      "year": 2025
    },
    "internet": {
      "value": 72.7,
      "year": 2024
    },
    "urban": {
      "value": 24.3,
      "year": 2025
    }
  },
  {
    "id": "032",
    "iso2": "AR",
    "name": "Argentina",
    "region": "Latin America and the Caribbean",
    "capital": [
      -58.4173,
      -34.6118
    ],
    "life": {
      "value": 77.5,
      "year": 2024
    },
    "income": {
      "value": 14898,
      "year": 2025
    },
    "internet": {
      "value": 89.7,
      "year": 2024
    },
    "urban": {
      "value": 92.4,
      "year": 2025
    }
  },
  {
    "id": "051",
    "iso2": "AM",
    "name": "Armenia",
    "region": "Western Asia",
    "capital": [
      44.509,
      40.1596
    ],
    "life": {
      "value": 78.3,
      "year": 2024
    },
    "income": {
      "value": 9474,
      "year": 2025
    },
    "internet": {
      "value": 81.3,
      "year": 2024
    },
    "urban": {
      "value": 65.9,
      "year": 2025
    }
  },
  {
    "id": "533",
    "iso2": "AW",
    "name": "Aruba",
    "region": "Latin America and the Caribbean",
    "capital": [
      -70.0167,
      12.5167
    ],
    "life": {
      "value": 76.5,
      "year": 2024
    },
    "income": {
      "value": 38591,
      "year": 2024
    },
    "internet": {
      "value": 97.2,
      "year": 2017
    },
    "urban": {
      "value": 61.7,
      "year": 2025
    }
  },
  {
    "id": "036",
    "iso2": "AU",
    "name": "Australia",
    "region": "Australia and New Zealand",
    "capital": [
      149.129,
      -35.282
    ],
    "life": {
      "value": 83.1,
      "year": 2024
    },
    "income": {
      "value": 65130,
      "year": 2025
    },
    "internet": {
      "value": 96.1,
      "year": 2024
    },
    "urban": {
      "value": 87.7,
      "year": 2025
    }
  },
  {
    "id": "040",
    "iso2": "AT",
    "name": "Austria",
    "region": "Western Europe",
    "capital": [
      16.3798,
      48.2201
    ],
    "life": {
      "value": 82,
      "year": 2024
    },
    "income": {
      "value": 62930,
      "year": 2025
    },
    "internet": {
      "value": 91.9,
      "year": 2025
    },
    "urban": {
      "value": 69.7,
      "year": 2025
    }
  },
  {
    "id": "031",
    "iso2": "AZ",
    "name": "Azerbaijan",
    "region": "Western Asia",
    "capital": [
      49.8932,
      40.3834
    ],
    "life": {
      "value": 74.6,
      "year": 2024
    },
    "income": {
      "value": 7411,
      "year": 2025
    },
    "internet": {
      "value": 90.8,
      "year": 2025
    },
    "urban": {
      "value": 58.6,
      "year": 2025
    }
  },
  {
    "id": "044",
    "iso2": "BS",
    "name": "Bahamas",
    "region": "Latin America and the Caribbean",
    "capital": [
      -77.339,
      25.0661
    ],
    "life": {
      "value": 74.7,
      "year": 2024
    },
    "income": {
      "value": 39455,
      "year": 2024
    },
    "internet": {
      "value": 92.5,
      "year": 2024
    },
    "urban": {
      "value": 81.3,
      "year": 2025
    }
  },
  {
    "id": "048",
    "iso2": "BH",
    "name": "Bahrain",
    "region": "Western Asia",
    "capital": [
      50.5354,
      26.1921
    ],
    "life": {
      "value": 81.4,
      "year": 2024
    },
    "income": {
      "value": 30597,
      "year": 2025
    },
    "internet": {
      "value": 100,
      "year": 2024
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "050",
    "iso2": "BD",
    "name": "Bangladesh",
    "region": "Southern Asia",
    "capital": [
      90.4113,
      23.7055
    ],
    "life": {
      "value": 74.9,
      "year": 2024
    },
    "income": {
      "value": 2597,
      "year": 2025
    },
    "internet": {
      "value": 53.4,
      "year": 2024
    },
    "urban": {
      "value": 33.2,
      "year": 2025
    }
  },
  {
    "id": "052",
    "iso2": "BB",
    "name": "Barbados",
    "region": "Latin America and the Caribbean",
    "capital": [
      -59.6105,
      13.0935
    ],
    "life": {
      "value": 76.3,
      "year": 2024
    },
    "income": {
      "value": 28365,
      "year": 2025
    },
    "internet": {
      "value": 70.4,
      "year": 2024
    },
    "urban": {
      "value": 59.7,
      "year": 2025
    }
  },
  {
    "id": "112",
    "iso2": "BY",
    "name": "Belarus",
    "region": "Eastern Europe",
    "capital": [
      27.5766,
      53.9678
    ],
    "life": {
      "value": 74.4,
      "year": 2024
    },
    "income": {
      "value": 10279,
      "year": 2025
    },
    "internet": {
      "value": 94.3,
      "year": 2024
    },
    "urban": {
      "value": 79.5,
      "year": 2025
    }
  },
  {
    "id": "056",
    "iso2": "BE",
    "name": "Belgium",
    "region": "Western Europe",
    "capital": [
      4.36761,
      50.8371
    ],
    "life": {
      "value": 82.3,
      "year": 2024
    },
    "income": {
      "value": 60750,
      "year": 2025
    },
    "internet": {
      "value": 95.8,
      "year": 2024
    },
    "urban": {
      "value": 87.7,
      "year": 2025
    }
  },
  {
    "id": "084",
    "iso2": "BZ",
    "name": "Belize",
    "region": "Latin America and the Caribbean",
    "capital": [
      -88.7713,
      17.2534
    ],
    "life": {
      "value": 73.7,
      "year": 2024
    },
    "income": {
      "value": 7865,
      "year": 2025
    },
    "internet": {
      "value": 80,
      "year": 2024
    },
    "urban": {
      "value": 41.6,
      "year": 2025
    }
  },
  {
    "id": "204",
    "iso2": "BJ",
    "name": "Benin",
    "region": "Sub-Saharan Africa",
    "capital": [
      2.6323,
      6.4779
    ],
    "life": {
      "value": 61,
      "year": 2024
    },
    "income": {
      "value": 1658,
      "year": 2025
    },
    "internet": {
      "value": 34,
      "year": 2024
    },
    "urban": {
      "value": 53.4,
      "year": 2025
    }
  },
  {
    "id": "060",
    "iso2": "BM",
    "name": "Bermuda",
    "region": "Northern America",
    "capital": [
      -64.706,
      32.3293
    ],
    "life": {
      "value": 82.5,
      "year": 2024
    },
    "income": {
      "value": 142250,
      "year": 2024
    },
    "internet": {
      "value": 98.4,
      "year": 2017
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "064",
    "iso2": "BT",
    "name": "Bhutan",
    "region": "Southern Asia",
    "capital": [
      89.6177,
      27.5768
    ],
    "life": {
      "value": 73.3,
      "year": 2024
    },
    "income": {
      "value": 4493,
      "year": 2025
    },
    "internet": {
      "value": 91.3,
      "year": 2024
    },
    "urban": {
      "value": 43.4,
      "year": 2025
    }
  },
  {
    "id": "068",
    "iso2": "BO",
    "name": "Bolivia",
    "region": "Latin America and the Caribbean",
    "capital": [
      -66.1936,
      -13.9908
    ],
    "life": {
      "value": 68.7,
      "year": 2024
    },
    "income": {
      "value": 5148,
      "year": 2025
    },
    "internet": {
      "value": 79.7,
      "year": 2024
    },
    "urban": {
      "value": 71.6,
      "year": 2025
    }
  },
  {
    "id": "070",
    "iso2": "BA",
    "name": "Bosnia and Herzegovina",
    "region": "Southern Europe",
    "capital": [
      18.4214,
      43.8607
    ],
    "life": {
      "value": 78,
      "year": 2024
    },
    "income": {
      "value": 10382,
      "year": 2025
    },
    "internet": {
      "value": 86.1,
      "year": 2024
    },
    "urban": {
      "value": 52.7,
      "year": 2025
    }
  },
  {
    "id": "072",
    "iso2": "BW",
    "name": "Botswana",
    "region": "Sub-Saharan Africa",
    "capital": [
      25.9201,
      -24.6544
    ],
    "life": {
      "value": 69.3,
      "year": 2024
    },
    "income": {
      "value": 7778,
      "year": 2025
    },
    "internet": {
      "value": 57.5,
      "year": 2024
    },
    "urban": {
      "value": 68,
      "year": 2025
    }
  },
  {
    "id": "076",
    "iso2": "BR",
    "name": "Brazil",
    "region": "Latin America and the Caribbean",
    "capital": [
      -47.9292,
      -15.7801
    ],
    "life": {
      "value": 76,
      "year": 2024
    },
    "income": {
      "value": 10713,
      "year": 2025
    },
    "internet": {
      "value": 84.5,
      "year": 2024
    },
    "urban": {
      "value": 88.2,
      "year": 2025
    }
  },
  {
    "id": "086",
    "iso2": "IO",
    "name": "British Indian Ocean Territory",
    "region": "Sub-Saharan Africa",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "092",
    "iso2": "VG",
    "name": "British Virgin Islands",
    "region": "Latin America and the Caribbean",
    "capital": [
      -64.623056,
      18.431389
    ],
    "life": {
      "value": 77.4,
      "year": 2024
    },
    "income": null,
    "internet": {
      "value": 77.7,
      "year": 2017
    },
    "urban": {
      "value": 57.4,
      "year": 2025
    }
  },
  {
    "id": "096",
    "iso2": "BN",
    "name": "Brunei",
    "region": "South-eastern Asia",
    "capital": [
      114.946,
      4.94199
    ],
    "life": {
      "value": 75.5,
      "year": 2024
    },
    "income": {
      "value": 32235,
      "year": 2025
    },
    "internet": {
      "value": 96.3,
      "year": 2024
    },
    "urban": {
      "value": 75,
      "year": 2025
    }
  },
  {
    "id": "100",
    "iso2": "BG",
    "name": "Bulgaria",
    "region": "Eastern Europe",
    "capital": [
      23.3238,
      42.7105
    ],
    "life": {
      "value": 75.8,
      "year": 2024
    },
    "income": {
      "value": 20328,
      "year": 2025
    },
    "internet": {
      "value": 82.4,
      "year": 2024
    },
    "urban": {
      "value": 74.2,
      "year": 2025
    }
  },
  {
    "id": "854",
    "iso2": "BF",
    "name": "Burkina Faso",
    "region": "Sub-Saharan Africa",
    "capital": [
      -1.53395,
      12.3605
    ],
    "life": {
      "value": 61.3,
      "year": 2024
    },
    "income": {
      "value": 1148,
      "year": 2025
    },
    "internet": {
      "value": 28.3,
      "year": 2024
    },
    "urban": {
      "value": 28.9,
      "year": 2025
    }
  },
  {
    "id": "108",
    "iso2": "BI",
    "name": "Burundi",
    "region": "Sub-Saharan Africa",
    "capital": [
      29.3639,
      -3.3784
    ],
    "life": {
      "value": 63.8,
      "year": 2024
    },
    "income": {
      "value": 234,
      "year": 2025
    },
    "internet": {
      "value": 8.6,
      "year": 2024
    },
    "urban": {
      "value": 25.7,
      "year": 2025
    }
  },
  {
    "id": "132",
    "iso2": "CV",
    "name": "Cabo Verde",
    "region": "Sub-Saharan Africa",
    "capital": [
      -23.5087,
      14.9218
    ],
    "life": {
      "value": 76.2,
      "year": 2024
    },
    "income": {
      "value": 5796,
      "year": 2025
    },
    "internet": {
      "value": 74.7,
      "year": 2024
    },
    "urban": {
      "value": 77.6,
      "year": 2025
    }
  },
  {
    "id": "116",
    "iso2": "KH",
    "name": "Cambodia",
    "region": "South-eastern Asia",
    "capital": [
      104.874,
      11.5556
    ],
    "life": {
      "value": 70.8,
      "year": 2024
    },
    "income": {
      "value": 2872,
      "year": 2025
    },
    "internet": {
      "value": 68.5,
      "year": 2024
    },
    "urban": {
      "value": 41.1,
      "year": 2025
    }
  },
  {
    "id": "120",
    "iso2": "CM",
    "name": "Cameroon",
    "region": "Sub-Saharan Africa",
    "capital": [
      11.5174,
      3.8721
    ],
    "life": {
      "value": 64,
      "year": 2024
    },
    "income": {
      "value": 1972,
      "year": 2025
    },
    "internet": {
      "value": 46.3,
      "year": 2024
    },
    "urban": {
      "value": 55.7,
      "year": 2025
    }
  },
  {
    "id": "124",
    "iso2": "CA",
    "name": "Canada",
    "region": "Northern America",
    "capital": [
      -75.6919,
      45.4215
    ],
    "life": {
      "value": 82.1,
      "year": 2024
    },
    "income": {
      "value": 55698,
      "year": 2025
    },
    "internet": {
      "value": 94.4,
      "year": 2024
    },
    "urban": {
      "value": 82.9,
      "year": 2025
    }
  },
  {
    "id": "136",
    "iso2": "KY",
    "name": "Cayman Islands",
    "region": "Latin America and the Caribbean",
    "capital": [
      -81.3857,
      19.3022
    ],
    "life": {
      "value": 80.5,
      "year": 2024
    },
    "income": {
      "value": 104293,
      "year": 2024
    },
    "internet": {
      "value": 81.1,
      "year": 2017
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "140",
    "iso2": "CF",
    "name": "Central African Republic",
    "region": "Sub-Saharan Africa",
    "capital": [
      21.6407,
      5.63056
    ],
    "life": {
      "value": 57.7,
      "year": 2024
    },
    "income": {
      "value": 556,
      "year": 2025
    },
    "internet": {
      "value": 13.8,
      "year": 2024
    },
    "urban": {
      "value": 44.6,
      "year": 2025
    }
  },
  {
    "id": "148",
    "iso2": "TD",
    "name": "Chad",
    "region": "Sub-Saharan Africa",
    "capital": [
      15.0445,
      12.1048
    ],
    "life": {
      "value": 55.2,
      "year": 2024
    },
    "income": {
      "value": 1022,
      "year": 2025
    },
    "internet": {
      "value": 12.6,
      "year": 2024
    },
    "urban": {
      "value": 27.6,
      "year": 2025
    }
  },
  {
    "id": "152",
    "iso2": "CL",
    "name": "Chile",
    "region": "Latin America and the Caribbean",
    "capital": [
      -70.6475,
      -33.475
    ],
    "life": {
      "value": 81.4,
      "year": 2024
    },
    "income": {
      "value": 17995,
      "year": 2025
    },
    "internet": {
      "value": 95.6,
      "year": 2024
    },
    "urban": {
      "value": 89.2,
      "year": 2025
    }
  },
  {
    "id": "156",
    "iso2": "CN",
    "name": "China",
    "region": "Eastern Asia",
    "capital": [
      116.286,
      40.0495
    ],
    "life": {
      "value": 78,
      "year": 2024
    },
    "income": {
      "value": 13862,
      "year": 2025
    },
    "internet": {
      "value": 91.6,
      "year": 2025
    },
    "urban": {
      "value": 66.3,
      "year": 2025
    }
  },
  {
    "id": "170",
    "iso2": "CO",
    "name": "Colombia",
    "region": "Latin America and the Caribbean",
    "capital": [
      -74.082,
      4.60987
    ],
    "life": {
      "value": 77.9,
      "year": 2024
    },
    "income": {
      "value": 8562,
      "year": 2025
    },
    "internet": {
      "value": 79.3,
      "year": 2024
    },
    "urban": {
      "value": 78.8,
      "year": 2025
    }
  },
  {
    "id": "174",
    "iso2": "KM",
    "name": "Comoros",
    "region": "Sub-Saharan Africa",
    "capital": [
      43.2418,
      -11.6986
    ],
    "life": {
      "value": 67,
      "year": 2024
    },
    "income": {
      "value": 2056,
      "year": 2025
    },
    "internet": {
      "value": 32.5,
      "year": 2024
    },
    "urban": {
      "value": 33.9,
      "year": 2025
    }
  },
  {
    "id": "178",
    "iso2": "CG",
    "name": "Congo",
    "region": "Sub-Saharan Africa",
    "capital": [
      15.2662,
      -4.2767
    ],
    "life": {
      "value": 66,
      "year": 2024
    },
    "income": {
      "value": 2515,
      "year": 2025
    },
    "internet": {
      "value": 47.3,
      "year": 2024
    },
    "urban": {
      "value": 64.1,
      "year": 2025
    }
  },
  {
    "id": "184",
    "iso2": "CK",
    "name": "Cook Islands",
    "region": "Polynesia",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "188",
    "iso2": "CR",
    "name": "Costa Rica",
    "region": "Latin America and the Caribbean",
    "capital": [
      -84.0089,
      9.63701
    ],
    "life": {
      "value": 81,
      "year": 2024
    },
    "income": {
      "value": 19970,
      "year": 2025
    },
    "internet": {
      "value": 87.2,
      "year": 2024
    },
    "urban": {
      "value": 79.7,
      "year": 2025
    }
  },
  {
    "id": "384",
    "iso2": "CI",
    "name": "Côte d'Ivoire",
    "region": "Sub-Saharan Africa",
    "capital": [
      -4.0305,
      5.332
    ],
    "life": {
      "value": 62.1,
      "year": 2024
    },
    "income": {
      "value": 3050,
      "year": 2025
    },
    "internet": {
      "value": 41.4,
      "year": 2024
    },
    "urban": {
      "value": 54.5,
      "year": 2025
    }
  },
  {
    "id": "191",
    "iso2": "HR",
    "name": "Croatia",
    "region": "Southern Europe",
    "capital": [
      15.9614,
      45.8069
    ],
    "life": {
      "value": 78.9,
      "year": 2024
    },
    "income": {
      "value": 27104,
      "year": 2025
    },
    "internet": {
      "value": 83.6,
      "year": 2024
    },
    "urban": {
      "value": 57.8,
      "year": 2025
    }
  },
  {
    "id": "192",
    "iso2": "CU",
    "name": "Cuba",
    "region": "Latin America and the Caribbean",
    "capital": [
      -82.3667,
      23.1333
    ],
    "life": {
      "value": 78.3,
      "year": 2024
    },
    "income": {
      "value": 9605,
      "year": 2020
    },
    "internet": {
      "value": 70.5,
      "year": 2024
    },
    "urban": {
      "value": 77.2,
      "year": 2025
    }
  },
  {
    "id": "531",
    "iso2": "CW",
    "name": "Curaçao",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": {
      "value": 77,
      "year": 2024
    },
    "income": {
      "value": 22833,
      "year": 2024
    },
    "internet": {
      "value": 68.1,
      "year": 2017
    },
    "urban": {
      "value": 91.5,
      "year": 2025
    }
  },
  {
    "id": "196",
    "iso2": "CY",
    "name": "Cyprus",
    "region": "Western Asia",
    "capital": [
      33.3736,
      35.1676
    ],
    "life": {
      "value": 81.8,
      "year": 2024
    },
    "income": {
      "value": 41783,
      "year": 2025
    },
    "internet": {
      "value": 89.6,
      "year": 2024
    },
    "urban": {
      "value": 66.7,
      "year": 2025
    }
  },
  {
    "id": "203",
    "iso2": "CZ",
    "name": "Czechia",
    "region": "Eastern Europe",
    "capital": [
      14.4205,
      50.0878
    ],
    "life": {
      "value": 80,
      "year": 2024
    },
    "income": {
      "value": 35917,
      "year": 2025
    },
    "internet": {
      "value": 87.7,
      "year": 2024
    },
    "urban": {
      "value": 72.9,
      "year": 2025
    }
  },
  {
    "id": "208",
    "iso2": "DK",
    "name": "Denmark",
    "region": "Northern Europe",
    "capital": [
      12.5681,
      55.6763
    ],
    "life": {
      "value": 82.3,
      "year": 2024
    },
    "income": {
      "value": 76970,
      "year": 2025
    },
    "internet": {
      "value": 99.8,
      "year": 2024
    },
    "urban": {
      "value": 88.8,
      "year": 2025
    }
  },
  {
    "id": "262",
    "iso2": "DJ",
    "name": "Djibouti",
    "region": "Sub-Saharan Africa",
    "capital": [
      43.1425,
      11.5806
    ],
    "life": {
      "value": 66.2,
      "year": 2024
    },
    "income": {
      "value": 3906,
      "year": 2025
    },
    "internet": {
      "value": 65.3,
      "year": 2024
    },
    "urban": {
      "value": 73,
      "year": 2025
    }
  },
  {
    "id": "212",
    "iso2": "DM",
    "name": "Dominica",
    "region": "Latin America and the Caribbean",
    "capital": [
      -61.39,
      15.2976
    ],
    "life": {
      "value": 71.3,
      "year": 2024
    },
    "income": {
      "value": 10989,
      "year": 2025
    },
    "internet": {
      "value": 82,
      "year": 2024
    },
    "urban": {
      "value": 74,
      "year": 2025
    }
  },
  {
    "id": "214",
    "iso2": "DO",
    "name": "Dominican Republic",
    "region": "Latin America and the Caribbean",
    "capital": [
      -69.8908,
      18.479
    ],
    "life": {
      "value": 73.9,
      "year": 2024
    },
    "income": {
      "value": 11059,
      "year": 2025
    },
    "internet": {
      "value": 91,
      "year": 2024
    },
    "urban": {
      "value": 72.5,
      "year": 2025
    }
  },
  {
    "id": "180",
    "iso2": "CD",
    "name": "DR Congo",
    "region": "Sub-Saharan Africa",
    "capital": [
      15.3222,
      -4.325
    ],
    "life": {
      "value": 62.1,
      "year": 2024
    },
    "income": {
      "value": 807,
      "year": 2025
    },
    "internet": {
      "value": 19.7,
      "year": 2024
    },
    "urban": {
      "value": 45.1,
      "year": 2025
    }
  },
  {
    "id": "218",
    "iso2": "EC",
    "name": "Ecuador",
    "region": "Latin America and the Caribbean",
    "capital": [
      -78.5243,
      -0.229498
    ],
    "life": {
      "value": 77.6,
      "year": 2024
    },
    "income": {
      "value": 7125,
      "year": 2025
    },
    "internet": {
      "value": 77.2,
      "year": 2024
    },
    "urban": {
      "value": 63.4,
      "year": 2025
    }
  },
  {
    "id": "818",
    "iso2": "EG",
    "name": "Egypt",
    "region": "Northern Africa",
    "capital": [
      31.2461,
      30.0982
    ],
    "life": {
      "value": 71.8,
      "year": 2024
    },
    "income": {
      "value": 3086,
      "year": 2025
    },
    "internet": {
      "value": 74.6,
      "year": 2024
    },
    "urban": {
      "value": 42.9,
      "year": 2025
    }
  },
  {
    "id": "222",
    "iso2": "SV",
    "name": "El Salvador",
    "region": "Latin America and the Caribbean",
    "capital": [
      -89.2073,
      13.7034
    ],
    "life": {
      "value": 72.3,
      "year": 2024
    },
    "income": {
      "value": 5767,
      "year": 2025
    },
    "internet": {
      "value": 66.5,
      "year": 2024
    },
    "urban": {
      "value": 75.5,
      "year": 2025
    }
  },
  {
    "id": "226",
    "iso2": "GQ",
    "name": "Equatorial Guinea",
    "region": "Sub-Saharan Africa",
    "capital": [
      8.7741,
      3.7523
    ],
    "life": {
      "value": 63.9,
      "year": 2024
    },
    "income": {
      "value": 6615,
      "year": 2025
    },
    "internet": {
      "value": 63.3,
      "year": 2024
    },
    "urban": {
      "value": 71.6,
      "year": 2025
    }
  },
  {
    "id": "232",
    "iso2": "ER",
    "name": "Eritrea",
    "region": "Sub-Saharan Africa",
    "capital": [
      38.9183,
      15.3315
    ],
    "life": {
      "value": 68.9,
      "year": 2024
    },
    "income": null,
    "internet": {
      "value": 14.3,
      "year": 2020
    },
    "urban": {
      "value": 34.5,
      "year": 2025
    }
  },
  {
    "id": "233",
    "iso2": "EE",
    "name": "Estonia",
    "region": "Northern Europe",
    "capital": [
      24.7586,
      59.4392
    ],
    "life": {
      "value": 79.3,
      "year": 2024
    },
    "income": {
      "value": 34418,
      "year": 2025
    },
    "internet": {
      "value": 92.2,
      "year": 2024
    },
    "urban": {
      "value": 70.7,
      "year": 2025
    }
  },
  {
    "id": "748",
    "iso2": "SZ",
    "name": "Eswatini",
    "region": "Sub-Saharan Africa",
    "capital": [
      31.4659,
      -26.5225
    ],
    "life": {
      "value": 64.3,
      "year": 2024
    },
    "income": {
      "value": 4108,
      "year": 2025
    },
    "internet": {
      "value": 63.4,
      "year": 2024
    },
    "urban": {
      "value": 26.7,
      "year": 2025
    }
  },
  {
    "id": "231",
    "iso2": "ET",
    "name": "Ethiopia",
    "region": "Sub-Saharan Africa",
    "capital": [
      38.7468,
      9.02274
    ],
    "life": {
      "value": 67.6,
      "year": 2024
    },
    "income": {
      "value": 933,
      "year": 2025
    },
    "internet": {
      "value": 21.9,
      "year": 2024
    },
    "urban": {
      "value": 24.1,
      "year": 2025
    }
  },
  {
    "id": "238",
    "iso2": "FK",
    "name": "Falkland Islands",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "234",
    "iso2": "FO",
    "name": "Faroe Islands",
    "region": "Northern Europe",
    "capital": [
      -6.91181,
      61.8926
    ],
    "life": {
      "value": 83.1,
      "year": 2024
    },
    "income": {
      "value": 74175,
      "year": 2024
    },
    "internet": {
      "value": 97.6,
      "year": 2017
    },
    "urban": {
      "value": 39.6,
      "year": 2025
    }
  },
  {
    "id": "242",
    "iso2": "FJ",
    "name": "Fiji",
    "region": "Melanesia",
    "capital": [
      178.399,
      -18.1149
    ],
    "life": {
      "value": 67.5,
      "year": 2024
    },
    "income": {
      "value": 6642,
      "year": 2025
    },
    "internet": {
      "value": 74.7,
      "year": 2024
    },
    "urban": {
      "value": 59.5,
      "year": 2025
    }
  },
  {
    "id": "246",
    "iso2": "FI",
    "name": "Finland",
    "region": "Northern Europe",
    "capital": [
      24.9525,
      60.1608
    ],
    "life": {
      "value": 82.3,
      "year": 2024
    },
    "income": {
      "value": 56149,
      "year": 2025
    },
    "internet": {
      "value": 93.7,
      "year": 2024
    },
    "urban": {
      "value": 74.5,
      "year": 2025
    }
  },
  {
    "id": "250",
    "iso2": "FR",
    "name": "France",
    "region": "Western Europe",
    "capital": [
      2.35097,
      48.8566
    ],
    "life": {
      "value": 83,
      "year": 2024
    },
    "income": {
      "value": 48986,
      "year": 2025
    },
    "internet": {
      "value": 88.7,
      "year": 2024
    },
    "urban": {
      "value": 78.8,
      "year": 2025
    }
  },
  {
    "id": "258",
    "iso2": "PF",
    "name": "French Polynesia",
    "region": "Polynesia",
    "capital": [
      -149.57,
      -17.535
    ],
    "life": {
      "value": 84.2,
      "year": 2024
    },
    "income": {
      "value": 22440,
      "year": 2024
    },
    "internet": {
      "value": 72.7,
      "year": 2017
    },
    "urban": {
      "value": 61.8,
      "year": 2025
    }
  },
  {
    "id": "260",
    "iso2": "TF",
    "name": "French Southern Territories",
    "region": "Sub-Saharan Africa",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "266",
    "iso2": "GA",
    "name": "Gabon",
    "region": "Sub-Saharan Africa",
    "capital": [
      9.45162,
      0.38832
    ],
    "life": {
      "value": 68.5,
      "year": 2024
    },
    "income": {
      "value": 8263,
      "year": 2025
    },
    "internet": {
      "value": 68.7,
      "year": 2024
    },
    "urban": {
      "value": 92.1,
      "year": 2025
    }
  },
  {
    "id": "270",
    "iso2": "GM",
    "name": "Gambia",
    "region": "Sub-Saharan Africa",
    "capital": [
      -16.5885,
      13.4495
    ],
    "life": {
      "value": 66.1,
      "year": 2024
    },
    "income": {
      "value": 919,
      "year": 2025
    },
    "internet": {
      "value": 49.5,
      "year": 2024
    },
    "urban": {
      "value": 65,
      "year": 2025
    }
  },
  {
    "id": "268",
    "iso2": "GE",
    "name": "Georgia",
    "region": "Western Asia",
    "capital": [
      44.793,
      41.71
    ],
    "life": {
      "value": 74.7,
      "year": 2024
    },
    "income": {
      "value": 9692,
      "year": 2025
    },
    "internet": {
      "value": 83.8,
      "year": 2024
    },
    "urban": {
      "value": 61.2,
      "year": 2025
    }
  },
  {
    "id": "276",
    "iso2": "DE",
    "name": "Germany",
    "region": "Western Europe",
    "capital": [
      13.4115,
      52.5235
    ],
    "life": {
      "value": 80.8,
      "year": 2024
    },
    "income": {
      "value": 60496,
      "year": 2025
    },
    "internet": {
      "value": 93.5,
      "year": 2024
    },
    "urban": {
      "value": 82.1,
      "year": 2025
    }
  },
  {
    "id": "288",
    "iso2": "GH",
    "name": "Ghana",
    "region": "Sub-Saharan Africa",
    "capital": [
      -0.20795,
      5.57045
    ],
    "life": {
      "value": 65.7,
      "year": 2024
    },
    "income": {
      "value": 3257,
      "year": 2025
    },
    "internet": {
      "value": 72.2,
      "year": 2024
    },
    "urban": {
      "value": 58.9,
      "year": 2025
    }
  },
  {
    "id": "300",
    "iso2": "GR",
    "name": "Greece",
    "region": "Southern Europe",
    "capital": [
      23.7166,
      37.9792
    ],
    "life": {
      "value": 81.8,
      "year": 2024
    },
    "income": {
      "value": 26948,
      "year": 2025
    },
    "internet": {
      "value": 86.3,
      "year": 2024
    },
    "urban": {
      "value": 79.2,
      "year": 2025
    }
  },
  {
    "id": "304",
    "iso2": "GL",
    "name": "Greenland",
    "region": "Northern America",
    "capital": [
      -51.7214,
      64.1836
    ],
    "life": {
      "value": 70.3,
      "year": 2024
    },
    "income": {
      "value": 58499,
      "year": 2023
    },
    "internet": {
      "value": 69.5,
      "year": 2017
    },
    "urban": {
      "value": 88.6,
      "year": 2025
    }
  },
  {
    "id": "308",
    "iso2": "GD",
    "name": "Grenada",
    "region": "Latin America and the Caribbean",
    "capital": [
      -61.7449,
      12.0653
    ],
    "life": {
      "value": 75.4,
      "year": 2024
    },
    "income": {
      "value": 12107,
      "year": 2025
    },
    "internet": {
      "value": 70.2,
      "year": 2024
    },
    "urban": {
      "value": 36.7,
      "year": 2025
    }
  },
  {
    "id": "316",
    "iso2": "GU",
    "name": "Guam",
    "region": "Micronesia",
    "capital": [
      144.794,
      13.4443
    ],
    "life": {
      "value": 77.4,
      "year": 2024
    },
    "income": {
      "value": 41833,
      "year": 2022
    },
    "internet": {
      "value": 80.5,
      "year": 2017
    },
    "urban": {
      "value": 94.2,
      "year": 2025
    }
  },
  {
    "id": "320",
    "iso2": "GT",
    "name": "Guatemala",
    "region": "Latin America and the Caribbean",
    "capital": [
      -90.5328,
      14.6248
    ],
    "life": {
      "value": 72.7,
      "year": 2024
    },
    "income": {
      "value": 6598,
      "year": 2025
    },
    "internet": {
      "value": 60.2,
      "year": 2024
    },
    "urban": {
      "value": 56.3,
      "year": 2025
    }
  },
  {
    "id": "831",
    "iso2": "GG",
    "name": "Guernsey",
    "region": "Northern Europe",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "324",
    "iso2": "GN",
    "name": "Guinea",
    "region": "Sub-Saharan Africa",
    "capital": [
      -13.7,
      9.51667
    ],
    "life": {
      "value": 60.9,
      "year": 2024
    },
    "income": {
      "value": 1877,
      "year": 2025
    },
    "internet": {
      "value": 33.3,
      "year": 2024
    },
    "urban": {
      "value": 38.5,
      "year": 2025
    }
  },
  {
    "id": "624",
    "iso2": "GW",
    "name": "Guinea-Bissau",
    "region": "Sub-Saharan Africa",
    "capital": [
      -15.1804,
      11.8037
    ],
    "life": {
      "value": 64.3,
      "year": 2024
    },
    "income": {
      "value": 1124,
      "year": 2025
    },
    "internet": {
      "value": 29.8,
      "year": 2024
    },
    "urban": {
      "value": 46.7,
      "year": 2025
    }
  },
  {
    "id": "328",
    "iso2": "GY",
    "name": "Guyana",
    "region": "Latin America and the Caribbean",
    "capital": [
      -58.1548,
      6.80461
    ],
    "life": {
      "value": 70.3,
      "year": 2024
    },
    "income": {
      "value": 32414,
      "year": 2025
    },
    "internet": {
      "value": 83,
      "year": 2024
    },
    "urban": {
      "value": 26.5,
      "year": 2025
    }
  },
  {
    "id": "332",
    "iso2": "HT",
    "name": "Haiti",
    "region": "Latin America and the Caribbean",
    "capital": [
      -72.3288,
      18.5392
    ],
    "life": {
      "value": 65.1,
      "year": 2024
    },
    "income": {
      "value": 2694,
      "year": 2025
    },
    "internet": {
      "value": 47.9,
      "year": 2024
    },
    "urban": {
      "value": 55.6,
      "year": 2025
    }
  },
  {
    "id": "334",
    "iso2": "HM",
    "name": "Heard Island and McDonald Islands",
    "region": "Australia and New Zealand",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "340",
    "iso2": "HN",
    "name": "Honduras",
    "region": "Latin America and the Caribbean",
    "capital": [
      -87.4667,
      15.1333
    ],
    "life": {
      "value": 73,
      "year": 2024
    },
    "income": {
      "value": 3598,
      "year": 2025
    },
    "internet": {
      "value": 58.6,
      "year": 2024
    },
    "urban": {
      "value": 59.3,
      "year": 2025
    }
  },
  {
    "id": "344",
    "iso2": "HK",
    "name": "Hong Kong",
    "region": "Eastern Asia",
    "capital": [
      114.109,
      22.3964
    ],
    "life": {
      "value": 85.4,
      "year": 2024
    },
    "income": {
      "value": 56983,
      "year": 2025
    },
    "internet": {
      "value": 95.8,
      "year": 2024
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "348",
    "iso2": "HU",
    "name": "Hungary",
    "region": "Eastern Europe",
    "capital": [
      19.0408,
      47.4984
    ],
    "life": {
      "value": 76.7,
      "year": 2024
    },
    "income": {
      "value": 25907,
      "year": 2025
    },
    "internet": {
      "value": 93.8,
      "year": 2024
    },
    "urban": {
      "value": 70.7,
      "year": 2025
    }
  },
  {
    "id": "352",
    "iso2": "IS",
    "name": "Iceland",
    "region": "Northern Europe",
    "capital": [
      -21.8952,
      64.1353
    ],
    "life": {
      "value": 82.8,
      "year": 2024
    },
    "income": {
      "value": 98323,
      "year": 2025
    },
    "internet": {
      "value": 98.2,
      "year": 2024
    },
    "urban": {
      "value": 94.2,
      "year": 2025
    }
  },
  {
    "id": "356",
    "iso2": "IN",
    "name": "India",
    "region": "Southern Asia",
    "capital": [
      77.225,
      28.6353
    ],
    "life": {
      "value": 72.2,
      "year": 2024
    },
    "income": {
      "value": 2702,
      "year": 2025
    },
    "internet": {
      "value": 70,
      "year": 2025
    },
    "urban": {
      "value": 35.7,
      "year": 2025
    }
  },
  {
    "id": "360",
    "iso2": "ID",
    "name": "Indonesia",
    "region": "South-eastern Asia",
    "capital": [
      106.83,
      -6.19752
    ],
    "life": {
      "value": 71.3,
      "year": 2024
    },
    "income": {
      "value": 5060,
      "year": 2025
    },
    "internet": {
      "value": 72.8,
      "year": 2024
    },
    "urban": {
      "value": 59.4,
      "year": 2025
    }
  },
  {
    "id": "364",
    "iso2": "IR",
    "name": "Iran",
    "region": "Southern Asia",
    "capital": [
      51.4447,
      35.6878
    ],
    "life": {
      "value": 77.9,
      "year": 2024
    },
    "income": {
      "value": 3924,
      "year": 2025
    },
    "internet": {
      "value": 85.3,
      "year": 2024
    },
    "urban": {
      "value": 77.4,
      "year": 2025
    }
  },
  {
    "id": "368",
    "iso2": "IQ",
    "name": "Iraq",
    "region": "Western Asia",
    "capital": [
      44.394,
      33.3302
    ],
    "life": {
      "value": 72.4,
      "year": 2024
    },
    "income": {
      "value": 5410,
      "year": 2025
    },
    "internet": {
      "value": 81.5,
      "year": 2024
    },
    "urban": {
      "value": 69.9,
      "year": 2025
    }
  },
  {
    "id": "372",
    "iso2": "IE",
    "name": "Ireland",
    "region": "Northern Europe",
    "capital": [
      -6.26749,
      53.3441
    ],
    "life": {
      "value": 83,
      "year": 2024
    },
    "income": {
      "value": 131592,
      "year": 2025
    },
    "internet": {
      "value": 97.2,
      "year": 2024
    },
    "urban": {
      "value": 64.6,
      "year": 2025
    }
  },
  {
    "id": "833",
    "iso2": "IM",
    "name": "Isle of Man",
    "region": "Northern Europe",
    "capital": [
      -4.47928,
      54.1509
    ],
    "life": {
      "value": 81.1,
      "year": 2024
    },
    "income": {
      "value": 90015,
      "year": 2023
    },
    "internet": null,
    "urban": {
      "value": 52.1,
      "year": 2025
    }
  },
  {
    "id": "376",
    "iso2": "IL",
    "name": "Israel",
    "region": "Western Asia",
    "capital": [
      35.2035,
      31.7717
    ],
    "life": {
      "value": 83.2,
      "year": 2024
    },
    "income": {
      "value": 60337,
      "year": 2025
    },
    "internet": {
      "value": 88.2,
      "year": 2024
    },
    "urban": {
      "value": 91.6,
      "year": 2025
    }
  },
  {
    "id": "380",
    "iso2": "IT",
    "name": "Italy",
    "region": "Southern Europe",
    "capital": [
      12.4823,
      41.8955
    ],
    "life": {
      "value": 84,
      "year": 2024
    },
    "income": {
      "value": 43309,
      "year": 2025
    },
    "internet": {
      "value": 89.2,
      "year": 2024
    },
    "urban": {
      "value": 69.7,
      "year": 2025
    }
  },
  {
    "id": "388",
    "iso2": "JM",
    "name": "Jamaica",
    "region": "Latin America and the Caribbean",
    "capital": [
      -76.792,
      17.9927
    ],
    "life": {
      "value": 71.6,
      "year": 2024
    },
    "income": {
      "value": 8003,
      "year": 2025
    },
    "internet": {
      "value": 90.1,
      "year": 2024
    },
    "urban": {
      "value": 59.4,
      "year": 2025
    }
  },
  {
    "id": "392",
    "iso2": "JP",
    "name": "Japan",
    "region": "Eastern Asia",
    "capital": [
      139.77,
      35.67
    ],
    "life": {
      "value": 84,
      "year": 2024
    },
    "income": {
      "value": 35951,
      "year": 2025
    },
    "internet": {
      "value": 85.5,
      "year": 2024
    },
    "urban": {
      "value": 92.3,
      "year": 2025
    }
  },
  {
    "id": "832",
    "iso2": "JE",
    "name": "Jersey",
    "region": "Northern Europe",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "400",
    "iso2": "JO",
    "name": "Jordan",
    "region": "Western Asia",
    "capital": [
      35.9263,
      31.9497
    ],
    "life": {
      "value": 78,
      "year": 2024
    },
    "income": {
      "value": 5348,
      "year": 2025
    },
    "internet": {
      "value": 95.6,
      "year": 2024
    },
    "urban": {
      "value": 93.2,
      "year": 2025
    }
  },
  {
    "id": "398",
    "iso2": "KZ",
    "name": "Kazakhstan",
    "region": "Central Asia",
    "capital": [
      71.4382,
      51.1879
    ],
    "life": {
      "value": 74.5,
      "year": 2024
    },
    "income": {
      "value": 14692,
      "year": 2025
    },
    "internet": {
      "value": 93.4,
      "year": 2024
    },
    "urban": {
      "value": 62.4,
      "year": 2025
    }
  },
  {
    "id": "404",
    "iso2": "KE",
    "name": "Kenya",
    "region": "Sub-Saharan Africa",
    "capital": [
      36.8126,
      -1.27975
    ],
    "life": {
      "value": 63.8,
      "year": 2024
    },
    "income": {
      "value": 2363,
      "year": 2025
    },
    "internet": {
      "value": 35,
      "year": 2024
    },
    "urban": {
      "value": 32.2,
      "year": 2025
    }
  },
  {
    "id": "296",
    "iso2": "KI",
    "name": "Kiribati",
    "region": "Micronesia",
    "capital": [
      172.979,
      1.32905
    ],
    "life": {
      "value": 66.6,
      "year": 2024
    },
    "income": {
      "value": 2559,
      "year": 2025
    },
    "internet": {
      "value": 89.4,
      "year": 2024
    },
    "urban": {
      "value": 63.4,
      "year": 2025
    }
  },
  {
    "id": "414",
    "iso2": "KW",
    "name": "Kuwait",
    "region": "Western Asia",
    "capital": [
      47.9824,
      29.3721
    ],
    "life": {
      "value": 84.6,
      "year": 2024
    },
    "income": {
      "value": 32312,
      "year": 2025
    },
    "internet": {
      "value": 100,
      "year": 2025
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "417",
    "iso2": "KG",
    "name": "Kyrgyzstan",
    "region": "Central Asia",
    "capital": [
      74.6057,
      42.8851
    ],
    "life": {
      "value": 72.4,
      "year": 2024
    },
    "income": {
      "value": 3081,
      "year": 2025
    },
    "internet": {
      "value": 92,
      "year": 2024
    },
    "urban": {
      "value": 34.7,
      "year": 2025
    }
  },
  {
    "id": "418",
    "iso2": "LA",
    "name": "Laos",
    "region": "South-eastern Asia",
    "capital": [
      102.177,
      18.5826
    ],
    "life": {
      "value": 69.2,
      "year": 2024
    },
    "income": {
      "value": 2325,
      "year": 2025
    },
    "internet": {
      "value": 65.6,
      "year": 2024
    },
    "urban": {
      "value": 40.3,
      "year": 2025
    }
  },
  {
    "id": "428",
    "iso2": "LV",
    "name": "Latvia",
    "region": "Northern Europe",
    "capital": [
      24.1048,
      56.9465
    ],
    "life": {
      "value": 76.4,
      "year": 2024
    },
    "income": {
      "value": 26312,
      "year": 2025
    },
    "internet": {
      "value": 92.7,
      "year": 2024
    },
    "urban": {
      "value": 68.6,
      "year": 2025
    }
  },
  {
    "id": "422",
    "iso2": "LB",
    "name": "Lebanon",
    "region": "Western Asia",
    "capital": [
      35.5134,
      33.8872
    ],
    "life": {
      "value": 77.9,
      "year": 2024
    },
    "income": {
      "value": 4473,
      "year": 2024
    },
    "internet": {
      "value": 80.6,
      "year": 2024
    },
    "urban": {
      "value": 91,
      "year": 2025
    }
  },
  {
    "id": "426",
    "iso2": "LS",
    "name": "Lesotho",
    "region": "Sub-Saharan Africa",
    "capital": [
      27.7167,
      -29.5208
    ],
    "life": {
      "value": 57.8,
      "year": 2024
    },
    "income": {
      "value": 1089,
      "year": 2025
    },
    "internet": {
      "value": 51.8,
      "year": 2024
    },
    "urban": {
      "value": 44.7,
      "year": 2025
    }
  },
  {
    "id": "430",
    "iso2": "LR",
    "name": "Liberia",
    "region": "Sub-Saharan Africa",
    "capital": [
      -10.7957,
      6.30039
    ],
    "life": {
      "value": 62.3,
      "year": 2024
    },
    "income": {
      "value": 915,
      "year": 2025
    },
    "internet": {
      "value": 32.2,
      "year": 2024
    },
    "urban": {
      "value": 56.1,
      "year": 2025
    }
  },
  {
    "id": "434",
    "iso2": "LY",
    "name": "Libya",
    "region": "Northern Africa",
    "capital": [
      13.1072,
      32.8578
    ],
    "life": {
      "value": 71.1,
      "year": 2024
    },
    "income": {
      "value": 6449,
      "year": 2025
    },
    "internet": {
      "value": 82,
      "year": 2024
    },
    "urban": {
      "value": 87.9,
      "year": 2025
    }
  },
  {
    "id": "438",
    "iso2": "LI",
    "name": "Liechtenstein",
    "region": "Western Europe",
    "capital": [
      9.52148,
      47.1411
    ],
    "life": {
      "value": 84.2,
      "year": 2024
    },
    "income": {
      "value": 220167,
      "year": 2024
    },
    "internet": {
      "value": 98.3,
      "year": 2024
    },
    "urban": {
      "value": 14.6,
      "year": 2025
    }
  },
  {
    "id": "440",
    "iso2": "LT",
    "name": "Lithuania",
    "region": "Northern Europe",
    "capital": [
      25.2799,
      54.6896
    ],
    "life": {
      "value": 77.2,
      "year": 2024
    },
    "income": {
      "value": 32959,
      "year": 2025
    },
    "internet": {
      "value": 89.2,
      "year": 2024
    },
    "urban": {
      "value": 69.1,
      "year": 2025
    }
  },
  {
    "id": "442",
    "iso2": "LU",
    "name": "Luxembourg",
    "region": "Western Europe",
    "capital": [
      6.1296,
      49.61
    ],
    "life": {
      "value": 83.2,
      "year": 2024
    },
    "income": {
      "value": 147252,
      "year": 2025
    },
    "internet": {
      "value": 99.1,
      "year": 2025
    },
    "urban": {
      "value": 94.9,
      "year": 2025
    }
  },
  {
    "id": "446",
    "iso2": "MO",
    "name": "Macao",
    "region": "Eastern Asia",
    "capital": [
      113.55,
      22.1667
    ],
    "life": {
      "value": 83.3,
      "year": 2024
    },
    "income": {
      "value": 75902,
      "year": 2025
    },
    "internet": {
      "value": 89.8,
      "year": 2024
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "450",
    "iso2": "MG",
    "name": "Madagascar",
    "region": "Sub-Saharan Africa",
    "capital": [
      45.7167,
      -20.4667
    ],
    "life": {
      "value": 63.8,
      "year": 2024
    },
    "income": {
      "value": 599,
      "year": 2025
    },
    "internet": {
      "value": 18.7,
      "year": 2024
    },
    "urban": {
      "value": 32.9,
      "year": 2025
    }
  },
  {
    "id": "454",
    "iso2": "MW",
    "name": "Malawi",
    "region": "Sub-Saharan Africa",
    "capital": [
      33.7703,
      -13.9899
    ],
    "life": {
      "value": 67.6,
      "year": 2024
    },
    "income": {
      "value": 672,
      "year": 2025
    },
    "internet": {
      "value": 19,
      "year": 2024
    },
    "urban": {
      "value": 17.6,
      "year": 2025
    }
  },
  {
    "id": "458",
    "iso2": "MY",
    "name": "Malaysia",
    "region": "South-eastern Asia",
    "capital": [
      101.684,
      3.12433
    ],
    "life": {
      "value": 76.8,
      "year": 2024
    },
    "income": {
      "value": 13125,
      "year": 2025
    },
    "internet": {
      "value": 98,
      "year": 2024
    },
    "urban": {
      "value": 77.4,
      "year": 2025
    }
  },
  {
    "id": "462",
    "iso2": "MV",
    "name": "Maldives",
    "region": "Southern Asia",
    "capital": [
      73.5109,
      4.1742
    ],
    "life": {
      "value": 81.3,
      "year": 2024
    },
    "income": {
      "value": 14615,
      "year": 2025
    },
    "internet": {
      "value": 85.2,
      "year": 2024
    },
    "urban": {
      "value": 42.5,
      "year": 2025
    }
  },
  {
    "id": "466",
    "iso2": "ML",
    "name": "Mali",
    "region": "Sub-Saharan Africa",
    "capital": [
      -7.50034,
      13.5667
    ],
    "life": {
      "value": 60.7,
      "year": 2024
    },
    "income": {
      "value": 1193,
      "year": 2025
    },
    "internet": {
      "value": 36.8,
      "year": 2024
    },
    "urban": {
      "value": 32.2,
      "year": 2025
    }
  },
  {
    "id": "470",
    "iso2": "MT",
    "name": "Malta",
    "region": "Southern Europe",
    "capital": [
      14.5189,
      35.9042
    ],
    "life": {
      "value": 83,
      "year": 2024
    },
    "income": {
      "value": 47907,
      "year": 2025
    },
    "internet": {
      "value": 93.9,
      "year": 2024
    },
    "urban": {
      "value": 95.7,
      "year": 2025
    }
  },
  {
    "id": "584",
    "iso2": "MH",
    "name": "Marshall Islands",
    "region": "Micronesia",
    "capital": [
      171.135,
      7.11046
    ],
    "life": {
      "value": 67.1,
      "year": 2024
    },
    "income": {
      "value": 8489,
      "year": 2025
    },
    "internet": {
      "value": 65.9,
      "year": 2024
    },
    "urban": {
      "value": 79.1,
      "year": 2025
    }
  },
  {
    "id": "478",
    "iso2": "MR",
    "name": "Mauritania",
    "region": "Sub-Saharan Africa",
    "capital": [
      -15.9824,
      18.2367
    ],
    "life": {
      "value": 68.7,
      "year": 2024
    },
    "income": {
      "value": 2198,
      "year": 2025
    },
    "internet": {
      "value": 45.8,
      "year": 2024
    },
    "urban": {
      "value": 61.5,
      "year": 2025
    }
  },
  {
    "id": "480",
    "iso2": "MU",
    "name": "Mauritius",
    "region": "Sub-Saharan Africa",
    "capital": [
      57.4977,
      -20.1605
    ],
    "life": {
      "value": 73.8,
      "year": 2024
    },
    "income": {
      "value": 12991,
      "year": 2025
    },
    "internet": {
      "value": 73.3,
      "year": 2024
    },
    "urban": {
      "value": 39,
      "year": 2025
    }
  },
  {
    "id": "484",
    "iso2": "MX",
    "name": "Mexico",
    "region": "Latin America and the Caribbean",
    "capital": [
      -99.1276,
      19.427
    ],
    "life": {
      "value": 75.3,
      "year": 2024
    },
    "income": {
      "value": 13889,
      "year": 2025
    },
    "internet": {
      "value": 83.1,
      "year": 2024
    },
    "urban": {
      "value": 80,
      "year": 2025
    }
  },
  {
    "id": "583",
    "iso2": "FM",
    "name": "Micronesia",
    "region": "Micronesia",
    "capital": [
      158.185,
      6.91771
    ],
    "life": {
      "value": 67.4,
      "year": 2024
    },
    "income": {
      "value": 4414,
      "year": 2025
    },
    "internet": {
      "value": 39.5,
      "year": 2024
    },
    "urban": {
      "value": 22.5,
      "year": 2025
    }
  },
  {
    "id": "498",
    "iso2": "MD",
    "name": "Moldova",
    "region": "Eastern Europe",
    "capital": [
      28.8497,
      47.0167
    ],
    "life": {
      "value": 71.3,
      "year": 2024
    },
    "income": {
      "value": 8622,
      "year": 2025
    },
    "internet": {
      "value": 77.4,
      "year": 2024
    },
    "urban": {
      "value": 43.7,
      "year": 2025
    }
  },
  {
    "id": "492",
    "iso2": "MC",
    "name": "Monaco",
    "region": "Western Europe",
    "capital": [
      7.41891,
      43.7325
    ],
    "life": {
      "value": 86.5,
      "year": 2024
    },
    "income": {
      "value": 288002,
      "year": 2024
    },
    "internet": {
      "value": 99,
      "year": 2024
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "496",
    "iso2": "MN",
    "name": "Mongolia",
    "region": "Eastern Asia",
    "capital": [
      106.937,
      47.9129
    ],
    "life": {
      "value": 72.4,
      "year": 2024
    },
    "income": {
      "value": 7108,
      "year": 2025
    },
    "internet": {
      "value": 85.1,
      "year": 2024
    },
    "urban": {
      "value": 71.1,
      "year": 2025
    }
  },
  {
    "id": "499",
    "iso2": "ME",
    "name": "Montenegro",
    "region": "Southern Europe",
    "capital": [
      19.2595,
      42.4602
    ],
    "life": {
      "value": 77.9,
      "year": 2024
    },
    "income": {
      "value": 14817,
      "year": 2025
    },
    "internet": {
      "value": 88.9,
      "year": 2024
    },
    "urban": {
      "value": 65.6,
      "year": 2025
    }
  },
  {
    "id": "500",
    "iso2": "MS",
    "name": "Montserrat",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "504",
    "iso2": "MA",
    "name": "Morocco",
    "region": "Northern Africa",
    "capital": [
      -6.8704,
      33.9905
    ],
    "life": {
      "value": 75.5,
      "year": 2024
    },
    "income": {
      "value": 4672,
      "year": 2025
    },
    "internet": {
      "value": 91.2,
      "year": 2024
    },
    "urban": {
      "value": 63.1,
      "year": 2025
    }
  },
  {
    "id": "508",
    "iso2": "MZ",
    "name": "Mozambique",
    "region": "Sub-Saharan Africa",
    "capital": [
      32.5713,
      -25.9664
    ],
    "life": {
      "value": 63.8,
      "year": 2024
    },
    "income": {
      "value": 627,
      "year": 2025
    },
    "internet": {
      "value": 20.5,
      "year": 2024
    },
    "urban": {
      "value": 37.2,
      "year": 2025
    }
  },
  {
    "id": "104",
    "iso2": "MM",
    "name": "Myanmar",
    "region": "South-eastern Asia",
    "capital": [
      95.9562,
      21.914
    ],
    "life": {
      "value": 67.1,
      "year": 2024
    },
    "income": {
      "value": 1489,
      "year": 2025
    },
    "internet": {
      "value": 45.4,
      "year": 2020
    },
    "urban": {
      "value": 30.6,
      "year": 2025
    }
  },
  {
    "id": "516",
    "iso2": "NA",
    "name": "Namibia",
    "region": "Sub-Saharan Africa",
    "capital": [
      17.0931,
      -22.5648
    ],
    "life": {
      "value": 67.5,
      "year": 2024
    },
    "income": {
      "value": 4876,
      "year": 2025
    },
    "internet": {
      "value": 64.9,
      "year": 2024
    },
    "urban": {
      "value": 50.9,
      "year": 2025
    }
  },
  {
    "id": "520",
    "iso2": "NR",
    "name": "Nauru",
    "region": "Micronesia",
    "capital": [
      166.920867,
      -0.5477
    ],
    "life": {
      "value": 62.3,
      "year": 2024
    },
    "income": {
      "value": 14640,
      "year": 2025
    },
    "internet": {
      "value": 83,
      "year": 2024
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "524",
    "iso2": "NP",
    "name": "Nepal",
    "region": "Southern Asia",
    "capital": [
      85.3157,
      27.6939
    ],
    "life": {
      "value": 70.6,
      "year": 2024
    },
    "income": {
      "value": 1536,
      "year": 2025
    },
    "internet": {
      "value": 46.3,
      "year": 2024
    },
    "urban": {
      "value": 67,
      "year": 2025
    }
  },
  {
    "id": "528",
    "iso2": "NL",
    "name": "Netherlands",
    "region": "Western Europe",
    "capital": [
      4.89095,
      52.3738
    ],
    "life": {
      "value": 82,
      "year": 2024
    },
    "income": {
      "value": 73684,
      "year": 2025
    },
    "internet": {
      "value": 97,
      "year": 2024
    },
    "urban": {
      "value": 95.9,
      "year": 2025
    }
  },
  {
    "id": "540",
    "iso2": "NC",
    "name": "New Caledonia",
    "region": "Melanesia",
    "capital": [
      166.464,
      -22.2677
    ],
    "life": {
      "value": 78.9,
      "year": 2024
    },
    "income": {
      "value": 29213,
      "year": 2024
    },
    "internet": {
      "value": 82,
      "year": 2017
    },
    "urban": {
      "value": 68.2,
      "year": 2025
    }
  },
  {
    "id": "554",
    "iso2": "NZ",
    "name": "New Zealand",
    "region": "Australia and New Zealand",
    "capital": [
      174.776,
      -41.2865
    ],
    "life": {
      "value": 82,
      "year": 2024
    },
    "income": {
      "value": 49591,
      "year": 2025
    },
    "internet": {
      "value": 93.5,
      "year": 2024
    },
    "urban": {
      "value": 84,
      "year": 2025
    }
  },
  {
    "id": "558",
    "iso2": "NI",
    "name": "Nicaragua",
    "region": "Latin America and the Caribbean",
    "capital": [
      -86.2734,
      12.1475
    ],
    "life": {
      "value": 75.1,
      "year": 2024
    },
    "income": {
      "value": 3173,
      "year": 2025
    },
    "internet": {
      "value": 61.4,
      "year": 2024
    },
    "urban": {
      "value": 59.4,
      "year": 2025
    }
  },
  {
    "id": "562",
    "iso2": "NE",
    "name": "Niger",
    "region": "Sub-Saharan Africa",
    "capital": [
      2.1073,
      13.514
    ],
    "life": {
      "value": 61.4,
      "year": 2024
    },
    "income": {
      "value": 775,
      "year": 2025
    },
    "internet": {
      "value": 15.6,
      "year": 2024
    },
    "urban": {
      "value": 18.4,
      "year": 2025
    }
  },
  {
    "id": "566",
    "iso2": "NG",
    "name": "Nigeria",
    "region": "Sub-Saharan Africa",
    "capital": [
      7.48906,
      9.05804
    ],
    "life": {
      "value": 54.6,
      "year": 2024
    },
    "income": {
      "value": 1224,
      "year": 2025
    },
    "internet": {
      "value": 41.2,
      "year": 2024
    },
    "urban": {
      "value": 63.8,
      "year": 2025
    }
  },
  {
    "id": "570",
    "iso2": "NU",
    "name": "Niue",
    "region": "Polynesia",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "574",
    "iso2": "NF",
    "name": "Norfolk Island",
    "region": "Australia and New Zealand",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "408",
    "iso2": "KP",
    "name": "North Korea",
    "region": "Eastern Asia",
    "capital": [
      125.754,
      39.0319
    ],
    "life": {
      "value": 73.7,
      "year": 2024
    },
    "income": null,
    "internet": null,
    "urban": {
      "value": 64.2,
      "year": 2025
    }
  },
  {
    "id": "807",
    "iso2": "MK",
    "name": "North Macedonia",
    "region": "Southern Europe",
    "capital": [
      21.4361,
      42.0024
    ],
    "life": {
      "value": 76.6,
      "year": 2024
    },
    "income": {
      "value": 10490,
      "year": 2025
    },
    "internet": {
      "value": 93.1,
      "year": 2025
    },
    "urban": {
      "value": 62.9,
      "year": 2025
    }
  },
  {
    "id": "580",
    "iso2": "MP",
    "name": "Northern Mariana Islands",
    "region": "Micronesia",
    "capital": [
      145.765,
      15.1935
    ],
    "life": {
      "value": 78.9,
      "year": 2024
    },
    "income": {
      "value": 23786,
      "year": 2022
    },
    "internet": null,
    "urban": {
      "value": 92.2,
      "year": 2025
    }
  },
  {
    "id": "578",
    "iso2": "NO",
    "name": "Norway",
    "region": "Northern Europe",
    "capital": [
      10.7387,
      59.9138
    ],
    "life": {
      "value": 83.2,
      "year": 2024
    },
    "income": {
      "value": 94594,
      "year": 2025
    },
    "internet": {
      "value": 99,
      "year": 2024
    },
    "urban": {
      "value": 83.6,
      "year": 2025
    }
  },
  {
    "id": "512",
    "iso2": "OM",
    "name": "Oman",
    "region": "Western Asia",
    "capital": [
      58.5874,
      23.6105
    ],
    "life": {
      "value": 80.2,
      "year": 2024
    },
    "income": {
      "value": 19947,
      "year": 2025
    },
    "internet": {
      "value": 95.3,
      "year": 2024
    },
    "urban": {
      "value": 79.5,
      "year": 2025
    }
  },
  {
    "id": "586",
    "iso2": "PK",
    "name": "Pakistan",
    "region": "Southern Asia",
    "capital": [
      72.8,
      30.5167
    ],
    "life": {
      "value": 67.8,
      "year": 2024
    },
    "income": {
      "value": 1596,
      "year": 2025
    },
    "internet": {
      "value": 57.3,
      "year": 2024
    },
    "urban": {
      "value": 39.5,
      "year": 2025
    }
  },
  {
    "id": "585",
    "iso2": "PW",
    "name": "Palau",
    "region": "Micronesia",
    "capital": [
      134.479,
      7.34194
    ],
    "life": {
      "value": 69.4,
      "year": 2024
    },
    "income": {
      "value": 19532,
      "year": 2025
    },
    "internet": {
      "value": 83.9,
      "year": 2024
    },
    "urban": {
      "value": 79.3,
      "year": 2025
    }
  },
  {
    "id": "275",
    "iso2": "PS",
    "name": "Palestine",
    "region": "Western Asia",
    "capital": null,
    "life": {
      "value": 69.2,
      "year": 2024
    },
    "income": {
      "value": 3171,
      "year": 2025
    },
    "internet": {
      "value": 86.6,
      "year": 2023
    },
    "urban": {
      "value": 87.4,
      "year": 2025
    }
  },
  {
    "id": "591",
    "iso2": "PA",
    "name": "Panama",
    "region": "Latin America and the Caribbean",
    "capital": [
      -79.5188,
      8.99427
    ],
    "life": {
      "value": 79.8,
      "year": 2024
    },
    "income": {
      "value": 19790,
      "year": 2025
    },
    "internet": {
      "value": 72.8,
      "year": 2024
    },
    "urban": {
      "value": 66.2,
      "year": 2025
    }
  },
  {
    "id": "598",
    "iso2": "PG",
    "name": "Papua New Guinea",
    "region": "Melanesia",
    "capital": [
      147.194,
      -9.47357
    ],
    "life": {
      "value": 66.3,
      "year": 2024
    },
    "income": {
      "value": 3020,
      "year": 2025
    },
    "internet": {
      "value": 18.8,
      "year": 2024
    },
    "urban": {
      "value": 15.8,
      "year": 2025
    }
  },
  {
    "id": "600",
    "iso2": "PY",
    "name": "Paraguay",
    "region": "Latin America and the Caribbean",
    "capital": [
      -57.6362,
      -25.3005
    ],
    "life": {
      "value": 74,
      "year": 2024
    },
    "income": {
      "value": 7027,
      "year": 2025
    },
    "internet": {
      "value": 81.6,
      "year": 2024
    },
    "urban": {
      "value": 70.4,
      "year": 2025
    }
  },
  {
    "id": "604",
    "iso2": "PE",
    "name": "Peru",
    "region": "Latin America and the Caribbean",
    "capital": [
      -77.0465,
      -12.0931
    ],
    "life": {
      "value": 77.9,
      "year": 2024
    },
    "income": {
      "value": 9684,
      "year": 2025
    },
    "internet": {
      "value": 82,
      "year": 2024
    },
    "urban": {
      "value": 85.6,
      "year": 2025
    }
  },
  {
    "id": "608",
    "iso2": "PH",
    "name": "Philippines",
    "region": "South-eastern Asia",
    "capital": [
      121.035,
      14.5515
    ],
    "life": {
      "value": 69.9,
      "year": 2024
    },
    "income": {
      "value": 4171,
      "year": 2025
    },
    "internet": {
      "value": 67.3,
      "year": 2024
    },
    "urban": {
      "value": 55.8,
      "year": 2025
    }
  },
  {
    "id": "612",
    "iso2": "PN",
    "name": "Pitcairn",
    "region": "Polynesia",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "616",
    "iso2": "PL",
    "name": "Poland",
    "region": "Eastern Europe",
    "capital": [
      21.02,
      52.26
    ],
    "life": {
      "value": 78.4,
      "year": 2024
    },
    "income": {
      "value": 28420,
      "year": 2025
    },
    "internet": {
      "value": 88.6,
      "year": 2024
    },
    "urban": {
      "value": 60.1,
      "year": 2025
    }
  },
  {
    "id": "620",
    "iso2": "PT",
    "name": "Portugal",
    "region": "Southern Europe",
    "capital": [
      -9.13552,
      38.7072
    ],
    "life": {
      "value": 82.4,
      "year": 2024
    },
    "income": {
      "value": 32082,
      "year": 2025
    },
    "internet": {
      "value": 88.5,
      "year": 2024
    },
    "urban": {
      "value": 61.5,
      "year": 2025
    }
  },
  {
    "id": "630",
    "iso2": "PR",
    "name": "Puerto Rico",
    "region": "Latin America and the Caribbean",
    "capital": [
      -66,
      18.23
    ],
    "life": {
      "value": 81.9,
      "year": 2024
    },
    "income": {
      "value": 40620,
      "year": 2025
    },
    "internet": {
      "value": 87.3,
      "year": 2022
    },
    "urban": {
      "value": 94.3,
      "year": 2025
    }
  },
  {
    "id": "634",
    "iso2": "QA",
    "name": "Qatar",
    "region": "Western Asia",
    "capital": [
      51.5082,
      25.2948
    ],
    "life": {
      "value": 82.5,
      "year": 2024
    },
    "income": {
      "value": 72525,
      "year": 2025
    },
    "internet": {
      "value": 98.1,
      "year": 2024
    },
    "urban": {
      "value": 99.4,
      "year": 2025
    }
  },
  {
    "id": "642",
    "iso2": "RO",
    "name": "Romania",
    "region": "Eastern Europe",
    "capital": [
      26.0979,
      44.4479
    ],
    "life": {
      "value": 76.5,
      "year": 2024
    },
    "income": {
      "value": 22538,
      "year": 2025
    },
    "internet": {
      "value": 91.3,
      "year": 2024
    },
    "urban": {
      "value": 52.2,
      "year": 2025
    }
  },
  {
    "id": "643",
    "iso2": "RU",
    "name": "Russia",
    "region": "Eastern Europe",
    "capital": [
      37.6176,
      55.7558
    ],
    "life": {
      "value": 73.4,
      "year": 2024
    },
    "income": {
      "value": 17547,
      "year": 2025
    },
    "internet": {
      "value": 94.4,
      "year": 2024
    },
    "urban": {
      "value": 75.3,
      "year": 2025
    }
  },
  {
    "id": "646",
    "iso2": "RW",
    "name": "Rwanda",
    "region": "Sub-Saharan Africa",
    "capital": [
      30.0587,
      -1.95325
    ],
    "life": {
      "value": 68,
      "year": 2024
    },
    "income": {
      "value": 1124,
      "year": 2025
    },
    "internet": {
      "value": 31.7,
      "year": 2024
    },
    "urban": {
      "value": 30.9,
      "year": 2025
    }
  },
  {
    "id": "652",
    "iso2": "BL",
    "name": "Saint Barthélemy",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "654",
    "iso2": "SH",
    "name": "Saint Helena",
    "region": "Sub-Saharan Africa",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "666",
    "iso2": "PM",
    "name": "Saint Pierre and Miquelon",
    "region": "Northern America",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "882",
    "iso2": "WS",
    "name": "Samoa",
    "region": "Polynesia",
    "capital": [
      -171.752,
      -13.8314
    ],
    "life": {
      "value": 71.8,
      "year": 2024
    },
    "income": {
      "value": 5873,
      "year": 2025
    },
    "internet": null,
    "urban": {
      "value": 17.5,
      "year": 2025
    }
  },
  {
    "id": "674",
    "iso2": "SM",
    "name": "San Marino",
    "region": "Southern Europe",
    "capital": [
      12.4486,
      43.9322
    ],
    "life": {
      "value": 85.8,
      "year": 2024
    },
    "income": {
      "value": 59871,
      "year": 2023
    },
    "internet": {
      "value": 97.4,
      "year": 2024
    },
    "urban": {
      "value": 97.2,
      "year": 2025
    }
  },
  {
    "id": "678",
    "iso2": "ST",
    "name": "São Tomé and Príncipe",
    "region": "Sub-Saharan Africa",
    "capital": [
      6.6071,
      0.20618
    ],
    "life": {
      "value": 69.9,
      "year": 2024
    },
    "income": {
      "value": 4084,
      "year": 2025
    },
    "internet": {
      "value": 59.1,
      "year": 2024
    },
    "urban": {
      "value": 69.2,
      "year": 2025
    }
  },
  {
    "id": "682",
    "iso2": "SA",
    "name": "Saudi Arabia",
    "region": "Western Asia",
    "capital": [
      46.6977,
      24.6748
    ],
    "life": {
      "value": 79,
      "year": 2024
    },
    "income": {
      "value": 34537,
      "year": 2025
    },
    "internet": {
      "value": 100,
      "year": 2024
    },
    "urban": {
      "value": 84.6,
      "year": 2025
    }
  },
  {
    "id": "686",
    "iso2": "SN",
    "name": "Senegal",
    "region": "Sub-Saharan Africa",
    "capital": [
      -17.4734,
      14.7247
    ],
    "life": {
      "value": 68.9,
      "year": 2024
    },
    "income": {
      "value": 1955,
      "year": 2025
    },
    "internet": {
      "value": 60.1,
      "year": 2024
    },
    "urban": {
      "value": 55.8,
      "year": 2025
    }
  },
  {
    "id": "688",
    "iso2": "RS",
    "name": "Serbia",
    "region": "Southern Europe",
    "capital": [
      20.4656,
      44.8024
    ],
    "life": {
      "value": 76,
      "year": 2024
    },
    "income": {
      "value": 15262,
      "year": 2025
    },
    "internet": {
      "value": 87.7,
      "year": 2024
    },
    "urban": {
      "value": 62.6,
      "year": 2025
    }
  },
  {
    "id": "690",
    "iso2": "SC",
    "name": "Seychelles",
    "region": "Sub-Saharan Africa",
    "capital": [
      55.4466,
      -4.6309
    ],
    "life": {
      "value": 76.3,
      "year": 2024
    },
    "income": {
      "value": 19449,
      "year": 2025
    },
    "internet": {
      "value": 87.8,
      "year": 2024
    },
    "urban": {
      "value": 45.5,
      "year": 2025
    }
  },
  {
    "id": "694",
    "iso2": "SL",
    "name": "Sierra Leone",
    "region": "Sub-Saharan Africa",
    "capital": [
      -13.2134,
      8.4821
    ],
    "life": {
      "value": 62,
      "year": 2024
    },
    "income": {
      "value": 846,
      "year": 2025
    },
    "internet": {
      "value": 25.1,
      "year": 2024
    },
    "urban": {
      "value": 45.9,
      "year": 2025
    }
  },
  {
    "id": "702",
    "iso2": "SG",
    "name": "Singapore",
    "region": "South-eastern Asia",
    "capital": [
      103.85,
      1.28941
    ],
    "life": {
      "value": 83.3,
      "year": 2024
    },
    "income": {
      "value": 98814,
      "year": 2025
    },
    "internet": {
      "value": 94.4,
      "year": 2024
    },
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "534",
    "iso2": "SX",
    "name": "Sint Maarten",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": {
      "value": 76.5,
      "year": 2024
    },
    "income": {
      "value": 42978,
      "year": 2025
    },
    "internet": null,
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "703",
    "iso2": "SK",
    "name": "Slovakia",
    "region": "Eastern Europe",
    "capital": [
      17.1073,
      48.1484
    ],
    "life": {
      "value": 78.4,
      "year": 2024
    },
    "income": {
      "value": 28544,
      "year": 2025
    },
    "internet": {
      "value": 89.8,
      "year": 2024
    },
    "urban": {
      "value": 53.2,
      "year": 2025
    }
  },
  {
    "id": "705",
    "iso2": "SI",
    "name": "Slovenia",
    "region": "Southern Europe",
    "capital": [
      14.5044,
      46.0546
    ],
    "life": {
      "value": 82.3,
      "year": 2024
    },
    "income": {
      "value": 37376,
      "year": 2025
    },
    "internet": {
      "value": 90.8,
      "year": 2024
    },
    "urban": {
      "value": 56,
      "year": 2025
    }
  },
  {
    "id": "090",
    "iso2": "SB",
    "name": "Solomon Islands",
    "region": "Melanesia",
    "capital": [
      159.949,
      -9.42676
    ],
    "life": {
      "value": 70.7,
      "year": 2024
    },
    "income": {
      "value": 2086,
      "year": 2025
    },
    "internet": {
      "value": 29,
      "year": 2024
    },
    "urban": {
      "value": 31.3,
      "year": 2025
    }
  },
  {
    "id": "706",
    "iso2": "SO",
    "name": "Somalia",
    "region": "Sub-Saharan Africa",
    "capital": [
      45.3254,
      2.07515
    ],
    "life": {
      "value": 59,
      "year": 2024
    },
    "income": {
      "value": 661,
      "year": 2025
    },
    "internet": {
      "value": 27.9,
      "year": 2024
    },
    "urban": {
      "value": 55.1,
      "year": 2025
    }
  },
  {
    "id": "710",
    "iso2": "ZA",
    "name": "South Africa",
    "region": "Sub-Saharan Africa",
    "capital": [
      28.1871,
      -25.746
    ],
    "life": {
      "value": 66.3,
      "year": 2024
    },
    "income": {
      "value": 6598,
      "year": 2025
    },
    "internet": {
      "value": 78.4,
      "year": 2024
    },
    "urban": {
      "value": 63.8,
      "year": 2025
    }
  },
  {
    "id": "239",
    "iso2": "GS",
    "name": "South Georgia",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "410",
    "iso2": "KR",
    "name": "South Korea",
    "region": "Eastern Asia",
    "capital": [
      126.957,
      37.5323
    ],
    "life": {
      "value": 83.6,
      "year": 2024
    },
    "income": {
      "value": 36227,
      "year": 2025
    },
    "internet": {
      "value": 97.9,
      "year": 2024
    },
    "urban": {
      "value": 81.2,
      "year": 2025
    }
  },
  {
    "id": "728",
    "iso2": "SS",
    "name": "South Sudan",
    "region": "Sub-Saharan Africa",
    "capital": [
      31.6,
      4.85
    ],
    "life": {
      "value": 57.7,
      "year": 2024
    },
    "income": {
      "value": 1080,
      "year": 2015
    },
    "internet": {
      "value": 6.7,
      "year": 2019
    },
    "urban": {
      "value": 21.7,
      "year": 2025
    }
  },
  {
    "id": "724",
    "iso2": "ES",
    "name": "Spain",
    "region": "Southern Europe",
    "capital": [
      -3.70327,
      40.4167
    ],
    "life": {
      "value": 83.9,
      "year": 2024
    },
    "income": {
      "value": 38627,
      "year": 2025
    },
    "internet": {
      "value": 95.8,
      "year": 2024
    },
    "urban": {
      "value": 80.5,
      "year": 2025
    }
  },
  {
    "id": "144",
    "iso2": "LK",
    "name": "Sri Lanka",
    "region": "Southern Asia",
    "capital": [
      79.8528,
      6.92148
    ],
    "life": {
      "value": 77.7,
      "year": 2024
    },
    "income": {
      "value": 5002,
      "year": 2025
    },
    "internet": {
      "value": 54.6,
      "year": 2024
    },
    "urban": {
      "value": 20.5,
      "year": 2025
    }
  },
  {
    "id": "659",
    "iso2": "KN",
    "name": "St. Kitts and Nevis",
    "region": "Latin America and the Caribbean",
    "capital": [
      -62.7309,
      17.3
    ],
    "life": {
      "value": 72.3,
      "year": 2024
    },
    "income": {
      "value": 25223,
      "year": 2025
    },
    "internet": {
      "value": 76.9,
      "year": 2024
    },
    "urban": {
      "value": 31.9,
      "year": 2025
    }
  },
  {
    "id": "662",
    "iso2": "LC",
    "name": "St. Lucia",
    "region": "Latin America and the Caribbean",
    "capital": [
      -60.9832,
      14
    ],
    "life": {
      "value": 72.8,
      "year": 2024
    },
    "income": {
      "value": 14746,
      "year": 2025
    },
    "internet": {
      "value": 68.2,
      "year": 2024
    },
    "urban": {
      "value": 29.1,
      "year": 2025
    }
  },
  {
    "id": "663",
    "iso2": "MF",
    "name": "St. Martin",
    "region": "Latin America and the Caribbean",
    "capital": null,
    "life": {
      "value": 80.4,
      "year": 2024
    },
    "income": {
      "value": 21668,
      "year": 2021
    },
    "internet": null,
    "urban": {
      "value": 100,
      "year": 2025
    }
  },
  {
    "id": "670",
    "iso2": "VC",
    "name": "St. Vincent and the Grenadines",
    "region": "Latin America and the Caribbean",
    "capital": [
      -61.2653,
      13.2035
    ],
    "life": {
      "value": 71.4,
      "year": 2024
    },
    "income": {
      "value": 12562,
      "year": 2025
    },
    "internet": {
      "value": 76.2,
      "year": 2024
    },
    "urban": {
      "value": 48,
      "year": 2025
    }
  },
  {
    "id": "729",
    "iso2": "SD",
    "name": "Sudan",
    "region": "Northern Africa",
    "capital": [
      32.5363,
      15.5932
    ],
    "life": {
      "value": 66.5,
      "year": 2024
    },
    "income": {
      "value": 1165,
      "year": 2025
    },
    "internet": {
      "value": 18.6,
      "year": 2017
    },
    "urban": {
      "value": 34.9,
      "year": 2025
    }
  },
  {
    "id": "740",
    "iso2": "SR",
    "name": "Suriname",
    "region": "Latin America and the Caribbean",
    "capital": [
      -55.1679,
      5.8232
    ],
    "life": {
      "value": 73.8,
      "year": 2024
    },
    "income": {
      "value": 7070,
      "year": 2025
    },
    "internet": {
      "value": 87.4,
      "year": 2023
    },
    "urban": {
      "value": 65.8,
      "year": 2025
    }
  },
  {
    "id": "752",
    "iso2": "SE",
    "name": "Sweden",
    "region": "Northern Europe",
    "capital": [
      18.0645,
      59.3327
    ],
    "life": {
      "value": 84.1,
      "year": 2024
    },
    "income": {
      "value": 63133,
      "year": 2025
    },
    "internet": {
      "value": 95.8,
      "year": 2025
    },
    "urban": {
      "value": 89.1,
      "year": 2025
    }
  },
  {
    "id": "756",
    "iso2": "CH",
    "name": "Switzerland",
    "region": "Western Europe",
    "capital": [
      7.44821,
      46.948
    ],
    "life": {
      "value": 84.4,
      "year": 2024
    },
    "income": {
      "value": 114769,
      "year": 2025
    },
    "internet": {
      "value": 97.3,
      "year": 2025
    },
    "urban": {
      "value": 85.7,
      "year": 2025
    }
  },
  {
    "id": "760",
    "iso2": "SY",
    "name": "Syria",
    "region": "Western Asia",
    "capital": [
      36.3119,
      33.5146
    ],
    "life": {
      "value": 72.6,
      "year": 2024
    },
    "income": {
      "value": 1057,
      "year": 2022
    },
    "internet": {
      "value": 33.8,
      "year": 2018
    },
    "urban": {
      "value": 72.1,
      "year": 2025
    }
  },
  {
    "id": "158",
    "iso2": "TW",
    "name": "Taiwan",
    "region": "",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "762",
    "iso2": "TJ",
    "name": "Tajikistan",
    "region": "Central Asia",
    "capital": [
      68.7864,
      38.5878
    ],
    "life": {
      "value": 71.9,
      "year": 2024
    },
    "income": {
      "value": 1637,
      "year": 2025
    },
    "internet": {
      "value": 55.8,
      "year": 2024
    },
    "urban": {
      "value": 26.2,
      "year": 2025
    }
  },
  {
    "id": "834",
    "iso2": "TZ",
    "name": "Tanzania",
    "region": "Sub-Saharan Africa",
    "capital": [
      35.7382,
      -6.17486
    ],
    "life": {
      "value": 67.2,
      "year": 2024
    },
    "income": {
      "value": 1319,
      "year": 2025
    },
    "internet": {
      "value": 31.2,
      "year": 2024
    },
    "urban": {
      "value": 36.9,
      "year": 2025
    }
  },
  {
    "id": "764",
    "iso2": "TH",
    "name": "Thailand",
    "region": "South-eastern Asia",
    "capital": [
      100.521,
      13.7308
    ],
    "life": {
      "value": 76.6,
      "year": 2024
    },
    "income": {
      "value": 8057,
      "year": 2025
    },
    "internet": {
      "value": 90.9,
      "year": 2024
    },
    "urban": {
      "value": 62.8,
      "year": 2025
    }
  },
  {
    "id": "626",
    "iso2": "TL",
    "name": "Timor-Leste",
    "region": "South-eastern Asia",
    "capital": [
      125.567,
      -8.56667
    ],
    "life": {
      "value": 67.9,
      "year": 2024
    },
    "income": {
      "value": 1341,
      "year": 2025
    },
    "internet": {
      "value": 35,
      "year": 2021
    },
    "urban": {
      "value": 28.8,
      "year": 2025
    }
  },
  {
    "id": "768",
    "iso2": "TG",
    "name": "Togo",
    "region": "Sub-Saharan Africa",
    "capital": [
      1.2255,
      6.1228
    ],
    "life": {
      "value": 62.9,
      "year": 2024
    },
    "income": {
      "value": 1384,
      "year": 2025
    },
    "internet": {
      "value": 39.5,
      "year": 2024
    },
    "urban": {
      "value": 44.4,
      "year": 2025
    }
  },
  {
    "id": "776",
    "iso2": "TO",
    "name": "Tonga",
    "region": "Polynesia",
    "capital": [
      -175.216,
      -21.136
    ],
    "life": {
      "value": 73.1,
      "year": 2024
    },
    "income": {
      "value": 6547,
      "year": 2025
    },
    "internet": {
      "value": 67.4,
      "year": 2024
    },
    "urban": {
      "value": 21.2,
      "year": 2025
    }
  },
  {
    "id": "780",
    "iso2": "TT",
    "name": "Trinidad and Tobago",
    "region": "Latin America and the Caribbean",
    "capital": [
      -61.4789,
      10.6596
    ],
    "life": {
      "value": 73.6,
      "year": 2024
    },
    "income": {
      "value": 18967,
      "year": 2025
    },
    "internet": {
      "value": 82.2,
      "year": 2024
    },
    "urban": {
      "value": 54,
      "year": 2025
    }
  },
  {
    "id": "788",
    "iso2": "TN",
    "name": "Tunisia",
    "region": "Northern Africa",
    "capital": [
      10.21,
      36.7899
    ],
    "life": {
      "value": 76.7,
      "year": 2024
    },
    "income": {
      "value": 4657,
      "year": 2025
    },
    "internet": {
      "value": 76.5,
      "year": 2024
    },
    "urban": {
      "value": 70.7,
      "year": 2025
    }
  },
  {
    "id": "792",
    "iso2": "TR",
    "name": "Türkiye",
    "region": "Western Asia",
    "capital": [
      32.3606,
      39.7153
    ],
    "life": {
      "value": 77.4,
      "year": 2024
    },
    "income": {
      "value": 18599,
      "year": 2025
    },
    "internet": {
      "value": 89.8,
      "year": 2025
    },
    "urban": {
      "value": 89.5,
      "year": 2025
    }
  },
  {
    "id": "795",
    "iso2": "TM",
    "name": "Turkmenistan",
    "region": "Central Asia",
    "capital": [
      58.3794,
      37.9509
    ],
    "life": {
      "value": 70.2,
      "year": 2024
    },
    "income": {
      "value": 6540,
      "year": 2025
    },
    "internet": {
      "value": 18,
      "year": 2016
    },
    "urban": {
      "value": 47.1,
      "year": 2025
    }
  },
  {
    "id": "796",
    "iso2": "TC",
    "name": "Turks and Caicos Islands",
    "region": "Latin America and the Caribbean",
    "capital": [
      -71.141389,
      21.4602778
    ],
    "life": {
      "value": 78.2,
      "year": 2024
    },
    "income": {
      "value": 37507,
      "year": 2024
    },
    "internet": null,
    "urban": {
      "value": 94.4,
      "year": 2025
    }
  },
  {
    "id": "800",
    "iso2": "UG",
    "name": "Uganda",
    "region": "Sub-Saharan Africa",
    "capital": [
      32.5729,
      0.314269
    ],
    "life": {
      "value": 68.5,
      "year": 2024
    },
    "income": {
      "value": 1206,
      "year": 2025
    },
    "internet": {
      "value": 8.9,
      "year": 2024
    },
    "urban": {
      "value": 31.9,
      "year": 2025
    }
  },
  {
    "id": "804",
    "iso2": "UA",
    "name": "Ukraine",
    "region": "Eastern Europe",
    "capital": [
      30.5038,
      50.4536
    ],
    "life": {
      "value": 74.7,
      "year": 2024
    },
    "income": {
      "value": 5866,
      "year": 2025
    },
    "internet": {
      "value": 82.5,
      "year": 2024
    },
    "urban": {
      "value": 69.6,
      "year": 2025
    }
  },
  {
    "id": "784",
    "iso2": "AE",
    "name": "United Arab Emirates",
    "region": "Western Asia",
    "capital": [
      54.3705,
      24.4764
    ],
    "life": {
      "value": 83.1,
      "year": 2024
    },
    "income": {
      "value": 50274,
      "year": 2024
    },
    "internet": {
      "value": 100,
      "year": 2024
    },
    "urban": {
      "value": 86,
      "year": 2025
    }
  },
  {
    "id": "826",
    "iso2": "GB",
    "name": "United Kingdom",
    "region": "Northern Europe",
    "capital": [
      -0.126236,
      51.5002
    ],
    "life": {
      "value": 81.4,
      "year": 2024
    },
    "income": {
      "value": 57602,
      "year": 2025
    },
    "internet": {
      "value": 95.5,
      "year": 2024
    },
    "urban": {
      "value": 83.3,
      "year": 2025
    }
  },
  {
    "id": "840",
    "iso2": "US",
    "name": "United States",
    "region": "Northern America",
    "capital": [
      -77.032,
      38.8895
    ],
    "life": {
      "value": 78.9,
      "year": 2024
    },
    "income": {
      "value": 90027,
      "year": 2025
    },
    "internet": {
      "value": 94.7,
      "year": 2024
    },
    "urban": {
      "value": 80.2,
      "year": 2025
    }
  },
  {
    "id": "858",
    "iso2": "UY",
    "name": "Uruguay",
    "region": "Latin America and the Caribbean",
    "capital": [
      -56.0675,
      -34.8941
    ],
    "life": {
      "value": 78.3,
      "year": 2024
    },
    "income": {
      "value": 25216,
      "year": 2025
    },
    "internet": {
      "value": 92,
      "year": 2024
    },
    "urban": {
      "value": 95.7,
      "year": 2025
    }
  },
  {
    "id": "860",
    "iso2": "UZ",
    "name": "Uzbekistan",
    "region": "Central Asia",
    "capital": [
      69.269,
      41.3052
    ],
    "life": {
      "value": 72.5,
      "year": 2024
    },
    "income": {
      "value": 3968,
      "year": 2025
    },
    "internet": {
      "value": 89.5,
      "year": 2024
    },
    "urban": {
      "value": 51,
      "year": 2025
    }
  },
  {
    "id": "548",
    "iso2": "VU",
    "name": "Vanuatu",
    "region": "Melanesia",
    "capital": [
      168.321,
      -17.7404
    ],
    "life": {
      "value": 71.7,
      "year": 2024
    },
    "income": {
      "value": 4039,
      "year": 2025
    },
    "internet": {
      "value": 22.4,
      "year": 2015
    },
    "urban": {
      "value": 22.3,
      "year": 2025
    }
  },
  {
    "id": "336",
    "iso2": "VA",
    "name": "Vatican City",
    "region": "Southern Europe",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "862",
    "iso2": "VE",
    "name": "Venezuela",
    "region": "Latin America and the Caribbean",
    "capital": [
      -69.8371,
      9.08165
    ],
    "life": {
      "value": 72.7,
      "year": 2024
    },
    "income": {
      "value": 3495,
      "year": 2025
    },
    "internet": {
      "value": 76.7,
      "year": 2024
    },
    "urban": {
      "value": 89.3,
      "year": 2025
    }
  },
  {
    "id": "704",
    "iso2": "VN",
    "name": "Vietnam",
    "region": "South-eastern Asia",
    "capital": [
      105.825,
      21.0069
    ],
    "life": {
      "value": 74.7,
      "year": 2024
    },
    "income": {
      "value": 5066,
      "year": 2025
    },
    "internet": {
      "value": 84.2,
      "year": 2024
    },
    "urban": {
      "value": 38.8,
      "year": 2025
    }
  },
  {
    "id": "850",
    "iso2": "VI",
    "name": "U.S. Virgin Islands",
    "region": "Latin America and the Caribbean",
    "capital": [
      -64.8963,
      18.3358
    ],
    "life": {
      "value": 80.8,
      "year": 2024
    },
    "income": {
      "value": 44321,
      "year": 2022
    },
    "internet": {
      "value": 64.4,
      "year": 2017
    },
    "urban": {
      "value": 95.4,
      "year": 2025
    }
  },
  {
    "id": "876",
    "iso2": "WF",
    "name": "Wallis and Futuna",
    "region": "Polynesia",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "732",
    "iso2": "EH",
    "name": "Western Sahara",
    "region": "Northern Africa",
    "capital": null,
    "life": null,
    "income": null,
    "internet": null,
    "urban": null
  },
  {
    "id": "887",
    "iso2": "YE",
    "name": "Yemen",
    "region": "Western Asia",
    "capital": [
      44.2075,
      15.352
    ],
    "life": {
      "value": 69.4,
      "year": 2024
    },
    "income": {
      "value": 634,
      "year": 2018
    },
    "internet": {
      "value": 17.5,
      "year": 2019
    },
    "urban": {
      "value": 37,
      "year": 2025
    }
  },
  {
    "id": "894",
    "iso2": "ZM",
    "name": "Zambia",
    "region": "Sub-Saharan Africa",
    "capital": [
      28.2937,
      -15.3982
    ],
    "life": {
      "value": 66.5,
      "year": 2024
    },
    "income": {
      "value": 1318,
      "year": 2025
    },
    "internet": {
      "value": 17.1,
      "year": 2024
    },
    "urban": {
      "value": 45.9,
      "year": 2025
    }
  },
  {
    "id": "716",
    "iso2": "ZW",
    "name": "Zimbabwe",
    "region": "Sub-Saharan Africa",
    "capital": [
      31.0672,
      -17.8312
    ],
    "life": {
      "value": 63.1,
      "year": 2024
    },
    "income": {
      "value": 3021,
      "year": 2025
    },
    "internet": {
      "value": 41.6,
      "year": 2024
    },
    "urban": {
      "value": 40.5,
      "year": 2025
    }
  }
];
