
import { Home, Library, VenetianMask, School, Puzzle, ShoppingCart } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { roomItems } from './room-items';

export type PalaceTemplate = {
  type: string;
  name: string;
  icon: LucideIcon;
  stations: {
    title: string;
    description: string;
    anchorIdea: string;
  }[];
};

const fixedHomeStations = [
  'Foyer', 'Living Room', 'Kitchen', 'Dining Room', 'Study', 'Powder Room',
  'Master Bedroom', 'Guest Bedroom', 'Kids\' Bedroom', 'Main Bathroom',
  'Hallway (Ground Floor)', 'Upper Hallway', 'Stairs'
];

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

const senseIntro = {
    sight: "Your eyes land on a {item}, its {property} catching the light.",
    sound: "You hear the faint {sound} of a {item} nearby.",
    touch: "You reach out and touch the {item}, feeling its {texture} surface.",
    smell: "The air has a distinct smell of {smell} coming from the {item}.",
};

const itemProperties = {
    sight: ['gleaming finish', 'dull color', 'intricate pattern', 'sharp edges'],
    sound: ['hum', 'buzz', 'click', 'rustle'],
    touch: ['cool', 'warm', 'rough', 'smooth'],
    smell: ['dust', 'polish', 'fresh linen', 'old paper'],
};


function getItemsForRoom(roomTitle: string): string[] {
    const roomKey = roomTitle.toLowerCase().replace(/ \(.+\)/, '').replace(/ /g, '');
    let specificItems: string[] = [];

    if (roomKey in roomItems) {
        specificItems = roomItems[roomKey as keyof typeof roomItems];
    } else if (roomKey === 'masterbedroom' || roomKey === 'guestbedroom' || roomKey === 'kids\'bedroom') {
        specificItems = roomItems.bedroom;
    } else if (roomKey === 'mainbathroom' || roomKey === 'powderroom') {
        specificItems = roomItems.bathroom;
    } else if (roomKey === 'hallway(groundfloor)' || roomKey === 'upperhallway') {
        specificItems = roomItems.hallway;
    }

    // No generic items for now to keep it more specific
    return shuffleArray([...specificItems]);
}

function generateVividDescription(roomTitle: string): { description: string, anchorIdea: string } {
    const allItemsForRoom = getItemsForRoom(roomTitle);
    const numItemsInRoom = Math.floor(Math.random() * (17 - 9 + 1)) + 9;
    const selectedItems = allItemsForRoom.slice(0, numItemsInRoom);

    if (selectedItems.length === 0) {
      return {
        description: `This area, the ${roomTitle}, is currently empty.`,
        anchorIdea: `Focus on the emptiness of the ${roomTitle} and the potential it holds.`
      }
    }
    
    // Shuffle items to randomize which ones get sensory details
    const shuffledItems = shuffleArray(selectedItems);
    const itemsWithSenses = shuffledItems.slice(0, 2); // Pick 2 items for sensory details
    const plainItems = shuffledItems.slice(2);

    let description = `Entering the ${roomTitle}, you see a few things: ${plainItems.map(item => `a ${item.toLowerCase()}`).join(', ')}. `;
    
    const sensesToUse = shuffleArray(Object.keys(senseIntro) as (keyof typeof senseIntro)[]);

    itemsWithSenses.forEach((item, index) => {
        if (index < sensesToUse.length) {
            const sense = sensesToUse[index];
            const propertyKey = sense as keyof typeof itemProperties;
            let phrase = senseIntro[sense];
            phrase = phrase.replace('{item}', item.toLowerCase())
                           .replace('{property}', itemProperties[propertyKey][Math.floor(Math.random() * itemProperties[propertyKey].length)])
                           .replace('{sound}', itemProperties[propertyKey][Math.floor(Math.random() * itemProperties[propertyKey].length)])
                           .replace('{texture}', itemProperties[propertyKey][Math.floor(Math.random() * itemProperties[propertyKey].length)])
                           .replace('{smell}', itemProperties[propertyKey][Math.floor(Math.random() * itemProperties[propertyKey].length)]);
            description += phrase + ' ';
        }
    });

    const primaryAnchor = shuffledItems[0] || 'the main feature';
    const secondaryAnchor = shuffledItems[1] || 'a secondary object';

    const anchorIdea = `The primary anchor is the ${primaryAnchor.toLowerCase()}. Use its sensory details to lock in your main memory. The ${secondaryAnchor.toLowerCase()} can serve as a sub-anchor for related details.`;

    return { description: description.trim(), anchorIdea };
}

