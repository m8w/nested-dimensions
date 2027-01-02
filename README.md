# Nested Dimensions

Live visuals in 3D space: flame-fractal streams and MilkDrop (Butterchurn) layers become screens floating through three dimensions, moved by MilkDrop-style equations, audio and MIDI. Feedback planes nest the scene inside itself. Runs in any modern browser, phones included, built on three.js and WebGL2.

By xik6 (William Victor Newbold).

**Open it:** https://m8w.github.io/nested-dimensions/

## What it does

- **Four screens in one 3D scene.** Two MilkDrop planes run real presets through Butterchurn. The Stream plane takes video (your fractal stream, a camera or a file) and shows a Julia-set fractal until one is connected. The Nested plane shows the previous frame, so the whole scene repeats inside itself, frame within frame.
- **Solids (v0.3).** Each screen can become a box, a cube or a sphere with its picture on every face. The solid's proportions come from the picture's, and the picture's brightness raises its surface.
- **Video background (v0.3).** The dark space behind the solids fills with William Victor Newbold's videos from archive.org, crossfading nonstop. It can also play your own videos or a generated nebula.
- **Nonstop audio (v0.2).** Archive radio plays the xik6 catalog from archive.org at random, crossfaded, on up to four lanes at once. It also plays your own files, shuffled, or follows a live input that reconnects by itself.
- **Control panel and multiple windows (v0.4).** Run several visuals windows at once, each with its own scene, audio and background, and edit any of them from one control panel, even one that's fullscreen.
- **Dimensions (v0.5).** Complex time turns every equation's clock forward, backward or into imaginary time. Four new pictures can go on any plane: a deep dive through the 4D Julia–Mandelbrot object, the Lorenz system in complex time, a complex flow field, and an oscilloscope of four complex variables w, x, y, z.
- **Auto dimensions (v0.8).** Every operator in Dimensions changes by itself, each on its own timer: the time compass glides between its four directions, each plane mixes in new pictures from its menu, and the fractal, flow field and oscilloscope pick new settings.
- **Complex warp (v0.9).** Any live picture, the Stream by default, bent through a complex map: z², exp z, 1/z, sin z, or log z, which rolls it into an endless spiral tunnel. The time compass spins it, breathes it and flies down the tunnel.
- **Added presets (v0.15).** The MilkDrop planes also draw from [`presets-extra.js`](presets-extra.js), starting with *prismatic kifs bloom* by esapism.
- **Klein bottles (v0.11).** Any solid can become a Klein bottle with its MilkDrop picture, or the Stream, wrapped seamlessly round it. The screen rolls into a tube, rings round and passes through itself. One switch turns every solid into a bottle, and the new **klein** scene shows them off.
- **Video sound (v0.14).** The background videos play with their sound, at their own level, from the window or the control panel. It crossfades with the picture and can move the visuals and meters with the radio.
- **Hyper forms (v0.13).** Four new forms join the morph: a supersphere, a Riemann sphere with a Möbius flow, the hypersphere's Clifford torus turning in 4D, and a twistor (Hopf) torus. Eigenvalues drive them: the Möbius map's set how its picture streams and twists, and the 4D rotation's are its two spins. The new **hyper** scene shows them.
- **Morphing solids (v0.12).** The solids bend from one form to another: cube, sphere, torus, tetrahedron and Klein bottle. Each one starts as a cube, goes through the forms in that order, then changes at random on its own timer. The **Solids** switch picks boxes, Klein bottles or morphing for every solid, and the new **morph** scene shows it off.
- **Covered windows keep running (v0.10).** Chrome stops drawing a window that other windows cover, so OBS window capture froze any Nested Dimensions window that wasn't in front. The Mac launcher now switches that off more thoroughly, and a window that did pause says so, in the window and in the control panel.
- **Mac launcher (v0.3).** Double-click to open it in its own browser, with sound that starts by itself and windows that reopen if they close.
- **Equations.** The camera and each plane run a small MilkDrop-flavoured program every frame that sets position, rotation, scale, opacity and glow from time, audio, tracks and MIDI. Edit them live in the page.
- **Trails.** MilkDrop-style feedback behind everything: each frame zooms, turns and fades the last one.
- **Ten scenes:** orbit, stack, tunnel, lissajous, klein, morph, hyper, and three for the add-ins, dimensions, oscilloscope and warp.
- **Video and MIDI:** video files anywhere; live video (OBS Virtual Camera, a webcam) and Web MIDI where the browser allows them.
- **Scene files.** A scene is plain JSON, so it can be saved, shared, generated and sequenced.

## Nonstop audio

Open **Sources** and pick one:

