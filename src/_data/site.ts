type Fork = {
  name: string;
  website: string | null;
  connection: string;
};

type SiteData = {
  name: string;
  description: string;
  url: string;
  forks: Fork[];
};

const site: SiteData = {
  name: 'HellMOO Wiki',
  description: 'A community reference wiki for NeoHellmoo, with notes for other HellMOO/MOO forks.',
  url: 'https://indifferentghost.github.io/hellmoo/',
  forks: [
    {
      name: 'NeoHellmoo',
      website: 'https://neohellmoo.org/',
      connection: 'telnet play.neohellmoo.org 7777',
    },
    {
      name: 'SamsaraMOO',
      website: 'https://samsara-moo.com/',
      connection: 'moo.samsara-moo.com 7999',
    },
    {
      name: 'InfernoMOO',
      website: null,
      connection: 'inferno.optiquest.org 7777',
    },
  ],
};

export default site;
