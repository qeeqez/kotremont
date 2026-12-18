import {m} from "../paraglide/messages.js";

function interiorGroups() {
  return [
    {
      title: m.service_interior_group1_title(),
      image: {src: "/services-media/renovation-hero.webp", alt: m.service_interior_group1_alt()},
      explanation: m.service_interior_group1_text(),
      items: [
        m.service_interior_group1_item1(),
        m.service_interior_group1_item2(),
        m.service_interior_group1_item3(),
        m.service_interior_group1_item4(),
        m.service_interior_group1_item5(),
      ],
    },
    {
      title: m.service_interior_group2_title(),
      image: {src: "/services-media/floor-transition.webp", alt: m.service_interior_group2_alt()},
      explanation: m.service_interior_group2_text(),
      items: [m.service_interior_group2_item1(), m.service_interior_group2_item2()],
    },
    {
      title: m.service_interior_group3_title(),
      image: {src: "/services-media/bathroom-plumbing.webp", alt: m.service_interior_group3_alt()},
      explanation: m.service_interior_group3_text(),
      items: [m.service_interior_group3_item1(), m.service_interior_group3_item2(), m.service_interior_group3_item3()],
    },
    {
      title: m.service_interior_group4_title(),
      image: {src: "/services-media/utility-fixtures.webp", alt: m.service_interior_group4_alt()},
      explanation: m.service_interior_group4_text(),
      items: [m.service_interior_group4_item1(), m.service_interior_group4_item2(), m.service_interior_group4_item3()],
    },
  ];
}

function exteriorGroups() {
  return [
    {
      title: m.service_exterior_group1_title(),
      image: {src: "/services-media/finished-facade.webp", alt: m.service_exterior_group1_alt()},
      explanation: m.service_exterior_group1_text(),
      items: [m.service_exterior_group1_item1(), m.service_exterior_group1_item2()],
    },
    {
      title: m.service_exterior_group2_title(),
      image: {src: "/services-media/terracotta-roof-detail.webp", alt: m.service_exterior_group2_alt()},
      explanation: m.service_exterior_group2_text(),
      items: [m.service_exterior_group2_item1(), m.service_exterior_group2_item2(), m.service_exterior_group2_item3()],
    },
    {
      title: m.service_exterior_group3_title(),
      image: {src: "/services-media/courtyard-pavers.webp", alt: m.service_exterior_group3_alt()},
      explanation: m.service_exterior_group3_text(),
      items: [m.service_exterior_group3_item1()],
    },
    {
      title: m.service_exterior_group4_title(),
      image: {src: "/services-media/garden-path-lawn.webp", alt: m.service_exterior_group4_alt()},
      explanation: m.service_exterior_group4_text(),
      items: [m.service_exterior_group4_item1(), m.service_exterior_group4_item2()],
    },
    {
      title: m.service_exterior_group5_title(),
      image: {src: "/services-media/outdoor-light-spigot.webp", alt: m.service_exterior_group5_alt()},
      explanation: m.service_exterior_group5_text(),
      items: [m.service_exterior_group5_item1(), m.service_exterior_group5_item2()],
    },
  ];
}

function fabricationGroups() {
  return [
    {
      title: m.service_fabrication_group1_title(),
      image: {src: "/services-media/organized-wardrobe.webp", alt: m.service_fabrication_group1_alt()},
      explanation: m.service_fabrication_group1_text(),
      items: [m.service_fabrication_group1_item1(), m.service_fabrication_group1_item2()],
    },
    {
      title: m.service_fabrication_group2_title(),
      image: {src: "/services-media/interior-doorway.webp", alt: m.service_fabrication_group2_alt()},
      explanation: m.service_fabrication_group2_text(),
      items: [m.service_fabrication_group2_item1(), m.service_fabrication_group2_item2()],
    },
    {
      title: m.service_fabrication_group3_title(),
      image: {src: "/services-media/finished-bathroom.webp", alt: m.service_fabrication_group3_alt()},
      explanation: m.service_fabrication_group3_text(),
      items: [m.service_fabrication_group3_item1(), m.service_fabrication_group3_item2(), m.service_fabrication_group3_item3()],
    },
  ];
}

function handymanGroups() {
  return [
    {
      title: m.service_handyman_group1_title(),
      image: {src: "/services-media/new-faucet.webp", alt: m.service_handyman_group1_alt()},
      explanation: m.service_handyman_group1_text(),
      items: [
        m.service_handyman_group1_item1(),
        m.service_handyman_group1_item2(),
        m.service_handyman_group1_item3(),
        m.service_handyman_group1_item4(),
      ],
    },
    {
      title: m.service_handyman_group2_title(),
      image: {src: "/services-media/curtain-installation.webp", alt: m.service_handyman_group2_alt()},
      explanation: m.service_handyman_group2_text(),
      items: [
        m.service_handyman_group2_item1(),
        m.service_handyman_group2_item2(),
        m.service_handyman_group2_item3(),
        m.service_handyman_group2_item4(),
      ],
    },
    {
      title: m.service_handyman_group3_title(),
      image: {src: "/services-media/wall-floor-finish.webp", alt: m.service_handyman_group3_alt()},
      explanation: m.service_handyman_group3_text(),
      items: [
        m.service_handyman_group3_item1(),
        m.service_handyman_group3_item2(),
        m.service_handyman_group3_item3(),
        m.service_handyman_group3_item4(),
        m.service_handyman_group3_item5(),
        m.service_handyman_group3_item6(),
      ],
    },
  ];
}

function odorRemovalGroups() {
  return [
    {
      title: m.service_odor_group1_title(),
      image: {src: "/services-media/upholstery-textiles.webp", alt: m.service_odor_group1_alt()},
      explanation: m.service_odor_group1_text(),
      items: [m.service_odor_group1_item1(), m.service_odor_group1_item2()],
    },
    {
      title: m.service_odor_group2_title(),
      image: {src: "/services-media/pet-odor-home.webp", alt: m.service_odor_group2_alt()},
      explanation: m.service_odor_group2_text(),
      items: [m.service_odor_group2_item1(), m.service_odor_group2_item2()],
    },
    {
      title: m.service_odor_group3_title(),
      image: {src: "/services-media/restored-room.webp", alt: m.service_odor_group3_alt()},
      explanation: m.service_odor_group3_text(),
      items: [m.service_odor_group3_item1(), m.service_odor_group3_item2()],
    },
  ];
}

export function getServiceWorkGroups() {
  return {
    interior: interiorGroups(),
    exterior: exteriorGroups(),
    fabrication: fabricationGroups(),
    handyman: handymanGroups(),
    "odor-removal": odorRemovalGroups(),
  };
}
