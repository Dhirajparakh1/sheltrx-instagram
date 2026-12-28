# Drone show story (New Year 2027), made in code, no ElevenLabs credits
- show2.py: drone formations, skyline, stars. final.py: final picture (globe, fireworks, sea, confetti, phones, light on the crowd). snd.py: sound. text.py: the wish.
- crowd.py + human.py: 3D people rendered in Blender (pip install bpy), with one light group per light so fireworks can light them later.
- People: CC0 MakeHuman data from the npm package ara3d-data (only its data files are read; set the path AS in human.py). Remove the MakeHuman print from shirts (x_*.jpg textures).
- Order: text.py, crowd.py seq 0 406 fr 2 (about 35 min on 2 cores), final.py r 0 405 out.mp4, snd.py, then ffmpeg joins them.
