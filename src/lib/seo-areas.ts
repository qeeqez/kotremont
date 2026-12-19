const turkeyCountry = {"@type": "Country", name: "Türkiye", alternateName: ["Turkey"]};
const antalyaProvince = {"@type": "AdministrativeArea", name: "Antalya Province", containedInPlace: turkeyCountry};

const antalyaDistricts = ["Konyaaltı", "Muratpaşa", "Kepez", "Döşemealtı", "Kemer"] as const;
const antalyaPlaces = [
  "Liman",
  "Hurma",
  "Sarısu",
  "Gürsu",
  "Altınkum",
  "Uncalı",
  "Lara",
  "Şirinyalı",
  "Güzeloba",
  "Kundu",
  "Belek",
] as const;

export function getAntalyaAreaServed() {
  return [
    {"@type": "City", name: "Antalya", containedInPlace: antalyaProvince},
    ...antalyaDistricts.map((name) => ({"@type": "AdministrativeArea", name, containedInPlace: antalyaProvince})),
    ...antalyaPlaces.map((name) => ({"@type": "Place", name, containedInPlace: antalyaProvince})),
  ];
}