- **Archive radio** (the default). The page searches archive.org for the uploads of William Victor Newbold (about 580 audio items) and plays them at random, track after track. It favours tracks the device hasn't played yet and keeps that history between visits. Recordings longer than 20 minutes play an 8–14 minute stretch from a random point, so the 10-hour sessions turn up as excerpts. Type another creator name, or any archive.org search such as `collection:something`, into the Search box to play other uploads.
- **My files.** Add files, or a whole folder on a computer. They play shuffled, each once before any repeats. A folder added with **Add folder** is remembered in Chrome and Edge and loads again on every visit; files added one by one are forgotten on reload.
- **Live input.** Follows BlackHole or a mic for the visuals and never sends it to the speakers. If the device drops, the page reconnects within a few seconds. Once the browser has allowed the input, it reconnects by itself after a reload.

How it keeps going:

- **Crossfades.** Each lane loads its next track 40 seconds before the current one ends, then crossfades with an equal-power curve (0–12 s, default 6).
- **Lanes.** Up to four lanes play at once, each on its own random path, mixed through a compressor.
- **Recovery.** If a file won't load, the page tries the item's other archive.org servers, then moves on to another track. A track that stalls for 15 seconds is replaced. A slow or missing archive.org falls back to the last catalog list the page saved.
- **Background.** The audio runs on its own clock, so it keeps going in a background tab. On a phone the page keeps the screen awake while sound is playing, and lock-screen controls can pause or skip.
- **Starting.** Browsers hold sound back until the first tap or key press. If that happens, a **Start audio** button appears, and the first track has already loaded by then. On a dedicated broadcast machine, start Chrome with `--autoplay-policy=no-user-gesture-required` so it starts by itself.

Each MilkDrop plane changes preset by itself every 30 seconds, give or take 10 at random, on its own clock, so the two planes rarely change together. A new track can bring a change early on a plane that has shown its preset for at least 20 seconds, so changes never come closer than that. **N** changes both at once and restarts their clocks. The equations can follow the music through `track`, `trackpos`, `newtrack` and `lanes`.

## Auto scenes

The page changes scene by itself every minute, give or take 20 seconds at random, always to a different scene. Every scene change, automatic or by hand, glides over 3½ seconds: the camera, the solids, their shapes, the trails and the background ease from where they were into the new scene instead of jumping.

Turn it on or off with the **Auto scenes** button, the **A** key, or the **Auto scenes** switch on that window's card in the control panel, which also shows how long until the next change. Each window remembers its own setting. Picking a scene by hand starts a fresh interval.

On top of that, each MilkDrop plane changes preset every 30 seconds, give or take 10.

## Solids

Every screen is one mesh that morphs between three forms, with the picture wrapped on every face:

- `depth` 0 is a flat screen. Raise it and the screen deepens into a box; around 0.9 a 16:9 screen becomes roughly a cube.
- `round` 0 is a box and 1 is a sphere. Values in between give rounded boxes.
- `relief` raises the surface by the picture's own brightness: 0.1 is gentle, 0.5 is strong, and negative values carve in. A MilkDrop preset or a video becomes a moving landscape on the solid.

### Klein bottles (v0.11)

`klein` turns a solid into a Klein bottle: 0 is the solid above and 1 is the bottle. On the way, the screen rolls up into a tube along its height, the tube bends round into a ring along its width, and the ring passes through itself into the bottle, its neck going in through its own side and opening into its base. A Klein bottle has only one side, so the picture is on the surface inside and out.

The picture is mirrored twice each way across the surface, so it meets itself without a seam wherever the surface joins up. `relief` still raises the surface by the picture's brightness, and the bottle moves, turns and scales with the plane like any solid. Its size follows the picture's, as the box does.

- **Solids switch:** choose **Klein bottles** with the **Solids** button, the **L** key, or the Solids switch on the window's card in the control panel. Every solid except the nested screen becomes a bottle, over five seconds. Each window remembers its own setting.
- **The klein scene:** three bottles orbit the nested screen while the camera circles them. Each one unrolls into a screen now and then and rolls back up.
- **In your own equations:** set `klein` on any plane, for example `klein = 0.5 + 0.5*sin(time*0.1);`. The nested screen becomes a bottle too if you set it there.

### Morphing solids (v0.12)

Each solid can bend from one form to another, point by point, with its picture on it the whole way:

1. cube
2. sphere
3. torus: the sphere's poles push in and meet, opening the hole
4. tetrahedron, a solid of four triangles
5. Klein bottle
6. supersphere
7. Riemann sphere
8. hypersphere, seen through its Clifford torus
9. twistor torus

The last four come from v0.13 and are described below. When a solid starts morphing it is a cube. It goes through the forms in that order, holding each for 8 to 22 seconds, and bends from one to the next over four seconds. After the twistor torus it picks its next form at random, so it can go straight from a torus to a tetrahedron or from a Klein bottle back to a cube. Each solid keeps its own timer, so they rarely change together.

