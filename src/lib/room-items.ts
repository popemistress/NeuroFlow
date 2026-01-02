
export const roomItems = {
  foyer: [
    "Doormat", "Coat rack", "Mail", "Keys", "Shoe rack", "Umbrella", "Mirror", "Console (table)", "Artwork", "Rug", "Stairs"
  ],
  livingroom: [
    "Couch", "Sofa", "Armchair", "Loveseat", "Coffee table", "Side table", "Television", "Remote control", "Bookshelf", "Bookcase", "Book", "Magazine", "Artwork", "Painting", "Frame (photo)", "Lamp", "Floor lamp", "Rug", "Carpet", "Curtain", "Blind", "Cushion", "Pillow", "Blanket", "Fireplace", "Firewood", "Ashtray", "Vase", "Figurine", "Speaker", "Vinyl (record)", "Game (board, video)", "Console (game)", "Ottoman"
  ],
  kitchen: [
    "Stove", "Oven", "Range (stove)", "Burner (stove)", "Microwave", "Refrigerator", "Fridge", "Freezer", "Dishwasher", "Sink", "Faucet", "Tap (faucet)", "Countertop", "Island (kitchen)", "Cabinet", "Drawer", "Pantry", "Coffee maker", "Blender", "Toaster", "Kettle", "Electric kettle", "Crockpot", "Food processor", "Mixer", "Cutting board", "Knife", "Fork", "Spoon", "Spatula", "Whisk", "Colander", "Funnel", "Pot", "Pan", "Frying pan", "Bowl", "Plate", "Glass (cup)", "Mug", "Wine glass", "Utensil", "Cookbook", "Apron", "Dish towel", "Sponge", "Soap", "Detergent", "Trash can", "Wastebasket", "Bin", "Paper towel", "Foil", "Ziploc bag", "Canister", "Breadbox", "Butter dish", "Salt shaker", "Banana hanger", "Dish rack", "Egg beater", "Egg timer", "Sandwich maker"
  ],
  diningroom: [
    "Table", "Dining table", "Chair", "Dining chair", "Tablecloth", "Napkin", "Candle", "Candleholder", "Chandelier", "Artwork", "Sideboard", "Bureau", "Cabinet", "Vase", "Fruit bowl", "Place mat", "Coaster"
  ],
  study: [
    "Desk", "Chair", "Desk lamp", "Computer", "Laptop", "Keyboard", "Mouse (computer)", "Monitor", "Printer", "Bookshelf", "Bookcase", "Book", "Notebook", "Notepad", "Pen", "Pencil", "Eraser", "Paperclip", "File cabinet", "Globe", "Calendar", "Corkboard", "Diary", "Envelope", "Letter opener", "Papers", "Safe"
  ],
  bathroom: [ // This covers Powder Room and Main Bathroom
    "Toilet", "Sink", "Faucet", "Tap (faucet)", "Mirror", "Cabinet", "Medicine cabinet", "Shower", "Bathtub", "Towel", "Hand towel", "Bath mat", "Rug", "Soap", "Toothbrush", "Toothpaste", "Lotion", "Perfume", "Hairbrush", "Hairdryer", "Razor", "Hamper", "Wastebasket", "Bin", "Scale", "Plunger"
  ],
  bedroom: [ // This covers Master, Guest, and Kids' Bedroom
    "Bed", "Bedframe", "Mattress", "Bedsheet", "Pillow", "Duvet", "Quilt", "Bedspread", "Blanket", "Nightstand", "Bedside-table", "Lamp", "Alarm clock", "Dresser", "Chest (of drawers)", "Wardrobe", "Closet", "Hanger", "Armchair", "Bench", "Jewelry box", "Watch", "Artwork", "Curtain", "Rug", "Stuffed animal", "Toy", "Bunk bed", "Cradle", "Playpen"
  ],
  hallway: [
    "Rug", "Runner", "Artwork", "Frame (photo)", "Mirror", "Console (table)", "Lamp", "Stairs", "Banister", "Coat rack"
  ],
  stairs: [
    "Banister", "Railing", "Carpet", "Stair tread", "Artwork"
  ],
  garage_outdoor: [
    "Carport", "Garage", "Garden", "Yard", "Fence", "Gate", "Lawn mower", "Leaf blower", "Hose", "Sprinkler", "Grill", "Pool (backyard)", "Swing", "Awning", "Parasol", "Bench", "Bush (yard)"
  ]
};

// Items that can logically appear in almost any room
export const genericItems: string[] = [
  "Artwork", "Window", "Door", "Floor", "Wall", "Ceiling", "Light fixture", "Outlet", "Switch", "Light switch", "Rug", "Carpet", "Blind", "Curtain", "Frame (photo, window)", "Vase", "Plant", "Bin", "Wastebasket", "Heater", "Vent"
];
