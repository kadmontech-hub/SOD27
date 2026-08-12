import { VISUALS } from './visual-assets.js';

export const seedRarities = Object.freeze([
  {key:'comun',label:'Común',rank:1,color:'#7F8C98'},
  {key:'infrecuente',label:'Infrecuente',rank:2,color:'#5BD08A'},
  {key:'rara',label:'Rara',rank:3,color:'#31B9FF'},
  {key:'epica',label:'Épica',rank:4,color:'#B16CFF'},
  {key:'legendaria',label:'Legendaria',rank:5,color:'#F5A623'},
  {key:'fundacional',label:'Fundacional',rank:6,color:'#E9F9FF'}
]);

export const seedElements = Object.freeze([
  {key:'tierra',label:'Tierra',glyph:'△',color:'#C99A4D',description:'Materia, cuerpo, límite, estructura y arraigo.',art:VISUALS.earth},
  {key:'agua',label:'Agua',glyph:'◡',color:'#21C8FF',description:'Emoción, memoria, adaptación, vínculo y profundidad.',art:VISUALS.water},
  {key:'viento',label:'Viento',glyph:'≋',color:'#A9E7E4',description:'Pensamiento, palabra, perspectiva, movimiento y posibilidad.',art:VISUALS.wind},
  {key:'fuego',label:'Fuego',glyph:'◇',color:'#FF735A',description:'Voluntad, transformación, deseo, coraje y dirección.',art:VISUALS.fire},
  {key:'eter',label:'Éter',glyph:'Ø',color:'#9A70FF',description:'Conciencia, información, unidad, vacío y origen.',art:VISUALS.ether}
]);

const names={
  tierra:[
    'Cimiento Silencioso','Raíz de Presencia','Peso de lo Real','Límite Fértil','Cuerpo Templo','Materia Consciente','Casa Interior','Disciplina de Piedra','Orden Esencial','Territorio Propio','Ritmo del Cuerpo','Umbral de Raíz','Arquitectura del Día','Columna Interior','Suelo Común','Pacto con la Materia','Forma Sostenida','Centro de Gravedad','Huella del Cuerpo','Frontera Viva','Refugio Interno','Semilla de Estructura','Pulso Mineral','Cuerpo que Sabe','Mapa del Límite','Templo de Hábitos','Piedra de Coherencia','Tierra Prometida','Geometría del Sostén','Raíz Primordial','Cubo Terrenal','Corazón de Gaia','Origen de la Forma'
  ],
  agua:[
    'Memoria Líquida','Emoción Nombrada','Cauce Interior','Profundidad Serena','Vínculo Vivo','Adaptación Consciente','Marea Interna','Agua que Recuerda','Río de Presencia','Espejo Profundo','Corriente Afectiva','Lago Silencioso','Vaso de Memoria','Pulso del Océano','Cauce del Vínculo','Lluvia Interior','Marea de Cambio','Fluir sin Perderse','Agua de Origen','Pozo de Escucha','Cristal de Emoción','Ritmo de Mareas','Puente Líquido','Profundidad Habitable','Océano Íntimo','Memoria del Cuerpo','Corriente de Confianza','Fuente Serena','Esfera del Flujo','Perla de Presencia','Cáliz del Vínculo','Mar sin Borde','Origen del Agua'
  ],
  viento:[
    'Primera Pregunta','Aire entre Ideas','Perspectiva Abierta','Palabra Precisa','Movimiento Mental','Horizonte Posible','Silencio entre Pensamientos','Brújula del Aire','Voz Interior','Corriente de Ideas','Ventana de Perspectiva','Respiración de la Mente','Espiral del Lenguaje','Pregunta Fértil','Distancia Justa','Mapa de Posibilidades','Palabra que Ordena','Aire Nuevo','Umbral del Pensamiento','Movimiento de Sentido','Mirada Lateral','Voz sin Ruido','Dirección del Viento','Claridad en Movimiento','Espiral de Preguntas','Horizonte Mental','Corriente de Atención','Puerta del Lenguaje','Susurro del Viento','Pluma de Perspectiva','Aliento del Horizonte','Cielo Interior','Origen del Aire'
  ],
  fuego:[
    'Chispa Inicial','Voluntad Serena','Deseo con Dirección','Coraje Suficiente','Fuego de Decisión','Impulso Consciente','Horno Interior','Llama Sostenida','Fricción Creativa','Pacto con el Deseo','Calor de Presencia','Energía Dirigida','Umbral de Acción','Fuego sin Ruido','Motor Interno','Decisión Encendida','Límite Ardiente','Forja del Carácter','Ritmo de Acción','Pulso Solar','Brasa Persistente','Transformación Activa','Llama de Coherencia','Fuego del Centro','Coraje Habitable','Dirección Solar','Forja del Propósito','Sol Interior','Pilar de Fuego','Corona de Brasa','Llama Primigenia','Corazón Solar','Origen del Fuego'
  ],
  eter:[
    'Espacio Antes de la Forma','Vacío Fértil','Conciencia Testigo','Unidad en Movimiento','Campo de Información','Presencia sin Nombre','Punto Cero','Silencio Original','Trama Invisible','Centro sin Centro','Resonancia Sutil','Puerta del Vacío','Campo de Posibilidad','Nexo Interior','Información Viva','Geometría Invisible','Testigo del Cambio','Umbral de Unidad','Eco del Origen','Espacio Consciente','Red de Sentido','Vacío Habitable','Presencia Fundamental','Núcleo SØD','Campo Unificado','Origen sin Forma','Memoria del Vacío','Eje de Conciencia','Gema del Vacío','Corona de Éter','Portal de Unidad','Núcleo Primordial','Origen Ø'
  ]
};

