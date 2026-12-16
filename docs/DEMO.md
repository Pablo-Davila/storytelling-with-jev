# Demo Planning

The stories behind the site's videos, and how to type them.

- **Pause** means stop typing until the scene redraws. Without pressing Enter, the page stays the same page.
- **Enter, wait** means press Enter to keep the page and start the next one, then let the scene finish playing.
- Open the panel (the bug button, top right) to show what Jev decided while it plays.

Each page uses only motions its models have. Try a page before recording it.

## On the landing and results pages ("See it draw")

### fig. 1 A story over five pages (`assets/videos/demo1.mp4`)

1. `Elsa walks in the snowy mountains` Pause. Then edit it to `Elsa and Anna walk in the snowy mountains`. Enter, wait.
2. `Elsa kicks Anna.` Enter, wait.
3. `Elsa casts a spell, an ice castle appears.` Enter, wait.
4. `Next day, Anna talks in the classroom.` Enter, wait: the lecture hall.
5. `Elsa walks up to her and gives her a hug.` Enter, wait.

### fig. 2 Change your mind as you write (`assets/videos/demo2.mp4`)

1. `A king dances.` Pause. Edit it to dance in the desert, then in the snow, then to a backflip in the snow, then to `A king, a girl, and Elsa do a backflip in the snow`, pausing after each. Enter, wait.
2. `There are two horses running.` Pause. Add `3 more join them.` Pause. Enter, wait.
3. `Elsa casts a spell in the forest, a snowman appears.` Enter, wait.

## The main features (results page, `assets/videos/results/`)

### 1. Redrawn at every pause (`live-redraw.mp4`)

One page, no Enter:

1. `A pirate ship sails on the sea.` Pause.
2. Edit it to `A pirate ship sails on the stormy sea.` Pause: rain and waves.
3. Continue: ` The storm stops and the sun comes out.` Pause.

### 2. One sentence, several steps (`steps.mp4`)

1. `A girl sits on a chair in a field and picks up an apple.` Enter, wait: she sits, stands up, walks over and picks it up.

### 3. A whole scene in one page (`one-page.mp4`)

1. `A dinosaur is chasing a man in the desert. They stop. They start again.` Enter, wait.

### 4. A story that remembers (`memory.mp4`)

1. `A king gives a lecture in the lecture hall.` Enter, wait.
2. `A girl walks up to him.` Enter, wait.
3. `They dance.` Enter, wait: the king and the girl, still in the lecture hall.

### 5. Counting (`counting.mp4`)

1. `There are 4 butterflies. 2 more joined them. 3 left.` Enter, wait: three are left.

## Encoding

Cut each recording to its demo and encode it for the web, as the others are (1280 wide, 30 fps, no sound):

```
ffmpeg -nostdin -ss 0:20 -to 0:58 -i recording.mov -vf "scale=1280:-2,fps=30" \
  -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -an -movflags +faststart out.mp4
```

Take a still from a moment that shows the result as its poster (`ffmpeg -ss 19 -i out.mp4 -frames:v 1 -q:v 4 out.jpg`).