- **Solids switch:** the **Solids** button and the **L** key step through boxes, Klein bottles and morphing. The control panel has the same three choices on each window's card. Morphing reaches every solid except the nested screen.
- **The morph scene:** three morphing solids orbit the nested screen while the camera circles them.
- **In your own equations:** `morph = 1;` makes a plane morph by itself whatever the switch says. To steer it by hand, set `form`: 1 cube, 2 sphere, 3 torus, 4 tetrahedron, 5 Klein bottle, with values in between bending from one to the next. For example, `form = 1 + 4*(0.5 + 0.5*sin(time*0.05));` sweeps through all five. 0 leaves it off.

### Hyper forms (v0.13)

- **6 supersphere:** the surface |x|ⁿ + |y|ⁿ + |z|ⁿ = 1. Set `super` to n: 0.5 is a four-armed star, 1 an octahedron, 2 a sphere, and 6 or more nearly a cube. Left alone, n breathes between star and cube, and the bass pulls it toward the star.
- **7 Riemann sphere:** the sphere as the complex plane plus one point at infinity. The picture lies on it in rings and spokes, and a Möbius map moves it: the picture streams out of the map's zero, into its pole, and twists round them. The zero and pole are the map's two fixed points.
  - The map's two eigenvalues set the motion: `stretch` is the log of their ratio per second (how fast the picture streams) and `twist` is its angle per second (how fast it turns). Twist alone makes an elliptic map that only turns, stretch alone a hyperbolic one that only streams, and both a loxodromic one that spirals.
  - `zlon` and `zlat` place the zero and `plon` and `plat` the pole, as longitude and latitude in radians. Left alone, the two wander over the sphere, the bass speeds the stream and the mids the twist.
- **8 hypersphere:** the 3-sphere, the sphere in four dimensions. You see its Clifford torus, the surface that cuts it into two equal halves, brought into 3D by a perspective projection from four dimensions.
  - It rotates in two separate planes of 4D at once, and that rotation's eigenvalues are its two angles: `spin1` (the x–w plane) and `spin2` (the y–z plane), per second. The spin through w turns the torus inside out. When the two spins are equal, every point travels on a circle of a Hopf fibration.
- **9 twistor torus:** the Hopf map sends each circle of the hypersphere to one point of the Riemann sphere. Draw a wavy ring on the Riemann sphere, and the circles over it make this lumpy torus, a Hopf torus. Its twisted circles are the same picture as the Hopf fibration in Penrose's twistor geometry.
  - `wave` is the ring's height and `lobes` its number of bumps (a whole number). It turns in 4D with the same spins as the hypersphere.

All of these move on the equations' own clock, so the speed slider slows them and 0 stops them. The **hyper** scene sends its three solids back and forth through forms 6 to 9.

The width and height come from the source's proportions, so a 4:3 video makes a 4:3 solid. The solids are shaded by how they face the camera, so they read as volumes. The scenes use them: in **orbit** three solids breathe between screen, cube and sphere around the nested screen, in **tunnel** they tumble towards you, and in **lissajous** their surfaces rise with the mids. **stack** keeps flat layers.

## Video background

Open **Sources → Background**:

- **Archive video** (the default) plays William Victor Newbold's videos from archive.org (about 60 items) behind the solids. Each plays a 1–2½ minute stretch from a random point and crossfades into the next. Lighter files are chosen on phones. If a video won't load, the page tries the item's other servers and then moves on.
- **My videos** does the same with your own video files. Use **Video folder** to pick a folder of videos: Chrome and Edge remember it, and it loads again by itself every time the window opens or reloads. If Chrome asks again, press **Reconnect folders** (choosing "Allow on every visit" when Chrome offers it makes this automatic). Videos added one by one with **Add videos** are forgotten on reload. **Forget folders** clears the list. Each window remembers its own folders. If loading a remembered folder ever fails to finish, the next start waits for **Reconnect folders** instead of trying again by itself.
- **Short clips play once (v0.16).** With this on (the default), each of your own videos that's shorter than its 1–2½ minute turn plays through once and crossfades into the next random one. Turn it off to loop short clips the way earlier versions did.
- **Shader** is a slow generated nebula that swells with the bass. It also fills in while a video loads, or if archive.org can't be reached.
- **Off** leaves it black.

### Video sound (v0.14)

The background videos play with their own sound. Set it with the **sound** slider under Background, in the window or on its card in the control panel. 0% is silent, and that is where it starts, so nothing gets louder until you turn it up. Each window remembers its own level.

- **The crossfade:** the sound fades with the picture as one clip crossfades into the next.
- **The mix:** it goes out through the same compressor as the radio and then the window's **volume**, so a window at volume 0 stays silent. It plays with the radio, with live input, or on its own when audio is off.
- **Visuals hear it:** when this is on (the default), the videos' sound moves the visuals and the level meters along with the radio. Turn it off to hear the videos without them steering anything.
- **The first click:** a browser won't start a video with sound before the page has had a click, so until then the videos keep playing muted. If one is held back, the Background section says to click the page once. The Mac launcher lifts that rule, so there the sound starts by itself.

