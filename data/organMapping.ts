export interface OrganData {
  id: string;
  name: string;
  oceanElement: string;
  description: string;
}

export const organMapping: Record<string, OrganData> = {
  brain: {
    id: 'brain',
    name: 'Cerveau',
    oceanElement: 'Les Abysses',
    description: 'Comme les fosses les plus profondes de l\'océan, le cerveau recèle des mystères insondables, un réseau sombre et vaste de courants électriques grouillant d\'une vie invisible.',
  },
  heart: {
    id: 'heart',
    name: 'Cœur',
    oceanElement: 'Les Marées',
    description: 'Force implacable, le cœur pousse les courants de la vie à travers nous, reflétant l\'attraction éternelle et rythmique de la lune sur les marées.',
  },
  lungs: {
    id: 'lungs',
    name: 'Poumons',
    oceanElement: 'Les Vents de Surface',
    description: 'Se gonflant et se contractant comme les voiles d\'un navire prenant les alizés, les poumons échangent le souffle du monde avec les profondeurs intérieures.',
  },
  stomach: {
    id: 'stomach',
    name: 'Estomac',
    oceanElement: 'Les Vagues Déferlantes',
    description: 'Chaudron de transformation, l\'estomac bouillonne comme le ressac violent contre les falaises, brisant l\'ancien pour nourrir le nouveau.',
  },
  liver: {
    id: 'liver',
    name: 'Foie',
    oceanElement: 'Le Récif Corallien',
    description: 'Écosystème complexe de filtration et de purification, le foie protège les eaux intérieures, tout comme les récifs coralliens nettoient et soutiennent l\'océan.',
  },
  intestines: {
    id: 'intestines',
    name: 'Intestins',
    oceanElement: 'Les Courants Serpentins',
    description: 'Sinueux et longs comme le Gulf Stream, les intestins transportent les nutriments sur de grandes distances, une rivière méandreuse au sein de la mer.',
  },
  arms: {
    id: 'arms',
    name: 'Bras',
    oceanElement: 'Les Tentacules',
    description: 'Flexibles et forts, les bras s\'étendent pour interagir avec le monde, rappelant les tentacules gracieux de la pieuvre explorant le récif.',
  },
  legs: {
    id: 'legs',
    name: 'Jambes',
    oceanElement: 'Les Piliers Sous-marins',
    description: 'Soutenant le poids de l\'existence, les jambes sont comme les piliers rocheux qui s\'élèvent du fond de l\'océan, inébranlables face aux courants.',
  },
  feet: {
    id: 'feet',
    name: 'Pieds',
    oceanElement: 'Le Fond Marin',
    description: 'Ancrés et stables, les pieds nous connectent à la terre comme le fond marin soutient l\'océan tout entier, base silencieuse de toute vie.',
  },
};
