# BattleBoard
A 3D Turn Based Battle Board for online board games

This is a 3D game board for playing board games across the Internet. It uses Google Sheets to power the rendering. In a Google Sheet, it will look for JSON-style objects to describe what to draw.

Helper grids can be added with URL parameters. These can be:

xy=true
xz=true
yz=true

Other than that, everything is set in the browser as the program runs. Rendering is a little slow and has not been optimized. I still redraw everything every time anything changes on the board, because with so many possibilities there's no way to know which changes will be relevant and which won't.

A sample Toy Soldier Battle game template is set up here to try: https://docs.google.com/spreadsheets/d/1Ex7Ac9bIp2U3DZKGCnYmfDzmF1ymuCHzUezwzuo_6mw/tempalate/preview

Sample rules for the game can be found on my blog: https://shaunckennedy.wordpress.com/toy-soldiers-battle-rules/

Put one JSON description in a cell on the sheet the battle board points to. If the cell does not have valid JSON or it isn't one of these, then the battle board will skip it. So you can do your note-taking and such on the same sheet if you like. One note of caution if you decide to try this: the Google Sheets functions will sometimes fail to return data for fields where the function expects a number but finds text instead. Keeping all of your JSON objects in a single column labeled with a text heading can avoid this. If that isn't working, then move your notes to another sheet and put only JSON objects in the sheet you're using for the battle board.

string

- obj: 'string'
- sequence:[ [`<num>` `<num>` `<num>`?]]
  - Takes an array of x y z or x z coordinates and draws a string of thickness from the first to the second, second to third, etc.
- thickness: `<num>`
- color: `<color>`

ball

- obj: 'ball'
  - A round ball that doesn't have or need orientation information.
- scale: `<num>`
- texture: `<url>`
- pos: [`<num>` `<num>` `<num>`? ]
- tag: `<string>`

missile

- obj: 'missile'
- scale: `<num>`
- texture: `<url>`
- pos: [`<num>` `<num>` `<num>`? ]
- tag: `<string>`
- quaternion: [`<num>` `<num>` `<num>` `<num>`]
  - forward: 'x' or 'y' or 'z' or negatives of each.
  - Which direction to point the nose of the missile when the quaternion is 1 0 0 0
  - These will just be cones. No fins or anything to identify anything other than where they point.

shuttle

- obj: blank 
  - This will be the default type.
  - You can basically play any game with just these if you're not ready to build better models. 
  - These will be a cone with a bubble "cockpit" that helps identify the way it points and which is its top.
- pos: [`<num>` `<num>` `<num>`? ]
- quaternion: [`<num>` `<num>` `<num>` `<num>`]
- scale: `<num>`
- texture: `<url>`
- tag: `<string>`
  - forward-up: any combination of 'x' 'y' or 'z' or the negatives thereof then a space and either of the remaining two or negatives thereof. 
  - So 'x  -y' or '-y  -z' or 'z x' are all valid. 
  - 'x  -x' and 'y y' are not.
  - The first indicates where the point of the marker goes on the unrotated model. Forward direction. 
  - The second tells where the cockpit goes. Upward direction.

density

- obj: 'density'
- pos: [`<num>` `<num>` `<num>`? ]
- scale: `<num>`
  - The diameter in which all the dots appear.
- color: `<color>`
- tag: `<string>`
- density: `<num>`
  - Makes random dots
  - Indicates an asteroid field or gas cloud or something.
  - The density number is the number of dots to draw. (Times some constant: say 10)

obj

- obj: `<url>`
  - If obj is a URL, then it does this.
  - The URL is a Google Sheet that has the OBJ information to draw the item.
- tag: `<string>`
  - The name of the item. Doesn't have to be unique. You can just call all the missiles "missile" or whatever, but important items should be unique enough to identify.
- scale: `<num>`
- texture: `<url>`
  - This is the URL of a Google Sheet that has SVG information to paint onto the item.
- pos: [`<num>` `<num>` `<num>`? ]
- quaternion: [`<num>` `<num>` `<num>` `<num>`]

If you copy and paste three numbers from your spreadsheet into the camera location, the camera will look down on that location and center its rotation there.

The system uses Sheets for everything. When you point to a sheet for a model, it is the text out of an OBJ 3D model file. When you point to a texture, it is the text of an SVG file that will map to the skin of the OBJ file.

obj2svg.html was an accident. I know that normally SVGs are not used to make textures, but I did a Google search to see if any existed. The helpful search AI asked for more information, and I told it what I had, and it said something like, "No, nothing like that exists, but you could make one. It would look just like this:" and spit out obj2svg.html

obj2svg.html seems to work, and I have found it very helpful. Let your own conscience be your guide on what you do with it. It's going to be a while before I get around to making something different. (Better?) And if you don't care, I'm not going to make you write one when I know that one already exists. But if you've got any hesitation about using a simple HTML JavaScript made by an overly helpful and eager to please AI chat bot, I'm not going to pretend that you are wrong.