The background fills only what the 3D scene doesn't cover, so the solids stay solid. A little shows through their darkest parts, and it shows inside the nested frame. The Camera block can move it with `bg` (brightness, 1 = the level slider), `bgzoom`, `bgrot`, `bgx` and `bgy`; the scenes drift it against the camera for depth. Press **B** for the next clip.

## Control panel and multiple windows

Open **control.html** (the **Control panel** button or the **C** key in any visuals window, or the Mac launcher). It lists every Nested Dimensions window running in that browser and edits each one live:

- **Scene:** pick a scene, go to the next one, or load new MilkDrop presets. Set the speed.
- **Audio:** Archive radio, Files, Live input or Off. Skip, pause, volume and lanes. **Add audio files** sends files from the panel straight to that window.
- **Background:** Archive video, Videos, Shader or Off, the next clip, the level, the videos' sound and whether the visuals hear it, and adding videos.
- **Inputs:** camera on or off, connect MIDI.
- **Equations:** the full editor for the window you pick, with the same error messages as in the window.
- **Window:** **Show** brings it to the front, even out of a fullscreen Space. **Fill screen** makes it cover its display while it stays on the normal desktop. **Hide controls** hides its on-screen controls for a clean picture; **Hide controls in all windows** and **Show controls in all windows** at the top do every window at once. Windows opened from the panel start with their controls hidden, keep them hidden after a reload, and ignore clicks on the picture; press **H** in the window or **Show controls** in the panel to bring them back. **Reload** and **Close** do what they say.

**New visuals window** opens another one (`?w=2`, `?w=3` …). Each window keeps its own scene, sources, levels and equation edits, and its title is "Nested Dimensions 2" and so on, so OBS can capture each one separately. New windows start with their sound at 0%: they still react to their own radio, but only window 1 is heard until you turn one up.

For true macOS fullscreen, press Control-Command-F inside a visuals window. It moves to its own Space, and you keep editing it from the panel on your normal desktop.

The panel and the windows talk over a BroadcastChannel, so they need to be in the same browser on the same computer.

## Dimensions

Open **Dimensions** (or press **D**). These add-ins live in `addins.js`; if it can't load, everything else runs as before.

### Auto dimensions

Every operator below changes by itself, each on its own timer, about every 30 seconds give or take 10 (set it with **every**, from 10 s to 2 min; it always varies by a third either way). Each window does this on its own, so no two windows move together.

| operator | what changes |
|---|---|
| Time compass | glides over 6 s to one of its four directions (forward 0°, imaginary 90°, backward 180°, −90°) or to an angle between them. Real time stands still at ±90°, so it doesn't stay there long. |
| Plane sources | each of the four planes, on its own timer, picks from its menu: its own picture, one of the other layers (MilkDrop A, Stream, MilkDrop B, Nested) or the 4D dive, Lorenz, flow field, warp or beings picture. Its own picture comes up most often, and at most two planes show those add-in pictures at once, which keeps the frame rate up. The oscilloscope boxes are left out of the mix; you can still put them on a plane by hand. The plane fades out, changes and fades back in. |
| 4D fractal dive | morphs to another Julia c, and glides the slice, twist and dive speed |
| Lorenz window | glides to a new window |
| Flow field | switches to another of its four equations |
| Oscilloscope | switches system and glides the rate |

Turn it all on or off with **Auto dimensions** (or the **M** key), and switch single operators on or off with their buttons. Changing an operator by hand holds that one operator for a full interval before it moves on by itself. A scene that sets `src` or `theta` in its equations keeps its own choice, as before. Every window remembers its settings, and the control panel has the same switches on each window's card, with the next change and when it comes.

### Time compass

Every equation's clock runs along a direction in the complex time plane, t·e^(iθ):

- **0°** is ordinary forward time.
- **180°** runs every scene backward: `time` counts down, so every equation retraces its motion.
- **90°** is imaginary time. `time` stops, and `tim`, the imaginary part, moves instead.
- Anything in between is complex time, a blend of the two.

`time` is always the real part of the clock and `tim` the imaginary part, so an equation can use both. The slider sets θ, and the Camera block can steer it with `theta` (radians), for example `theta = (cc1*2 - 1)*pi;` to play it from a MIDI knob. The new pictures follow it too.

### Plane sources

Any picture can go on any plane. Pick one per plane in **Plane sources**, or set `src` in a plane block (the block wins):

| `src` | picture |
|---|---|
| 0 | the plane's own picture |
| 1 | 4D fractal dive |
| 2 | Lorenz in complex time |
| 3 | flow field |
| 4 | oscilloscope, all four variables |
| 5 – 8 | oscilloscope w, x, y or z alone |
| 9 – 12 | MilkDrop A, Stream, MilkDrop B or Nested, on another plane |
| 13 | complex warp |
| 14 | beings |

