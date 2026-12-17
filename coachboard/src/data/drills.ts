import type { Drill } from '../types';

type D = Omit<Drill, 'id'>;
const d = (id: string, x: D): Drill => ({ id, ...x });

export const DRILLS: Drill[] = [
  // ───── Calentamiento
  d('cal-movilidad', {
    name: 'Movilidad dinámica en línea', category: 'Calentamiento', level: 'Formativo', minPlayers: 1, duration: 8, intensity: 1, court: 'full',
    equipment: [], description: 'Activación articular y muscular de fondo a fondo.',
    steps: ['Skipping, talones al glúteo y desplazamiento lateral de ida y vuelta.', 'Zancadas con giro de tronco.', 'Aceleraciones progresivas al 60–80%.'],
    keys: ['Postura atlética', 'Aumentar ritmo de forma progresiva'],
  }),
  d('cal-rueda-bandejas', {
    name: 'Rueda de bandejas', category: 'Calentamiento', level: 'Formativo', minPlayers: 6, duration: 8, intensity: 2, court: 'half',
    equipment: ['3+ balones'], description: 'Dos filas (tiradores y reboteadores) que rotan alternando bandeja derecha e izquierda.',
    steps: ['Fila de tiro en ala derecha con balones, fila de rebote en ala izquierda.', 'Bandeja, el reboteador captura y pasa a la fila de tiro.', 'Cambiar de lado cada 2 minutos.'],
    keys: ['Paso correcto (derecha-izquierda-arriba)', 'Usar el tablero'],
  }),
  d('cal-pases-parejas', {
    name: 'Pases en parejas con desplazamiento', category: 'Calentamiento', level: 'Formativo', minPlayers: 2, duration: 6, intensity: 1, court: 'full',
    equipment: ['1 balón por pareja'], description: 'Parejas avanzan lateralmente pasándose el balón.',
    steps: ['Pase de pecho a la ida, pase picado a la vuelta.', 'Añadir pase con una mano (derecha/izquierda).'],
    keys: ['Dar un objetivo con las manos', 'Pasar y recibir en movimiento'],
  }),

  // ───── Manejo de balón
  d('bote-estatico', {
    name: 'Bote estacionario a dos balones', category: 'Manejo de balón', level: 'Formativo', minPlayers: 1, duration: 8, intensity: 1, court: 'any',
    equipment: ['2 balones por jugador'], description: 'Series de bote simultáneo y alterno para dominar ambas manos.',
    steps: ['30 s simultáneo alto, 30 s alterno bajo.', '30 s uno alto y otro bajo.', 'Cruces y entre piernas con un balón.'],
    keys: ['Mirada arriba', 'Botar con los dedos, no con la palma'],
  }),
  d('bote-zigzag', {
    name: 'Zig-zag con cambios de mano', category: 'Manejo de balón', level: 'Formativo', minPlayers: 1, duration: 10, intensity: 2, court: 'full',
    equipment: ['1 balón por jugador', '6–8 conos'], description: 'Recorrido en zig-zag entre conos cambiando de mano en cada uno.',
    steps: ['Cruce delante, por detrás, entre piernas y reverso según cono.', 'Última pasada con defensor pasivo.'],
    keys: ['Cambio de ritmo tras el cambio de mano', 'Proteger el balón con el cuerpo'],
  }),
  d('bote-tag', {
    name: 'Pilla-pilla con bote', category: 'Manejo de balón', level: 'Formativo', minPlayers: 6, duration: 6, intensity: 2, court: 'half',
    equipment: ['1 balón por jugador'], description: 'Todos botan dentro de media cancha; quien la liga intenta tocar a los demás sin perder su balón.',
    steps: ['Si pierdes el balón o te tocan, pasas a ligarla.', 'Variante: intentar robar balones ajenos.'],
    keys: ['Cabeza levantada', 'Proteger con el brazo libre'],
  }),
  d('bote-1v1-carril', {
    name: '1 vs 1 en carril', category: 'Manejo de balón', level: 'Intermedio', minPlayers: 2, duration: 10, intensity: 3, court: 'full',
    equipment: ['1 balón por pareja'], description: 'Atacante sube el balón en un carril estrecho (línea lateral a línea de tiro libre extendida) ante defensa activa.',
    steps: ['Defensor obliga a cambiar de dirección.', 'El atacante tiene 8 s para cruzar medio campo.'],
    keys: ['Cambios de ritmo y de dirección', 'Defensor con pies activos, sin faltas'],
  }),

  // ───── Tiro
  d('tiro-forma', {
    name: 'Mecánica de tiro cerca del aro', category: 'Tiro', level: 'Formativo', minPlayers: 1, duration: 8, intensity: 1, court: 'half',
    equipment: ['1 balón por jugador'], description: 'Tiros a una mano a 1–2 m del aro para fijar la mecánica.',
    steps: ['10 tiros solo con la mano de tiro.', 'Añadir mano guía.', 'Alejarse un paso cada 5 aciertos.'],
    keys: ['Codo bajo el balón', 'Mantener el follow-through'],
  }),
  d('tiro-5-puntos', {
    name: 'Tiro desde 5 posiciones', category: 'Tiro', level: 'Formativo', minPlayers: 2, duration: 10, intensity: 2, court: 'half',
    equipment: ['1 balón por pareja'], description: 'Tirador recorre esquina, ala, frontal, ala y esquina; compañero rebotea y pasa.',
    steps: ['5 tiros por posición, rotar.', 'Contar aciertos para competir.'],
    keys: ['Pies preparados antes de recibir', 'Recepción en posición de triple amenaza'],
  }),
  d('tiro-catch-shoot', {
    name: 'Catch & shoot tras corte', category: 'Tiro', level: 'Intermedio', minPlayers: 3, duration: 10, intensity: 2, court: 'half',
    equipment: ['2 balones'], description: 'El tirador sale de un bloqueo indirecto simulado (cono) y tira tras recibir.',
    steps: ['Pasador en el poste alto.', 'Tirador sale curl o flare según lectura.', 'Rotar cada 6 tiros.'],
    keys: ['Salir del bloqueo hombro con hombro', 'Mostrar manos'],
  }),
  d('tiro-bote-pullup', {
    name: 'Pull-up tras bote', category: 'Tiro', level: 'Intermedio', minPlayers: 1, duration: 8, intensity: 2, court: 'half',
    equipment: ['1 balón por jugador'], description: 'Desde el centro, uno o dos botes y tiro en suspensión de media distancia.',
    steps: ['Alternar dirección del ataque.', 'Añadir un cruce antes de tirar.'],
    keys: ['Frenar en dos tiempos', 'Subir en vertical'],
  }),
  d('tiro-competencia-minuto', {
    name: 'Minuto de triples', category: 'Tiro', level: 'Avanzado', minPlayers: 3, duration: 8, intensity: 3, court: 'half',
    equipment: ['2 balones por grupo'], description: 'Máximo de triples en 60 s moviéndose entre 5 posiciones con 2 reboteadores.',
    steps: ['Registrar marcas por jugador.', 'Repetir 2 rondas.'],
    keys: ['Mecánica bajo fatiga', 'Comunicación con reboteadores'],
  }),
  d('tiro-libre-presion', {
    name: 'Tiros libres bajo presión', category: 'Tiro', level: 'Formativo', minPlayers: 2, duration: 6, intensity: 1, court: 'half',
    equipment: ['1 balón por canasta'], description: 'Tiros libres en parejas tras un sprint corto; el fallo suma un castigo ligero.',
    steps: ['Sprint de ida y vuelta, 2 tiros libres.', 'El equipo suma aciertos hacia un objetivo.'],
    keys: ['Rutina fija previa al tiro', 'Respiración'],
  }),

  // ───── Pase
  d('pase-triangulo', {
    name: 'Triángulo de pases', category: 'Pase', level: 'Formativo', minPlayers: 3, duration: 8, intensity: 1, court: 'any',
    equipment: ['1 balón por grupo'], description: 'Tres jugadores en triángulo, pasar y seguir al pase.',
    steps: ['Pase de pecho, luego picado y por encima de la cabeza.', 'Añadir un defensor en el medio (rondo).'],
    keys: ['Fintar antes de pasar', 'Pase firme y al pecho'],
  }),
  d('pase-3-carriles', {
    name: '3 carriles (trenzas)', category: 'Pase', level: 'Intermedio', minPlayers: 3, duration: 10, intensity: 3, court: 'full',
    equipment: ['1 balón por trío'], description: 'Tres jugadores avanzan por carriles pasando sin botar, terminan con bandeja.',
    steps: ['El pasador corre por detrás del receptor.', 'Regreso con 2 vs 1.'],
    keys: ['Pase adelantado al compañero', 'Mantener separación entre carriles'],
  }),
  d('pase-rondo-4v2', {
    name: 'Rondo 4 vs 2', category: 'Pase', level: 'Intermedio', minPlayers: 6, duration: 8, intensity: 2, court: 'half',
    equipment: ['1 balón'], description: 'Cuatro atacantes en cuadrado mantienen el balón ante dos defensores, sin botar.',
    steps: ['10 pases seguidos = punto.', 'Quien pierde el balón pasa a defender.'],
    keys: ['Pivotar para crear líneas de pase', 'Pases rápidos y cortos'],
  }),

  // ───── Finalización
  d('fin-mikan', {
    name: 'Mikan drill', category: 'Finalización', level: 'Formativo', minPlayers: 1, duration: 6, intensity: 2, court: 'half',
    equipment: ['1 balón por canasta'], description: 'Ganchos alternos derecha-izquierda bajo el aro sin dejar caer el balón.',
    steps: ['Series de 30 s.', 'Variante: reverso y bandeja contraria.'],
    keys: ['Brazos arriba', 'Usar el tablero'],
  }),
  d('fin-contacto', {
    name: 'Finalización con contacto', category: 'Finalización', level: 'Intermedio', minPlayers: 2, duration: 8, intensity: 3, court: 'half',
    equipment: ['1 balón', 'escudo de contacto (opcional)'], description: 'El atacante penetra y el entrenador/compañero aplica contacto controlado.',
    steps: ['Bandeja, bandeja en reverso, euro step.', 'Terminar con dos pies.'],
    keys: ['Proteger el balón', 'Equilibrio tras el contacto'],
  }),
  d('fin-euro', {
    name: 'Euro step y floater', category: 'Finalización', level: 'Avanzado', minPlayers: 1, duration: 8, intensity: 2, court: 'half',
    equipment: ['1 balón', '2 conos'], description: 'Desde la línea de tres, penetración con euro step o floater ante cono "defensor".',
    steps: ['Alternar lados.', 'Añadir defensor pasivo que se coloca en el último momento.'],
    keys: ['Leer al defensor', 'Despegue suave en el floater'],
  }),

  // ───── Defensa
  d('def-desliz', {
    name: 'Desplazamientos defensivos', category: 'Defensa', level: 'Formativo', minPlayers: 1, duration: 8, intensity: 2, court: 'full',
    equipment: ['Conos'], description: 'Desplazamientos laterales y en zig-zag (paso de ataque, deslizamiento, carrera de recuperación).',
    steps: ['Zig-zag de lado a lado de la cancha.', 'Al silbato, cambio de dirección.'],
    keys: ['Pies sin cruzarse', 'Cadera baja y manos activas'],
  }),
  d('def-closeout', {
    name: 'Closeouts', category: 'Defensa', level: 'Intermedio', minPlayers: 2, duration: 8, intensity: 3, court: 'half',
    equipment: ['1 balón por pareja'], description: 'El defensor parte desde la pintura y cierra al tirador tras el pase.',
    steps: ['El atacante tira, penetra o pasa según el cierre.', 'Jugar el 1 vs 1 hasta finalizar.'],
    keys: ['Pasos cortos al llegar', 'Mano alta, no saltar'],
  }),
  d('def-shell', {
    name: 'Shell drill 4 vs 4', category: 'Defensa', level: 'Intermedio', minPlayers: 8, duration: 12, intensity: 2, court: 'half',
    equipment: ['1 balón'], description: 'Ataque estático pasa alrededor del perímetro; la defensa ajusta posición con cada pase (ayuda y negación).',
    steps: ['Fase 1: solo pases.', 'Fase 2: penetraciones y rotaciones.', 'Fase 3: juego libre.'],
    keys: ['Ver balón y hombre', 'Hablar: "ayuda", "balón", "tengo"'],
  }),
  d('def-pnr', {
    name: 'Defensa del pick & roll', category: 'Defensa', level: 'Avanzado', minPlayers: 4, duration: 12, intensity: 3, court: 'half',
    equipment: ['1 balón'], description: '2 vs 2 desde el ala con bloqueo directo; practicar show, drop, cambio o trap.',
    steps: ['El entrenador indica la cobertura antes de cada posesión.', 'Añadir un tercer atacante en la esquina.'],
    keys: ['Comunicación temprana del bloqueo', 'Recuperaciones rápidas'],
  }),

  // ───── Rebote
  d('reb-bloqueo', {
    name: 'Bloqueo de rebote (box-out)', category: 'Rebote', level: 'Formativo', minPlayers: 2, duration: 8, intensity: 2, court: 'half',
    equipment: ['1 balón'], description: 'En parejas, al tiro del entrenador el defensor bloquea y captura el rebote.',
    steps: ['Mantener el bloqueo 3 s antes de ir al balón.', 'Variar posiciones.'],
    keys: ['Contacto primero, balón después', 'Capturar con las dos manos'],
  }),
  d('reb-3v3-guerra', {
    name: 'Guerra de rebotes 3 vs 3', category: 'Rebote', level: 'Intermedio', minPlayers: 6, duration: 8, intensity: 3, court: 'half',
    equipment: ['1 balón'], description: 'El entrenador tira; rebote defensivo = punto, ofensivo = canasta directa.',
    steps: ['Partido a 5 puntos.', 'El equipo que pierde hace un sprint.'],
    keys: ['Agresividad', 'Seguir el tiro'],
  }),

  // ───── Transición
  d('tra-2v1', {
    name: '2 vs 1 continuo', category: 'Transición', level: 'Formativo', minPlayers: 6, duration: 10, intensity: 3, court: 'full',
    equipment: ['1 balón'], description: 'Dos atacantes contra un defensor; quien defiende y quien anota/recupera salen al otro lado.',
    steps: ['Sin bote si es posible.', 'Defensa que roba sale en contraataque.'],
    keys: ['Fijar al defensor', 'Carriles abiertos'],
  }),
  d('tra-3v2-2v1', {
    name: '3 vs 2 → 2 vs 1', category: 'Transición', level: 'Intermedio', minPlayers: 5, duration: 12, intensity: 3, court: 'full',
    equipment: ['1 balón'], description: 'Tres atacan a dos; el que tira y los dos defensores vuelven en 2 vs 1.',
    steps: ['Rotación continua de filas.', 'Contar puntos por equipo.'],
    keys: ['Defensa en tándem', 'Decisión rápida del base'],
  }),
  d('tra-balance', {
    name: 'Balance defensivo 5 vs 5', category: 'Transición', level: 'Avanzado', minPlayers: 10, duration: 12, intensity: 3, court: 'full',
    equipment: ['1 balón'], description: 'Tras tiro del ataque, el entrenador lanza un balón al otro lado y el equipo debe volver.',
    steps: ['Asignar quién va al rebote y quién retrocede.', 'Ventaja numérica variable.'],
    keys: ['Parar el balón primero', 'Proteger la pintura'],
  }),

  // ───── Juego reducido
  d('jr-3x3', {
    name: '3 x 3 a media cancha', category: 'Juego reducido', level: 'Formativo', minPlayers: 6, duration: 12, intensity: 3, court: 'half',
    equipment: ['1 balón'], description: 'Partido 3x3 con reglas FIBA simplificadas (reloj de 12 s, sacar tras el arco).',
    steps: ['Partido a 11 puntos o 7 min.', 'Ganador se queda.'],
    keys: ['Espaciado', 'Pasar y cortar'],
  }),
  d('jr-2v2-restriccion', {
    name: '2 vs 2 con restricciones', category: 'Juego reducido', level: 'Intermedio', minPlayers: 4, duration: 10, intensity: 3, court: 'half',
    equipment: ['1 balón'], description: 'Juego 2 vs 2 con condición (máx. 2 botes, o solo vale canasta tras pase).',
    steps: ['Cambiar la regla cada 3 min.', 'Ganador se queda.'],
    keys: ['Juego sin balón', 'Leer la ayuda'],
  }),
  d('jr-4v4-ventaja', {
    name: '4 vs 4 con ventaja (advantage)', category: 'Juego reducido', level: 'Avanzado', minPlayers: 8, duration: 12, intensity: 3, court: 'half',
    equipment: ['1 balón'], description: 'Empieza con un defensor fuera (4 vs 3) que entra al tocar la línea de fondo.',
    steps: ['Explotar la ventaja en <6 s.', 'Rotar el defensor que sale.'],
    keys: ['Atacar el desequilibrio', 'Ayudas y rotaciones'],
  }),

  // ───── Táctico
  d('tac-pnr', {
    name: 'Pick & roll con lecturas', category: 'Táctico', level: 'Intermedio', minPlayers: 4, duration: 12, intensity: 2, court: 'half',
    equipment: ['1 balón'], description: 'Base y pívot ejecutan bloqueo directo y leen la defensa: tirar, pasar al roll o al pop.',
    steps: ['Contra defensa pasiva, luego activa.', 'Añadir tiradores en esquinas.'],
    keys: ['Usar el bloqueo pegado', 'Pívot rueda hacia el aro mirando el balón'],
  }),
  d('tac-pasar-cortar', {
    name: 'Pasar y cortar (motion 5 abiertos)', category: 'Táctico', level: 'Formativo', minPlayers: 5, duration: 12, intensity: 2, court: 'half',
    equipment: ['1 balón'], description: 'Ataque 5 abiertos: tras cada pase, corte al aro y reemplazo de posiciones.',
    steps: ['Sin defensa 3 min.', 'Con defensa 5 vs 5 controlado.'],
    keys: ['Rellenar espacios', 'Cortes con cambio de ritmo'],
  }),
  d('tac-horns', {
    name: 'Sistema Horns', category: 'Táctico', level: 'Avanzado', minPlayers: 5, duration: 15, intensity: 2, court: 'half',
    equipment: ['1 balón'], description: 'Dos postes altos, dos esquinas y base. Opciones: pick & roll doble, flare o pase al poste alto.',
    steps: ['Montar la jugada en la pizarra.', 'Ejecutar sin defensa, luego 5 vs 5.'],
    keys: ['Tiempos de los bloqueos', 'Espaciado en las esquinas'],
  }),
  d('tac-saque', {
    name: 'Saques de fondo (BLOB)', category: 'Táctico', level: 'Intermedio', minPlayers: 5, duration: 10, intensity: 1, court: 'half',
    equipment: ['1 balón'], description: 'Practicar 2–3 saques de banda de fondo con señales.',
    steps: ['Caja (box) con bloqueos cruzados.', 'Línea (stack) con abrirse.'],
    keys: ['Señal clara', 'Opción segura de pase'],
  }),

  // ───── Físico
  d('fis-suicidios', {
    name: 'Suicidios con balón', category: 'Físico', level: 'Intermedio', minPlayers: 1, duration: 6, intensity: 3, court: 'full',
    equipment: ['1 balón por jugador'], description: 'Sprints a líneas progresivas botando el balón.',
    steps: ['3 series con 1 min de descanso.', 'Bandeja al final de cada serie.'],
    keys: ['Tocar la línea', 'Mantener el control del balón'],
  }),
  d('fis-saltos', {
    name: 'Pliometría básica', category: 'Físico', level: 'Intermedio', minPlayers: 1, duration: 8, intensity: 3, court: 'any',
    equipment: ['Conos o vallas bajas'], description: 'Saltos a dos pies, a un pie y laterales sobre conos.',
    steps: ['3 series de 8 por ejercicio.', 'Recuperación completa entre series.'],
    keys: ['Aterrizaje suave', 'Rodillas alineadas'],
  }),

  // ───── Vuelta a la calma
  d('calma-estiramientos', {
    name: 'Estiramientos y tiros libres', category: 'Vuelta a la calma', level: 'Formativo', minPlayers: 1, duration: 6, intensity: 1, court: 'any',
    equipment: [], description: 'Estiramientos estáticos y cierre con tiros libres en rotación.',
    steps: ['Isquiotibiales, cuádriceps, gemelos, cadera.', '2 tiros libres por jugador.'],
    keys: ['Respiración controlada', 'Charla final del entrenador'],
  }),
];