function generateRandomHomePalace(id: number): PalaceTemplate {
    const stations = fixedHomeStations.map((roomTitle, index) => {
        const { description, anchorIdea } = generateVividDescription(roomTitle);
        return {
            title: `${index + 1}. ${roomTitle}`,
            description: description.trim(),
            anchorIdea: anchorIdea
        };
    });

    return {
        type: 'Home',
        name: `The House of Memories #${id}`,
        icon: Home,
        stations: stations,
    };
}

export const homePalaceTemplates: PalaceTemplate[] = Array.from({ length: 50 }, (_, i) => generateRandomHomePalace(i + 1));

export const palaceTemplates: PalaceTemplate[] = [
  {
    type: 'Home',
    name: 'The House of Memories',
    icon: Home,
    stations: homePalaceTemplates[0].stations
  },
  {
    type: 'School',
    name: 'The Academic Hall',
    icon: School,
    stations: [
      {
        title: 'Main Entrance & Lockers',
        description: 'The loud slam of a locker door echoes in the hallway. You smell floor wax and hear the shrill ring of the school bell.',
        anchorIdea: 'The starting point of a subject. Lockers can hold foundational concepts that you\'ll need throughout the "day".'
      },
      {
        title: 'Principal\'s Office',
        description: 'A large, imposing wooden desk with a high-backed chair. Diplomas line the walls. The air is quiet and serious.',
        anchorIdea: 'Store rules, laws, core principles, or the main authoritative figures of a topic here.'
      },
      {
        title: 'Science Lab',
        description: 'The hiss of a Bunsen burner and the faint, sharp smell of chemicals. Beakers bubble on black-topped lab stations.',
        anchorIdea: 'Ideal for formulas, scientific processes, experimental data, or cause-and-effect relationships.'
      },
      {
        title: 'Library',
        description: 'A vast, silent room with the comforting smell of old books. Sunlight streams through large windows, illuminating dust in the air.',
        anchorIdea: 'A place for deep knowledge, research, literature, quotes, or detailed textual information.'
      },
      {
        title: 'Gymnasium',
        description: 'The squeak of sneakers on the polished wood floor, the echo of a bouncing basketball. The room feels immense and full of energy.',
        anchorIdea: 'Use this for actions, verbs, dynamic concepts, or information related to physical processes and competition.'
      },
      {
        title: 'Cafeteria',
        description: 'The loud hum of hundreds of conversations. Different food stations offer various smells, from pizza to salad.',
        anchorIdea: 'Perfect for categorizing information. Each food station can represent a different category or group.'
      },
      {
        title: 'Art Classroom',
        description: 'A chaotic, colorful room smelling of paint, clay, and turpentine. Canvases on easels show works in progress.',
        anchorIdea: 'For creative ideas, visual concepts, design principles, or anything requiring imagination.'
      },
      {
        title: 'Auditorium Stage',
        description: 'You stand under a hot spotlight, looking out at a sea of empty seats. The heavy velvet curtain smells dusty.',
        anchorIdea: 'Store presentations, key speeches, arguments, or performance-related information. The stage is for the main points.'
      }
    ]
  },
  {
    type: 'Museum',
    name: 'The Modern Museum',
    icon: VenetianMask,
    stations: [
      {
        title: 'Grand Atrium',
        description: 'A vast, open space with a soaring glass ceiling. Your voice echoes slightly. A massive, abstract sculpture dominates the center.',
        anchorIdea: 'The central theme or thesis statement of your subject. The sculpture represents the core idea.'
      },
      {
        title: 'Ancient History Exhibit',
        description: 'Dimly lit rooms with priceless artifacts in glass cases. The air is still and cool, with the faint, earthy smell of pottery.',
        anchorIdea: 'Store foundational principles, historical context, or the origins of an idea here.'
      },
      {
        title: 'Renaissance Art Gallery',
        description: 'Ornate, gilded frames on deep red walls. The smell of oil paint and varnish hangs in the air. Light from a skylight illuminates the masterpieces.',
        anchorIdea: 'Ideal for complex, multi-faceted topics. Each painting can hold a different detailed component.'
      },
      {
        title: 'Interactive Science Exhibit',
        description: 'A room filled with the sounds of whirring gears, clicking buttons, and children\'s laughter. Bright, colorful displays invite you to touch and play.',
        anchorIdea: 'Use this for processes, cause-and-effect relationships, or any hands-on, practical knowledge.'
      },
      {
        title: 'Dinosaur Hall',
        description: 'The cavernous hall is dominated by the colossal skeleton of a T-Rex. The sheer scale is breathtaking.',
        anchorIdea: 'Store your biggest, most important ideas here. The size of the dinosaurs makes the memories "larger than life".'
      },
      {
        title: 'Museum Cafe',
        description: 'The rich aroma of brewing coffee and pastries. The clink of ceramic cups and quiet chatter provides a gentle background noise.',
        anchorIdea: 'A place to take a break and review information. Link related but less critical details here.'
      },
      {
        title: 'Modern Art Wing',
        description: 'Stark white walls, minimalist sculptures, and abstract paintings that challenge your perception. The space is silent and intense.',
        anchorIdea: 'For abstract concepts, paradoxes, or information that requires looking at things from a different perspective.'
      }
    ]
  },
  {
    type: 'Shopping Mall',
    name: 'The Grand Mall',
    icon: ShoppingCart,
    stations: [
      {
        title: 'Main Entrance',
        description: 'Glass doors slide open. You smell popcorn from a nearby stand and feel cool air conditioning.',
        anchorIdea: 'Use the entrance for your starting point (like the title or main theme of what you want to memorize).'
      },
      {
        title: 'Fountain in the Lobby',
        description: 'The sound of water splashing, coins glittering at the bottom. People toss coins, making wishes.',
        anchorIdea: 'Perfect for first major concept. Imagine dropping a coin into the fountain, attaching the memory to the sound of the splash.'
      },
      {
        title: 'Clothing Store',
        description: 'Bright lights, mannequins dressed in flashy outfits. You can smell leather from jackets and touch soft fabrics.',
        anchorIdea: 'Store detailed lists here—each mannequin can represent a sub-point.'
      },
      {
        title: 'Food Court',
        description: 'The smell of pizza, sizzling burgers, and sweet cinnamon rolls hits you all at once. Each restaurant kiosk can be a separate “file cabinet”.',
        anchorIdea: 'Use sensory overload here to store important categories you need to recall.'
      },
      {
        title: 'Electronics Store',
        description: 'Neon signs, buzzing gadgets, TV screens playing trailers. Phones vibrate in your hand, keyboards click under your fingers.',
        anchorIdea: 'Perfect spot for numbers, codes, or technical details.'
      },
      {
        title: 'Bookstore',
        description: 'The quiet smell of paper and ink. Rows of shelves, comfortable chairs, soft background music.',
        anchorIdea: 'Store abstract concepts or quotes. Imagine pulling a book that opens to your memory item.'
      },
      {
        title: 'Movie Theater',
        description: 'Posters on the walls, the buttery smell of popcorn, muffled soundtracks leaking from behind the doors.',
        anchorIdea: 'Use each screening room for stories, processes, or step-by-step sequences.'
      },
      {
        title: 'Arcade',
        description: 'The electronic beeping of pinball machines, neon lights flashing, joystick clicks.',
        anchorIdea: 'Great for fun or hard-to-remember details. Attach silly or exaggerated images to the arcade games.'
      },
      {
        title: 'Escalator / Elevator',
        description: 'Moving up or down with a hum. Your reflection flashes in chrome walls.',
        anchorIdea: 'Use movement here to store progressions in time or hierarchies.'
      },
      {
        title: 'Rooftop Parking Lot',
        description: 'Sunlight hits, cars lined in neat rows, distant city view.',
        anchorIdea: 'Final stop → store the conclusion, summary, or last key points.'
      }
    ]
  },
  {
    type: 'Library',
    name: 'The Grand Library',
    icon: Library,
    stations: [
      {
        title: 'Librarian\'s Front Desk',
        description: 'A massive, polished mahogany desk. The quiet stamping of books and the scent of old paper fills the air.',
        anchorIdea: 'The central hub for your topic. The librarian can be a guide, handing you the first piece of information.'
      },
      {
        title: 'Fiction Aisles',
        description: 'Endless rows of colorful book spines. The air is still, and your footsteps echo softly on the floor.',
        anchorIdea: 'Store stories, narratives, or character-based information here. Each genre section is a different theme.'
      },
      {
        title: 'Reading Nook with Armchair',
        description: 'A comfortable, worn leather armchair tucked away in a quiet corner. A single lamp casts a warm, golden glow.',
        anchorIdea: 'A place for deep, contemplative concepts or core principles that need quiet reflection to understand.'
      },
      {
        title: 'Microfiche Machine',
        description: 'The whir and click of the machine as you scroll through old newspapers. The screen glows with green text.',
        anchorIdea: 'Perfect for tiny details, historical data, or information that needs to be magnified to be understood.'
      },
      {
        title: 'Rare Books Room',
        description: 'A cold, climate-controlled room behind a heavy vault door. The smell of ancient leather and parchment is strong.',
        anchorIdea: 'Use this for your most valuable and critical information that must be preserved perfectly.'
      },
      {
        title: 'Computer Terminals',
        description: 'A row of computers with a low, constant hum. The rhythmic clicking of keyboards is the only sound.',
        anchorIdea: 'Store data, statistics, code, or any digital or technical information.'
      },
      {
        title: 'Children\'s Section',
        description: 'Brightly colored walls, small tables, and the sound of a storyteller reading aloud. The smell of crayons is in the air.',
        anchorIdea: 'Simplify complex topics by breaking them down into their most basic, child-like components here.'
      },
      {
        title: 'Grand Spiral Staircase',
        description: 'An ornate, wrought-iron staircase spiraling up to the next level. Your hand glides over the cool, smooth metal.',
        anchorIdea: 'Represents a journey of learning or a hierarchy of concepts, from foundational to advanced.'
      }
    ]
  },
  {
    type: 'Escape Room',
    name: 'The Enigma Chamber',
    icon: Puzzle,
    stations: [
      {
        title: 'The Locked Door',
        description: 'A heavy, imposing door with multiple complex locks. A digital timer next to it is counting down ominously.',
        anchorIdea: 'The main problem or question. The different locks can represent the various components of the problem to be solved.'
      },
      {
        title: 'The Bookshelf with a Hidden Switch',
        description: 'A dusty bookshelf filled with old books. One book feels different. Pulling it reveals a hidden switch with a satisfying click.',
        anchorIdea: 'For storing hidden details, secret knowledge, or the key insight that unlocks the next stage of understanding.'
      },
      {
        title: 'The Cryptex Puzzle',
        description: 'A cylindrical device with rotating rings of letters. You need to align them to spell a specific word to open it.',
        anchorIdea: 'Ideal for acronyms, passwords, key terms, or any information that is a sequence of letters or steps.'
      },
      {
        title: 'The Laser Grid',
        description: 'A web of glowing red laser beams crisscrosses the room. You must navigate through them without touching a beam.',
        anchorIdea: 'Use this for processes that require a precise sequence of actions. One wrong move (step) and the alarm (failure) sounds.'
      },
      {
        title: 'The Wall Safe Behind a Painting',
        description: 'A seemingly ordinary painting swings away from the wall to reveal a combination safe. You hear the solid clicks as you turn the dial.',
        anchorIdea: 'A secure place for the ultimate answer, conclusion, or the most valuable piece of information.'
      },
      {
        title: 'The Chessboard Puzzle',
        description: 'A chessboard is set up mid-game. Moving a specific piece to the correct square is the only way to reveal the next clue.',
        anchorIdea: 'For strategic information, moves and counter-moves, or cause-and-effect scenarios where one action leads to a specific result.'
      },
      {
        title: 'The pressure-sensitive floor',
        description: 'A tiled floor where only certain tiles are safe to step on. An inscription on the wall gives a riddle to the correct path.',
        anchorIdea: 'Perfect for decision trees or flowcharts where choosing the right path is critical. Each tile is a choice.'
      }
    ]
  }
];