Pictures that no visible plane shows aren't drawn, and a MilkDrop plane that isn't on screen pauses.

### 4D fractal dive

z → z² + c, with both the starting point z₀ and c complex, is one object in four dimensions. Its slice at z₀ = 0 is the Mandelbrot set, and its slice at a fixed c is that c's Julia set.

- **Slice** turns the view through 4D: 0° is the c-plane (Mandelbrot), 90° the z₀-plane (Julia), and the angles between are slices that are neither.
- **Dive** zooms toward the boundary, in octaves per second. It picks a new point on the boundary every octave and a half, goes about 100 octaves deep (10^-30), then rises back out and starts again. Backward time zooms out, and imaginary time holds the depth.
- **Twist** turns the slice as imaginary time passes, so a turn of the time compass rotates the fractal through 4D.
- **c** chooses the Julia set: Spiral, Rabbit, Dendrite, Siegel disk, Swirl or San Marco. The Camera block can move it with `jcr` and `jci` while the dive is shallow.

The deep zoom uses perturbation with two reference orbits and rebasing. One orbit starts at the view's centre and one at the critical point 0. Whenever a pixel's orbit comes closer to 0 than to the reference, it restarts on the second orbit. The orbits are computed at 384-bit precision and the pixels in the GPU. Colouring is smooth (n + 1 − log₂ log |z|), counted from the lowest value in view so deep frames keep their colour.

### Lorenz in complex time

Each point is a complex time t, from 0 at the left edge along the time compass. The Lorenz system is solved from a point on its real attractor along the straight path from 0 to t, and the colour shows the phase of x(t). Where a path runs into a singularity the solution blows up, and the gold cuts behind each singularity show where. The singularities crowd together into a self-similar boundary, the mark of chaos that Tabor and Weiss found in 1981. The bright line is ordinary real time. **Window** sets how much complex time is shown.

### Flow field

Particles follow dz/dt = f(z) (iz, z² + 1, z³ − 1 or sin z) along the time compass. Gold dots are centres, green are sinks and red are sources. Turn θ and they trade places: the closed orbits of real time become spirals into a sink in imaginary time.

### Oscilloscope

Four complex variables, w, x, y and z, each drawn in its own complex plane:

- **Hénon–Heiles** in complex time: the two positions and two momenta of a star in a galaxy's potential, started a little off the real line. It is a true complex-time flow, so it eventually runs into a singularity. Then it starts again and `oblow` pulses.
- **Complex Lorenz** (Fowler, Gibbon and McGuinness, 1982): x and y complex, z real, a model of lasers and rotating fluids. The panels show x, y, z with the phase coupling, and x̄y.
- **Oscillator ring**: four coupled Stuart–Landau oscillators, like four lasers in a ring.

**Rate** sets the speed and **New start** restarts it. Equations read the four values as `owr owi oxr oxi oyr oyi ozr ozi`, each between −1 and 1. The scenes use them to move the solids.

### Complex warp

A live picture seen through a complex map. Each point w of the warp shows the picture at f(w), and the picture is mirror-tiled over the whole complex plane, so the map has something to show everywhere.

- **Map:** z² doubles every angle, so the picture folds twice round the centre. exp z wraps it round and round, shrinking to the left. 1/z turns it inside out, with infinity at the centre. sin z sets it in rows of saddles. **log z tunnel** rolls it into a spiral that runs forever inward and outward, with no seam.
- **Picture:** the Stream (your fractal stream or camera), either MilkDrop plane, or Nested, which feeds the whole scene back through the warp.
- **Amount** zooms the source within the map; on the log z tunnel it sets the number of arms.
- **Spin** is how fast the time compass turns the map. Real time spins it, imaginary time breathes it in and out, and backward time spins it the other way. On the log z tunnel, real time rotates it and imaginary time flies down it without end.
- **Grid** draws where the square grid of the picture lands, so the shape of the map shows.

Put it on any plane as source 13. A MilkDrop or the Stream's fractal that only the warp uses keeps running. The Camera block can steer it with `wsel`, `wamt`, `wspin` and `wgrid`.

### Beings (v0.17)

A living colony of six-dimensional beings, from `beings.js`. They feed, divide, mutate and die, and a plane shows their three-dimensional shadow. Put it on any plane as source 14. Nothing runs until a plane shows it.