const descriptions={
  tierra:['Sostener antes de expandir.','El cuerpo también piensa.','La forma protege energía.'],
  agua:['Sentir sin quedar atrapado.','La memoria cambia cuando puede ser observada.','Adaptarse no es perderse.'],
  viento:['Una pregunta puede cambiar el mapa.','La perspectiva abre espacio de decisión.','Nombrar con precisión reduce ruido.'],
  fuego:['La energía necesita dirección.','El coraje también puede ser silencioso.','Transformar es comprometer energía con una forma nueva.'],
  eter:['Antes de la respuesta existe un campo de posibilidades.','Observar modifica la relación con lo observado.','La unidad no elimina las diferencias: las contiene.']
};

const artPool=[VISUALS.seedArtifact,VISUALS.codeArtifact,VISUALS.coreEvidence,VISUALS.elements,VISUALS.calibration];

function rarityFor(number){
  if(number===33)return seedRarities[5];
  if(number>=31)return seedRarities[4];
  if(number>=28)return seedRarities[3];
  if(number>=23)return seedRarities[2];
  if(number>=15)return seedRarities[1];
  return seedRarities[0];
}

function resonanceFor(elementIndex,number,rarityRank){
  return Math.min(999,180+(number*17)+(elementIndex*23)+(rarityRank*62));
}

export const elementSeedMarket = Object.freeze(seedElements.flatMap((element,elementIndex)=>
  names[element.key].map((title,index)=>{
    const number=index+1;
    const rarity=rarityFor(number);
    return {
      id:`elementos-${element.key}-${String(number).padStart(2,'0')}`,
      collection:'elementos',collectionLabel:'Elementos',edition:'Genesis',
      element:element.key,elementLabel:element.label,elementGlyph:element.glyph,elementColor:element.color,
      number,title,rarity:rarity.key,rarityLabel:rarity.label,rarityColor:rarity.color,rarityRank:rarity.rank,
      resonance:resonanceFor(elementIndex,number,rarity.rank),
      description:descriptions[element.key][index%descriptions[element.key].length],
      art:[element.art,...artPool][(number+elementIndex)%6],
      artPosition:`${38+((number*13)%25)}% ${35+((number*7)%32)}%`,
      state:number<=3?'discovered':'latent',
      treasure:number>=28,
      sequence:(elementIndex*33)+number
    };
  })
));

export const seedTreasureIds=Object.freeze([
  'elementos-eter-33','elementos-tierra-33','elementos-agua-33','elementos-viento-33',
  'elementos-fuego-33','elementos-tierra-32','elementos-agua-32','elementos-eter-32'
]);

export function getMarketSeed(id){return elementSeedMarket.find(seed=>seed.id===id)||null}
export function getSeedRarity(key){return seedRarities.find(item=>item.key===key)||seedRarities[0]}
export function getSeedElement(key){return seedElements.find(item=>item.key===key)||seedElements[0]}
