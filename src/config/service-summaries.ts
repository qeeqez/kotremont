import {m} from "../paraglide/messages.js";

export type ServiceSummary = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  illustrationSrc: string;
};

export function getServiceSummaries(): readonly ServiceSummary[] {
  return [
    {
      slug: "interior",
      title: m.service_interior_title(),
      shortTitle: m.service_interior_short(),
      description: m.service_interior_description(),
      illustrationSrc: "/services-media/finished-bathroom.webp",
    },
    {
      slug: "exterior",
      title: m.service_exterior_title(),
      shortTitle: m.service_exterior_short(),
      description: m.service_exterior_description(),
      illustrationSrc: "/services-media/finished-courtyard.webp",
    },
    {
      slug: "fabrication",
      title: m.service_fabrication_title(),
      shortTitle: m.service_fabrication_short(),
      description: m.service_fabrication_description(),
      illustrationSrc: "/services-media/fitted-kitchen.webp",
    },
    {
      slug: "handyman",
      title: m.service_handyman_title(),
      shortTitle: m.service_handyman_short(),
      description: m.service_handyman_description(),
      illustrationSrc: "/services-media/mounted-shelf.webp",
    },
    {
      slug: "odor-removal",
      title: m.service_odor_title(),
      shortTitle: m.service_odor_short(),
      description: m.service_odor_description(),
      illustrationSrc: "/services-media/aired-bedroom.webp",
    },
  ];
}