- **Three kinds of time.** Some keep their own clock, which runs only as fast as they feed and meet others (after Rovelli). Some share a real present, and their choices slowly rewrite the law of who feeds best where (after Smolin). Some never move: they are in one remembered moment, then in another (after Barbour). Choose all three together, one of the first two for everyone, or **Every moment**, which stops the colony and lays out the moments it has lived.
- **Memory.** Each being remembers how rich each food was and which way it was going, and steers by what it expects.
- **Five forms.** A hungry being closes one loop of its body and can come out as another form. The forms and the four changes between them follow [Aspinwall, Greene and Morrison (1993)](https://arxiv.org/abs/hep-th/9301043).
- **The music feeds them.** More bass means more food and a bigger colony. In silence there is still enough to live on.
- **Time compass.** Near ±90°, where real time stops, they stop too and every moment shows at once. In backward time they live on forward.
- **Dimensions** closes the world down from six to three. **New life** starts another colony.
- **Famines (v0.19).** Rings closing in are an omen, and about twelve seconds later the food nearly goes. One omen in five is false. Watchers notice first and call to those near them, and only living through a famine teaches a being what an omen means. Turn famines off with the button.
- **Work (v0.19).** Every being is born able to do anything a little and gets better at what it does, so each becomes a gatherer, watcher, storer or carer in its own life. A solid core (a thicker tube in 3D) is stored food, a spreading ring is a warning, and a dashed line is one being feeding another.
- **3D beings (v0.18).** Turn this on, here or in the control panel, and the same colony leaves the picture: each body is a solid tube in the scene, passing in front of, behind and through the planes, and leaving the scene's trails. **3D size** spreads them out. It works with or without source 14, and it is off until you turn it on. The bodies are drawn by `bodies3d.js`, which the "Many-timed colony" page also uses.

This is an artwork, not a physics simulation.

### The three scenes

- **dimensions:** the fractal dive, Lorenz in complex time and the flow field orbit the nested screen, pushed around by the oscilloscope's values.
- **oscilloscope:** w, x, y and z, each on its own solid, each moved by its own value. Auto scenes and Next scene skip it; pick it from the scene menu on the control panel to see it.
- **warp:** the Stream, seen through the complex warp, between two MilkDrop solids, with the whole scene nested behind.

The control panel has the same controls for each window under **Dimensions**.

## Mac launcher

To put the launcher on your Desktop, or to update it, paste this into Terminal:

```
curl -fsSL "https://m8w.github.io/nested-dimensions/launch/install-mac.sh?v=5" | bash
```

Then double-click **Nested Dimensions** on the Desktop. It opens the control panel and the visuals windows that were open last time (window 1 the first time), in their own Chrome (Edge, Brave or Chromium also work), where:

- sound starts by itself, with no Start audio click;
- pages keep full speed even when another window covers them;
- the Mac stays awake while it runs;
- everything opens again if the browser closes or crashes.

It uses its own browser profile, so your everyday Chrome is untouched. macOS opens that browser as its own app, so the microphone, camera and MIDI permissions belong to it; Terminal never asks for them. Allow them once and they're remembered.

### Two or more windows in OBS

Chrome stops drawing any window that other windows cover, to save power, and OBS window capture then shows its last picture, frozen. That's why a Nested Dimensions window froze unless it was in front of everything. Windows started from the launcher keep running when covered, so for OBS:

1. Update the launcher with the line above (v0.10 adds a second switch for newer Chrome on macOS).
2. Quit the launcher with Control-C, then double-click it again, so Chrome restarts with the switches. A Chrome that was already open keeps its old ones.
3. Open the second window from the control panel (**New visuals window**), not from your everyday Chrome, and capture each window in OBS by its title ("Nested Dimensions", "Nested Dimensions 2" …).

If a window still pauses, it says so when it comes back, and its card in the control panel shows **covered: visuals paused**. The control panel shows a warning at the top when it isn't running in the launcher's browser.

- **Lost the control panel?** Double-click the launcher again; it brings the panel back without restarting anything.
- **Stop it:** press Control-C in the launcher's Terminal window. Only that window; other Terminal windows keep running.
- **Settings:** the launcher is [`launch/Nested Dimensions.command`](launch/Nested%20Dimensions.command). `ND_URL` points it at another copy of the site, for example a local one.

## Running it

- **GitHub Pages:** Settings → Pages → Build and deployment → Deploy from a branch → `main`, `/ (root)` → Save. The site appears at the address above a minute later.
- **Locally:** run any static server in this folder, for example `python3 -m http.server`, then open http://localhost:8000. Camera, microphone and MIDI only work over https or on localhost.
- There is no build step. Everything is in `index.html`, with the add-ins (v0.5 onward) in `addins.js` and added presets in `presets-extra.js`; the libraries load from jsDelivr: three.js 0.186.1, butterchurn 2.6.7 and butterchurn-presets 2.4.7.

## With a streaming rig

1. **Audio:** Sources → Live input → choose BlackHole (or whichever device carries the mix) → Listen. Or let Archive radio play the catalog. The bands drive the equations and both MilkDrop planes.
2. **Video:** bring the fractal stream into OBS and start the Virtual Camera. In OBS 30 or later the virtual camera can output a single source, so pick the fractal source there. Then Sources → Camera → OBS Virtual Camera → Start. It lands on the Stream plane and reconnects if OBS restarts the camera.
3. **MIDI:** Sources → MIDI → Connect, in Chrome or Edge. Every MIDI input is heard, IAC buses included. Notes and controllers arrive as `note`, `vel`, `onset`, `held` and `cc1`–`cc16`.
4. Press **H** to hide the controls and **F** for fullscreen, then capture the browser window in OBS.

The page remembers the audio source, camera and MIDI, so after a reload (or an 11:45 cycle restart) it reconnects everything the browser has already allowed.

Keys: **H** controls · **F** fullscreen · **C** control panel · **S** next scene · **A** auto scenes on/off · **L** solids: boxes, Klein bottles, morphing · **M** auto dimensions on/off · **N** new MilkDrop presets · **K** skip track · **B** next background clip · **E** equations · **D** dimensions · **Ctrl/⌘ + Enter** apply an edit.

## The equation language

Each block runs every frame, top to bottom. The Camera block runs first, then the four planes.

```
// a screen on a ring, pushed by the bass
ph = time*0.3 + i*tau/3;
x = cos(ph)*3;
z = sin(ph)*3;
ry = pi/2 - ph;
sx = 1.9 + bass*0.2; sy = sx;
```

- Statements end with `;`. `^` is power, `//` starts a comment, comparisons give 1 or 0, `if(test, a, b)` picks a value.
- Any new name is a variable that keeps its value from frame to frame, as in MilkDrop. Unset names read as 0.
- The language is interpreted, never passed to `eval`, so a typo can only stop that one block. The page reports the line and keeps the last working version running.

| Inputs | |
|---|---|
| `time`, `frame`, `dt`, `fps` | seconds since start (scaled by the speed slider), frame count, seconds per frame, frame rate |
| `bass`, `mid`, `treb` | audio bands: about 1 at a steady level, up to 4 on hits, 0 with no audio |
| `bass_att`, `mid_att`, `treb_att`, `vol` | smoothed bands, and the average of the three |
| `note`, `vel`, `onset`, `held` | last MIDI note and velocity (0–1); `onset` jumps to 1 on each note and fades; notes held |
| `cc1` – `cc16` | MIDI controller values (0–1) |
| `track`, `trackpos` | seconds into the newest track, and how far through it (0–1) |
| `newtrack`, `lanes` | a pulse that jumps to 1 when any track starts and fades; lanes playing |
| `i`, `n`, `aspect` | plane number (0 MilkDrop A, 1 Stream, 2 MilkDrop B, 3 Nested), plane count, screen width ÷ height |
| `pi`, `tau` | constants |
| `q1` – `q8` | set in the Camera block, readable in every plane |
| `tim` | the imaginary part of the clock (`time` is the real part); see the time compass |
| `jdepth` | how deep the 4D fractal dive is, in octaves |
| `owr`, `owi` … `ozr`, `ozi` | the oscilloscope's w, x, y, z, real and imaginary parts, −1 to 1 |
| `oblow` | a pulse that jumps to 1 when the oscilloscope meets a singularity and fades |
| `bomen`, `bfamine` | 0 to 1: an omen is showing, and how hard a famine is biting |
| `bflop`, `blive` | a pulse when a being changes form, and how many are alive ÷ 100 |

| Plane outputs | |
|---|---|
| `x`, `y`, `z` | position |
| `rx`, `ry`, `rz` | rotation in radians |
| `sx`, `sy`, `sz` | scale (a 16:9 screen is 1.6 × 0.9 at scale 1); `sz` follows `sx` and `sy` unless set |
| `depth`, `round` | solid form: `depth` 0 flat, ~0.9 a cube; `round` 0 box, 1 sphere |
| `relief` | the picture's brightness pushes the surface out (negative carves in) |
| `klein` | 0 the solid as set above, 1 a Klein bottle |
| `form` | 1 cube, 2 sphere, 3 torus, 4 tetrahedron, 5 Klein bottle, 6 supersphere, 7 Riemann sphere, 8 hypersphere, 9 twistor torus; in between bends from one to the next; 0 off |
| `super` | supersphere exponent (0.5 star, 1 octahedron, 2 sphere, 6 near a cube) |
| `stretch`, `twist` | Riemann sphere: the Möbius map's eigenvalues, per second (stream from zero to pole, turn round them) |
| `zlon`, `zlat`, `plon`, `plat` | Riemann sphere: where the map's zero and pole sit, in radians |
| `spin1`, `spin2` | hypersphere and twistor torus: the 4D rotation's two angles, per second |
| `wave`, `lobes` | twistor torus: its ring's height and number of bumps |
| `morph` | 1 to morph between the forms by itself |
| `a` | opacity, 0–1 |
| `add` | 1 for additive glow, 0 for normal blending |
| `bright` | colour gain |
| `src` | which picture the plane shows: 0 its own, 1 – 14 as in Plane sources |

| Camera outputs | |
|---|---|
| `cx`, `cy`, `cz` | camera position |
| `tx`, `ty`, `tz` | the point it looks at |
| `fov`, `roll` | field of view in degrees, roll in radians |
| `fit` | distance multiplier; it starts larger on tall screens so phones see the whole scene |
| `zoom`, `rot`, `decay` | trails: zoom and rotation per frame, and how much of the last frame stays (0 turns trails off) |
| `bg`, `bgzoom`, `bgrot`, `bgx`, `bgy` | background: brightness (1 = the level slider, 0 hides it), zoom, rotation in radians, pan |
| `theta` | the time compass in radians: 0 forward, pi backward, pi/2 imaginary (defaults to the slider) |
| `jphi`, `jcr`, `jci` | the 4D fractal's slice angle in radians (0 Mandelbrot, pi/2 Julia) and its Julia c |
| `jdive`, `jtwist`, `jmax` | dive speed in octaves per second, slice turn per unit of `tim`, deepest octave (up to 104) |
| `lspan`, `lflow` | Lorenz in complex time: the window's height, how fast its start point moves along the attractor |
| `fsel` | flow field: 0 iz, 1 z² + 1, 2 z³ − 1, 3 sin z |
| `osys`, `orate` | oscilloscope: 0 Hénon–Heiles, 1 complex Lorenz, 2 oscillator ring; its speed |
| `wsel`, `wamt`, `wspin`, `wgrid` | complex warp: 0 z², 1 exp z, 2 1/z, 3 sin z, 4 log z tunnel; amount; spin in radians per second; grid 0–1 |

Functions: `sin cos tan asin acos atan atan2 abs sqrt sqr pow exp log log10 floor ceil int min max sign clamp mix fract tri noise rand frand above below equal band bor bnot if`.

## Scene files

**Copy scene JSON** in the Equations panel copies the current scene. Paste JSON into the editor and press Apply to load it, or use **Load scene file**.

```json
{
  "format": "nested-dimensions/scene",
  "version": 1,
  "name": "orbit",
  "camera": "cz = 7.5; decay = 0.88; q1 = time*0.22;",
  "planes": {
    "mdA": "ph = q1; x = cos(ph)*3; z = sin(ph)*3;",
    "stream": "ph = q1 + tau/3; x = cos(ph)*3; z = sin(ph)*3;",
    "mdB": "ph = q1 + 2*tau/3; x = cos(ph)*3; z = sin(ph)*3;",
    "nest": "rz = time*0.03; sx = 2.2; sy = sx;"
  },
  "milkdrop": { "mdA": "Flexi - predator-prey-spirals", "mdB": "martin - another kind of groove" }
}
```

Because scenes are plain text, ButterForge-style tools can write, mutate and sequence them the same way they handle `.milk` presets.

## Next ideas

- Choose the preset for each plane, including presets converted by ButterForge.
- More planes.
- A scene sequencer driven by time or MIDI.
- The three.js WebGPU renderer, keeping WebGL2 as the fallback.
- Flame fractals rendered on the GPU in the browser, then true 3D flames.
- Recording the canvas to a video file.

## Background reading

- M. Tabor and J. Weiss, [Analytic structure of the Lorenz system](https://doi.org/10.1103/physreva.24.2157), Physical Review A 24 (1981): the singularities of chaotic motion in complex time.
- Y. F. Chang, J. M. Greene, M. Tabor and J. Weiss, [The analytic structure of dynamical systems and self-similar natural boundaries](https://experts.arizona.edu/en/publications/the-analytic-structure-of-dynamical-systems-and-self-similar-natu/), Physica D 8 (1983).
- A. C. Fowler, J. D. Gibbon and M. J. McGuinness, [The complex Lorenz equations](https://ora.ox.ac.uk/objects/uuid:d449d194-0507-4e59-bd41-b48c2995c1b5/files/m4f177b92e2a6a4cbc3a270409de6a284), Physica D 4 (1982).
- J. C. Hart, D. J. Sandin and L. H. Kauffman, [Ray tracing deterministic 3-D fractals](https://www.evl.uic.edu/hypercomplex/html/book/rtqjs.pdf), SIGGRAPH 1989: Julia sets in four dimensions.
- Rebasing, the trick that keeps perturbation deep zooms free of glitches, is an idea of Zhuoran's from 2021; the [Fractalshades notes](https://gbillotey.github.io/Fractalshades-doc/math.html) explain it.

## Credits

- [three.js](https://threejs.org) (MIT)
- [Butterchurn](https://github.com/jberg/butterchurn) by Jordan Berg, a WebGL implementation of MilkDrop (MIT). MilkDrop was created by Ryan Geiss.
- [butterchurn-presets](https://github.com/jberg/butterchurn-presets): presets by the MilkDrop community; each preset's title names its authors.
- *prismatic kifs bloom* by esapism, from [trips-and-milks](https://github.com/pelsmith3377/trips-and-milks); its `.trip` version is marked CC0.

## License

MIT. See [LICENSE](LICENSE).
