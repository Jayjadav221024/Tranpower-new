import { CircuitBoard, Cog, Zap } from "lucide-react";

import { Feature108 } from "./shadcnblocks-com-feature108"

/* The three product lines the company mainly sells: motors, switchgear and
   gearboxes. This section used to be headed "High-Efficiency FRP Power
   Distribution Equipment" and described FRP switchgear, busducts and
   enclosures; FRP is now a small part of sales, so at the owner's request it
   is not what this section talks about. The FRP gratings and cable trays keep
   their own cards in the catalogue above.

   Every figure below is one the site already states (data/products.js and
   data/searchIndex.js) — nothing here is new. The pictures are the site's own
   product photographs; the old ones were stock images, one of a microchip. */
const demoData = {
  badge: "Transpower Solutions",
  heading: "Motors, Switchgear and Gearboxes for Industry",
  description: "Our core range, supplied as an authorised channel partner for the brands your plant already runs on.",
  tabs: [
    {
      value: "tab-1",
      icon: <Zap className="h-auto w-4 shrink-0" />,
      label: "Electric Motors",
      content: {
        badge: "Authorised Dealer",
        title: "Energy-efficient motors from leading brands.",
        description:
          "Three-phase induction motors in IE2, IE3 and IE4 efficiency classes from Siemens, Crompton Greaves, Innomotics and Hindustan Electric Motors.",
        buttonText: "View Motors",
        buttonLink: "/product/electric-motors",
        imageSrc: "/assets/images/motor_hero_photo.webp",
        imageAlt: "Industrial three-phase electric motor",
      },
    },
    {
      value: "tab-2",
      icon: <CircuitBoard className="h-auto w-4 shrink-0" />,
      label: "Switchgears & MCCs",
      content: {
        badge: "Low Voltage",
        title: "Protection and control for plant power.",
        description:
          "Air circuit breakers from 630 A to 6300 A, MCCBs, MCBs, contactors and relays for power distribution panels and motor control centres.",
        buttonText: "View Switchgears",
        buttonLink: "/product/switchgears",
        imageSrc: "/assets/images/switchgears_product.webp",
        imageAlt: "Low-voltage switchgear: circuit breakers and contactors",
      },
    },
    {
      value: "tab-3",
      icon: <Cog className="h-auto w-4 shrink-0" />,
      label: "Gear Boxes",
      content: {
        badge: "Rotomotive",
        title: "High-torque drives for continuous duty.",
        description:
          "Rotomotive ROBUS helical gearmotors up to 4300 Nm and QUBO worm gearboxes in sizes 25 to 150, for conveyors, agitators and heavy-duty drives.",
        buttonText: "View Gear Boxes",
        buttonLink: "/product/gear-boxes",
        imageSrc: "/assets/images/gearboxes_product.webp",
        imageAlt: "Industrial helical gearbox",
      },
    },
  ],
};

function Feature108Demo() {
  return <Feature108 {...demoData} />;
}

export { Feature108Demo };
export default Feature108Demo;
