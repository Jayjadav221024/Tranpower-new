/* Siemens switchgear, in the client's order: Low Voltage Control, Low
   Voltage Power Distribution, Sinoplus, Electrical Installation. The `id`s
   are /product/:id routes and CMS keys (productpage_<id>), so they stay as
   they were even where a title changed ('mcb' is now Electrical
   Installation Products). The Control and Power Distribution descriptions
   used to be swapped; each now describes its own range. */
export const SWITCHGEAR_RANGES = [
  {
    id: 'control',
    title: 'Low Voltage Control Products',
    desc: 'Siemens low voltage control products keep your motors and machines running safely. From versatile contactors and overload relays to motor protection circuit breakers (MPCBs), we offer complete motor-starter solutions — and the SIMOCODE smart motor management system adds monitoring, protection and control in one device.',
    image: '/assets/images/switchgear_control_3d.png',
    specs: {
      'Device Type': 'Power & vacuum contactors, overload relays, MPCBs, starters, soft starters, SIMOCODE, safety relays, capacitors',
      'Operating Voltage': 'Up to 690 V AC',
      'Mechanical Life': 'Up to 10 million operations',
      'Coil Types': 'Wide range AC/DC operating coils',
      'Application': 'Motor control centers (MCC), process automation boards'
    }
  },
  {
    id: 'distribution',
    title: 'Low Voltage Power Distribution Products',
    desc: 'Siemens low voltage power distribution products protect the main intake and feeders of your plant. Air circuit breakers (ACBs) and moulded case circuit breakers (MCCBs) safeguard low-voltage systems against overload and short circuits, with intelligent releases for monitoring.',
    image: '/assets/images/switchgear_distribution_3d.png',
    specs: {
      'Device Type': 'ACBs, MCCBs, changeover switches, SDFs, HRC fuses, control & emergency stop switches, PAC meters',
      'Current Rating': '630 A to 6300 A (ACB)',
      'Breaking Capacity': 'Up to 150 kA',
      'Standard': 'IEC 60947-2 compliant',
      'Releases': 'Microprocessor-based releases (Modbus/Profibus support)',
      'Application': 'Main power intake, heavy-duty industrial substations'
    }
  },
  {
    id: 'sinova',
    title: 'Sinoplus Products',
    desc: 'The Siemens Sinoplus range offers cost-effective electrical protection: MCCBs from 16 A to 630 A, ACBs for industrial applications up to 4000 A, load break switches for manual circuit switching, control switches, energy management systems, and fuses for overcurrent protection.',
    image: '/assets/images/switchgear_sinova_3d.png',
    specs: {
      'Brand Line': 'Siemens Sinoplus range',
      'MCCB Rating': '16 A to 630 A',
      'ACB Rating': 'Up to 4000 A',
      'Trip Units': 'Thermal-magnetic & electronic options',
      'Application': 'Cost-effective commercial & factory electrical distribution'
    }
  },
  {
    id: 'mcb',
    title: 'Electrical Installation Products',
    desc: 'Siemens electrical installation products protect the final circuits of a building or plant: miniature circuit breakers (MCBs) with ISI marking, multiple pole options and high breaking capacity, plus residual-current protection, isolators and distribution boards. RoHS compliant.',
    image: '/assets/images/switchgear_mcb_3d.png',
    specs: {
      'Range': 'MCBs, RCCBs, RCBOs, isolators, distribution boards',
      'MCB Poles': 'SP, DP, TP, FP (1P, 2P, 3P, 4P)',
      'Trip Curves': 'B, C and D curves',
      'Rated Current': '0.5 A to 125 A',
      'Breaking Capacity': 'Up to 15 kA',
      'Standards': 'IS/IEC 60898-1 certified, CE & RoHS marked'
    }
  }
];
