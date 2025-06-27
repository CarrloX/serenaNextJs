export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  ingredients: string[];
  usage: string;
  image: string;
  category: 'piel' | 'cabello';
  tags: string[];
  dataAiHint: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Bruma Facial de Agua de Rosas',
    price: 25.00,
    description: 'Una refrescante bruma facial para hidratar y calmar la piel. Infundida con agua de rosas pura, proporciona un brillo húmedo y ayuda a equilibrar el pH de la piel.',
    ingredients: ['Agua de Flor de Rosa Damascena', 'Glicerina', 'Jugo de Hoja de Aloe Barbadensis'],
    usage: 'Rocía sobre el rostro después de la limpieza o en cualquier momento que tu piel necesite un impulso de hidratación. Se puede usar para fijar el maquillaje.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'rose water',
    category: 'piel',
    tags: ['hidratar', 'calmar', 'rosa'],
  },
  {
    id: '2',
    name: 'Sérum Capilar de Aceite de Argán',
    price: 38.00,
    description: 'Un sérum capilar ligero pero potente que controla el frizz, añade brillo y protege contra el daño por calor. Formulado con aceite de argán puro para un cabello suave y sedoso.',
    ingredients: ['Aceite de Semilla de Argania Spinosa', 'Ciclopentasiloxano', 'Dimeticona'],
    usage: 'Aplica una pequeña cantidad sobre el cabello húmedo o seco, centrándote en los medios y las puntas. Peina como de costumbre.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'hair serum',
    category: 'cabello',
    tags: ['brillo', 'anti-frizz', 'aceite de argán'],
  },
  {
    id: '3',
    name: 'Sérum Iluminador con Vitamina C',
    price: 45.00,
    description: 'Un potente sérum cargado de Vitamina C para iluminar la tez, reducir las manchas oscuras y potenciar la producción de colágeno para una piel más firme y de aspecto más joven.',
    ingredients: ['Agua', 'Ácido Ascórbico (Vitamina C)', 'Ácido Hialurónico', 'Ácido Ferúlico'],
    usage: 'Aplica de 3 a 5 gotas sobre el rostro limpio y seco por la mañana. Continúa con una crema hidratante y protector solar.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'vitamin c',
    category: 'piel',
    tags: ['iluminador', 'antiedad', 'vitamina c'],
  },
  {
    id: '4',
    name: 'Mascarilla de Arcilla Nutritiva',
    price: 32.00,
    description: 'Una mascarilla de arcilla desintoxicante que extrae impurezas mientras nutre la piel. Hecha con arcilla rosa francesa y manzanilla para calmar y suavizar.',
    ingredients: ['Caolín (Arcilla Rosa Francesa)', 'Bentonita', 'Extracto de Flor de Chamomilla Recutita (Matricaria)'],
    usage: 'Aplica una capa uniforme sobre la piel limpia, evitando el área de los ojos. Deja actuar durante 10-15 minutos, luego enjuaga con agua tibia. Usa 1-2 veces por semana.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'face mask',
    category: 'piel',
    tags: ['detox', 'purificante', 'mascarilla de arcilla'],
  },
  {
    id: '5',
    name: 'Champú Hidratante',
    price: 28.00,
    description: 'Un champú suave y sin sulfatos que limpia el cabello sin eliminar los aceites naturales. Enriquecido con aceite de coco y manteca de karité para hidratar y fortalecer.',
    ingredients: ['Agua', 'Aceite de Coco (Cocos Nucifera)', 'Manteca de Karité (Butyrospermum Parkii)'],
    usage: 'Aplica sobre el cabello mojado, haz espuma y enjuaga bien. Sigue con el Acondicionador Hidratante para obtener los mejores resultados.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'shampoo bottle',
    category: 'cabello',
    tags: ['hidratante', 'sin sulfatos', 'champú'],
  },
  {
    id: '6',
    name: 'Crema de Noche Restauradora',
    price: 55.00,
    description: 'Una crema de noche rica y restauradora que actúa mientras duermes para reparar y rejuvenecer la piel. Con péptidos y ácido hialurónico para una hidratación profunda y reducción de arrugas.',
    ingredients: ['Agua', 'Glicerina', 'Palmitoil Tripéptido-5', 'Hialuronato de Sodio'],
    usage: 'Aplica en el rostro y el cuello como último paso de tu rutina de cuidado de la piel nocturna.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'face cream',
    category: 'piel',
    tags: ['antiedad', 'hidratante', 'crema de noche'],
  },
  {
    id: '7',
    name: 'Tratamiento Calmante para el Cuero Cabelludo',
    price: 30.00,
    description: 'Un tratamiento específico para calmar un cuero cabelludo irritado y con picor. Formulado con aceite de árbol de té y menta para proporcionar un alivio instantáneo y promover un entorno saludable para el cuero cabelludo.',
    ingredients: ['Aceite de Hoja de Melaleuca Alternifolia (Árbol de Té)', 'Aceite de Mentha Piperita (Menta)', 'Hamamelis'],
    usage: 'Separa el cabello y aplica directamente en el cuero cabelludo. Masajea suavemente. Se puede usar en cabello húmedo o seco. No enjuagar.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'scalp treatment',
    category: 'cabello',
    tags: ['cuidado del cuero cabelludo', 'calmante', 'árbol de té'],
  },
  {
    id: '8',
    name: 'Limpiador Suave en Gel',
    price: 22.00,
    description: 'Un limpiador en gel suave y de baja espuma que elimina eficazmente el maquillaje y las impurezas sin resecar la piel. Perfecto para todo tipo de piel, incluida la sensible.',
    ingredients: ['Agua', 'Glicerina', 'Cocamidopropil Betaína', 'Extracto de Centella Asiática'],
    usage: 'Masajea una pequeña cantidad sobre la piel húmeda y luego enjuaga con agua tibia. Usar por la mañana y por la noche.',
    image: 'https://placehold.co/600x600.png',
    dataAiHint: 'face cleanser',
    category: 'piel',
    tags: ['limpiador', 'suave', 'piel sensible'],
  },
];
