export interface Client {
  name: string;
  logo: string;
  url: string;
  showName?: boolean;
}

export const CLIENTS: Client[] = [
  { name: 'Armis, from ServiceNow', logo: '/logos/armis.svg', url: 'https://www.armis.com/' },
  { name: 'DataRails', logo: '/logos/datarails.png', url: 'https://www.datarails.com/' },
  { name: 'Port Growth Partners', logo: '/logos/port-growth-partners.png', url: 'https://portgrowthpartners.com/' },
  { name: 'Vim', logo: '/logos/Vim.png', url: 'https://www.vim.com/' },
  { name: 'OpenOps', logo: '/logos/openops.png', url: 'https://www.openops.com/' },
  { name: 'TargetBoard', logo: '/logos/targetboard.png?v=2', url: 'https://www.targetboard.ai/' },
  { name: 'Handshaik', logo: '/logos/handshaik.png', url: 'https://www.handshaik.com/' },
  { name: 'Wotch', logo: '/logos/wotch.png', url: 'https://www.wotch.health/' },
  { name: 'Digma', logo: '/logos/digma.jpg', url: 'https://digma.ai/' },
  { name: 'OpenVet', logo: '/logos/openvet.png', url: 'https://www.openvet.ai/', showName: true },
];
