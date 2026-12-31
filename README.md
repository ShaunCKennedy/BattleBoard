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
