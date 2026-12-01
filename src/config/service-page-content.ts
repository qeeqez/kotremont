import {m} from "../paraglide/messages.js";

function interiorContent() {
  return {
    searchTitle: m.service_interior_search(),
    related: [
      {slug: "fabrication", label: m.service_interior_related_fabrication()},
      {slug: "handyman", label: m.service_interior_related_handyman()},
    ],
    illustration: {
      src: "/services-media/finished-bathroom.webp",
      thumbnail: "/services-media/finished-bathroom-small.webp",
      alt: m.service_interior_illustration_alt(),
    },
    examples: [
      {title: m.service_interior_example1_title(), description: m.service_interior_example1_text()},
      {title: m.service_interior_example2_title(), description: m.service_interior_example2_text()},
      {title: m.service_interior_example3_title(), description: m.service_interior_example3_text()},
    ],
  };
}

function exteriorContent() {
  return {
    searchTitle: m.service_exterior_search(),
    related: [
      {slug: "interior", label: m.service_exterior_related_interior()},
      {slug: "fabrication", label: m.service_exterior_related_fabrication()},
    ],
    illustration: {
      src: "/services-media/finished-courtyard.webp",
      thumbnail: "/services-media/finished-courtyard-small.webp",
      alt: m.service_exterior_illustration_alt(),
    },
    examples: [
      {title: m.service_exterior_example1_title(), description: m.service_exterior_example1_text()},
      {title: m.service_exterior_example2_title(), description: m.service_exterior_example2_text()},
    ],
  };
}

function fabricationContent() {
  return {
    searchTitle: m.service_fabrication_search(),
    related: [
      {slug: "interior", label: m.service_fabrication_related_interior()},
      {slug: "handyman", label: m.service_fabrication_related_handyman()},
    ],
    illustration: {
      src: "/services-media/fitted-kitchen.webp",
      thumbnail: "/services-media/fitted-kitchen-small.webp",
      alt: m.service_fabrication_illustration_alt(),
    },
    examples: [
      {title: m.service_fabrication_example1_title(), description: m.service_fabrication_example1_text()},
      {title: m.service_fabrication_example2_title(), description: m.service_fabrication_example2_text()},
      {title: m.service_fabrication_example3_title(), description: m.service_fabrication_example3_text()},
    ],
  };
}

function handymanContent() {
  return {
    searchTitle: m.service_handyman_search(),
    related: [
      {slug: "interior", label: m.service_handyman_related_interior()},
      {slug: "fabrication", label: m.service_handyman_related_fabrication()},
    ],
    illustration: {
      src: "/services-media/mounted-shelf.webp",
      thumbnail: "/services-media/mounted-shelf-small.webp",
      alt: m.service_handyman_illustration_alt(),
    },
    examples: [
      {title: m.service_handyman_example1_title(), description: m.service_handyman_example1_text()},
      {title: m.service_handyman_example2_title(), description: m.service_handyman_example2_text()},
      {title: m.service_handyman_example3_title(), description: m.service_handyman_example3_text()},
    ],
  };
}

function odorRemovalContent() {
  return {
    searchTitle: m.service_odor_search(),
    related: [
      {slug: "interior", label: m.service_odor_related_interior()},
      {slug: "handyman", label: m.service_odor_related_handyman()},
    ],
    illustration: {
      src: "/services-media/aired-bedroom.webp",
      thumbnail: "/services-media/aired-bedroom-small.webp",
      alt: m.service_odor_illustration_alt(),
    },
    examples: [
      {title: m.service_odor_example1_title(), description: m.service_odor_example1_text()},
      {title: m.service_odor_example2_title(), description: m.service_odor_example2_text()},
      {title: m.service_odor_example3_title(), description: m.service_odor_example3_text()},
    ],
  };
}

export function getServicePageContent() {
  return {
    interior: interiorContent(),
    exterior: exteriorContent(),
    fabrication: fabricationContent(),
    handyman: handymanContent(),
    "odor-removal": odorRemovalContent(),
  };
}
