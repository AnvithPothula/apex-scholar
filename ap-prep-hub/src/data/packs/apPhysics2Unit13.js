/**
 * AP Physics 2 Unit 13: Geometric Optics — study pack.
 *
 * Written against the AP Physics 2: Algebra-Based CED (topics 13.1–13.4) and
 * its boundary statement: mirrors are only plane, convex spherical and concave
 * spherical. The equation sheet gives the size of the magnification only, so
 * orientation is taught from "real is inverted, virtual is upright" for one
 * mirror or lens. Diffraction, interference and why colors bend by different
 * amounts belong to Unit 14. Every number was recomputed.
 *
 * Simulations: snell-lab is rebuilt from the Law of Reflection and Snell's Law
 * MicroSims in Dan McCreary's Introduction to Physics (CC BY-NC-SA 4.0; see
 * `credits`). rough-mirror-lab and image-lab are original to Apex.
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

const steps = (spec) => '```apex-steps\n' + JSON.stringify(spec) + '\n```';
/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const sim = (id, preset) => ({ type: 'sim', sim: id, props: preset ? { preset } : {} });

const pack = {
  slug: 'ap-physics-2/unit-13',
  subject: 'AP Physics 2: Algebra-Based',
  unit: 'Unit 13: Geometric Optics',
  examWeight: '12–15% of the exam',
  intro:
    'Light travels in straight lines until it meets something new. Two rules cover this whole unit: how light bounces, and how it bends. ' +
    'From them you can find where any mirror or lens puts an image, how big it is, and whether you could catch it on a screen.',
  license: 'CC BY-NC-SA 4.0',
  credits: [
    {
      title: 'Introduction to Physics',
      author: 'Dan McCreary',
      url: 'https://dmccreary.github.io/intro-to-physics-course/',
      license: 'CC BY-NC-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
      note: 'The “Light at a boundary” simulation is rebuilt from its Law of Reflection and Snell’s Law MicroSims.',
    },
  ],
  sections: [
    {
      id: '13.1',
      ced: '13.1.A–B',
      title: 'Reflection',
      minutes: 6,
      summary:
        'A ray shows the direction light travels. When light reflects, the angle in equals the angle out, and both are measured from the normal.',
      body: String.raw`### Light as a ray
A **light ray** is a straight line that points the way the light travels. It is **perpendicular to the wavefronts**.

Rays work well when you can ignore the wave nature of light. They **can't** explain interference or how light spreads through a small gap. That is Unit 14.

A **laser** beam is close to a single ray.

### The law of reflection

$$\theta_i = \theta_r$$

Both angles are measured from the **normal**, the line perpendicular to the surface.

**Watch out:** a ray that makes 25° with the *mirror* makes 65° with the *normal*. So its angle of incidence is 65°.

### Two kinds of reflection
| Kind | Surface | What happens |
|---|---|---|
| **Specular** | smooth | rays stay parallel, so you see an image |
| **Diffuse** | rough | rays scatter in many directions |

Diffuse reflection doesn't break the law. The normal points a different way at each spot, and each ray obeys the law about **its own** normal.

### Try it
Start with a smooth surface. Then raise the roughness to 15°. The reflected rays spread over almost 60°, because tilting a surface by some angle turns the reflected ray by **twice** that angle.`
        + '\n\n' + steps({
          title: 'Two mirrors meet at 90°. A ray hits the first at 30° from its normal. At what angle does it hit the second?',
          steps: [
            { title: 'Reflect at the first mirror', body: 'It leaves at 30° from the first normal, so it makes $90° - 30° = 60°$ with the first mirror.' },
            { title: 'Use the triangle', body: 'The two mirrors and the ray make a triangle with angles 90° and 60°. The third angle is 30°, between the ray and the second mirror.' },
            { title: 'Change to the normal', body: '$90° - 30° = 60°$' },
          ],
          answer: '60° from the second normal. The ray turns by 180° in total, so it leaves parallel to the way it came in.',
        }),
      blocks: [
        sim('rough-mirror-lab'),
        sort('Specular or diffuse reflection?', ['Specular', 'Diffuse'],
          ['A calm lake shows the mountains.', 'Specular', 'A flat surface keeps the rays in order.'],
          ['You can read a page of paper from any seat.', 'Diffuse', 'Paper scatters light in all directions.'],
          ['A laser beam leaves a bathroom mirror as one beam.', 'Specular', 'All the normals point the same way.'],
          ['A white wall lights up a whole room.', 'Diffuse', 'The wall is rough on a small scale.'],
          ['Wind makes the lake choppy, and the picture disappears.', 'Diffuse', 'The normals now point in different directions.']),
      ],
      precheck: ask('A ray makes a 20° angle with the surface of a flat mirror. What is the angle of reflection?',
        ['70°', 'The angle from the normal is 90° − 20° = 70°, and the angles are equal.'],
        ['20°', 'That is the angle from the surface, not from the normal.'],
        ['40°', 'Doubling the angle isn’t part of the law.'],
        ['110°', 'That is 90° + 20°. The angle of reflection can’t be more than 90°.']),
      checkpoints: [
        ask('Why can’t you see your face in a sheet of white paper?',
          ['The normals point in many directions, so the rays scatter', 'That is diffuse reflection.'],
          ['Paper doesn’t reflect light', 'It reflects most of the light. That is why it looks white.'],
          ['The law of reflection fails for paper', 'Each ray still obeys it.'],
          ['Paper absorbs the light from your face only', 'It doesn’t choose where the light came from.']),
        ask('Which observation can’t be explained with rays alone?',
          ['Light spreads out after a very narrow slit', 'Spreading is diffraction, a wave effect.'],
          ['A mirror sends a laser beam in a new direction', 'The law of reflection covers this.'],
          ['An object casts a sharp shadow', 'Rays travel in straight lines, so they explain this.'],
          ['You see yourself in a flat mirror', 'A ray diagram shows this.']),
      ],
      revisit:
        'A ray points the way light travels. The angle of incidence equals the angle of reflection, both from the normal. Smooth surfaces give specular reflection. Rough ones give diffuse reflection, because their normals differ.',
    },
    {
      id: '13.2a',
      ced: '13.2.A.1–6, 13.2.A.9',
      title: 'Mirrors: Focal Points and Ray Diagrams',
      minutes: 8,
      summary:
        'A concave mirror brings parallel rays together at its focal point. A convex mirror spreads them. Draw two or three special rays to find any image.',
      body: String.raw`### Three mirrors
| Mirror | Parallel rays | Focal point |
|---|---|---|
| **Concave** (converging) | meet in front | in front |
| **Convex** (diverging) | spread out | behind |
| **Plane** (flat) | stay parallel | infinitely far away |

The focal point of a spherical mirror is about **halfway** between the mirror and its center of curvature:

$$f = \frac{R}{2}$$

### Real or virtual
- **Real image:** reflected rays really **meet**. You can catch it on a screen.
- **Virtual image:** reflected rays spread apart, and only **seem** to come from a point. It is behind the mirror, and a screen there shows nothing.

### The three principal rays
Draw them from the **tip** of the object:

1. **Parallel ray:** comes in parallel to the principal axis and reflects through the focal point.
2. **Center ray:** hits the center of the mirror and reflects at the same angle, on the other side of the axis.
3. **Focal ray:** passes through the focal point and reflects parallel to the axis.

For a **convex** mirror, the focal point is behind it. The parallel ray reflects as if it came **from** that point, and the focal ray **aims** at it.

Two rays are enough. The third is a check. If the reflected rays spread apart, trace them **backward** with dashed lines.

### What each mirror can do
- **Concave, object beyond F:** real and inverted.
- **Concave, object inside F:** virtual, upright and **enlarged**. That is a makeup mirror.
- **Convex, any distance:** virtual, upright and **reduced**. Stores and cars use them, because they show a wide view.
- **Plane, any distance:** virtual, upright and the same size.

### Try it
Pick the concave mirror and press play. Watch what happens as the object passes the focal point. Then do the same with the convex mirror: its image never changes type.`,
      blocks: [
        sim('image-lab', 'concave'),
        sort('Which mirror could make this image of a real object?', ['Concave only', 'Convex only', 'Plane only'],
          ['An image you can catch on a screen', 'Concave only', 'Only a converging mirror makes real images.'],
          ['An upright image, larger than the object', 'Concave only', 'The object is inside the focal point.'],
          ['An upright image, smaller than the object', 'Convex only', 'A convex mirror always reduces.'],
          ['An upright image, the same size as the object', 'Plane only', 'The image is as far behind as the object is in front.'],
          ['An inverted image', 'Concave only', 'Inverted images from one mirror are real.']),
      ],
      precheck: ask('A spherical mirror has a radius of curvature of 40 cm. How far from the mirror is its focal point?',
        ['20 cm', 'It is halfway to the center of curvature.'],
        ['40 cm', 'That is the center of curvature.'],
        ['80 cm', 'You divide the radius by 2.'],
        ['10 cm', 'That is a quarter of the radius.']),
      checkpoints: [
        ask('A ray comes in parallel to the axis of a convex mirror. Where does it go?',
          ['Away from the axis, as if it came from the focal point behind the mirror', 'That is what diverging means.'],
          ['Through a focal point in front of the mirror', 'A concave mirror does that.'],
          ['Straight back along its own path', 'Only a ray aimed at the center of curvature does that.'],
          ['Through the mirror to the focal point behind it', 'No light gets behind the mirror.']),
        ask('You put a screen where a virtual image seems to be. What do you see on the screen?',
          ['Nothing', 'No light really reaches that place.'],
          ['An upright image', 'The image is upright, but only your eye can see it.'],
          ['An inverted image', 'A screen shows only real images.'],
          ['A dimmer image', 'There is no light there at all.']),
      ],
      revisit:
        'Concave mirrors converge light and convex mirrors spread it. The focal point is half the radius away. Draw the parallel, center and focal rays. Rays that meet make a real image. Rays that spread make a virtual one behind the mirror.',
    },
    {
      id: '13.2b',
      ced: '13.2.A.7–8',
      title: 'The Mirror Equation and Magnification',
      minutes: 7,
      summary:
        'One equation links object distance, image distance and focal length. The signs tell you whether the image is real or virtual.',
      body: String.raw`### The equation

$$\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}$$

$s_o$ is the object's distance, and $s_i$ is the image's distance, both from the **mirror**.

### Signs
| Quantity | Positive | Negative |
|---|---|---|
| $f$ | concave | convex |
| $s_i$ | in front, **real** | behind, **virtual** |

$s_o$ is positive for a real object.

For a **plane** mirror, $f$ is infinite, so $1/f = 0$ and $s_i = -s_o$. The image is as far behind the mirror as you are in front.

### Magnification

$$|M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|$$

- More than 1: **enlarged**
- Less than 1: **reduced**

This gives only the size. For one mirror, get the direction from the type: **real is inverted, virtual is upright**.

**Common mistake:** after you add the fractions, you have $1/s_i$. Flip it!`
        + '\n\n' + steps({
          title: 'A face is 20 cm from a concave mirror with f = 30 cm. Describe the image.',
          steps: [
            { title: 'Solve for 1/sᵢ', body: '$\\frac{1}{s_i} = \\frac{1}{30} - \\frac{1}{20} = -\\frac{1}{60}$' },
            { title: 'Flip it', body: '$s_i = -60$ cm. Negative means virtual, 60 cm behind the mirror.' },
            { title: 'Magnification', body: '$|M| = \\frac{60}{20} = 3$' },
          ],
          answer: 'Virtual, upright and 3 times as large. The face is inside the focal point, so this is a makeup mirror.',
        })
        + '\n\n' + steps({
          title: 'A shopper stands 3.0 m from a convex mirror with f = −2.0 m. Where is the image, and how large?',
          steps: [
            { title: 'Use a negative focal length', body: '$\\frac{1}{s_i} = -\\frac{1}{2.0} - \\frac{1}{3.0} = -\\frac{5}{6.0}$' },
            { title: 'Flip it', body: '$s_i = -1.2$ m' },
            { title: 'Magnification', body: '$|M| = \\frac{1.2}{3.0} = 0.40$' },
          ],
          answer: 'Virtual and upright, 1.2 m behind the mirror, at 40% of the shopper’s height.',
        }) + String.raw`

### How the image changes
For a concave mirror, move an object in from far away:

- **Very far:** the image is at the focal point and tiny.
- **At 2f:** the image is also at 2f and the **same size**.
- **Between 2f and f:** the image is farther than 2f and enlarged.
- **At f:** the rays leave parallel. There is **no image**.
- **Inside f:** the image is virtual and enlarged.`,
      precheck: ask('An image has sᵢ = −15 cm for a single mirror. What does the minus sign tell you?',
        ['The image is virtual and behind the mirror', 'Negative image distances are virtual.'],
        ['The image is upside down', 'A virtual image from one mirror is upright.'],
        ['The mirror must be convex', 'A concave mirror also makes virtual images, when the object is inside F.'],
        ['The image is smaller than the object', 'Size depends on the ratio of the distances.']),
      checkpoints: [
        ask('An object is 30 cm from a concave mirror with f = 10 cm. Where is the image?',
          ['15 cm in front of the mirror', '1/10 − 1/30 = 2/30, so sᵢ = +15 cm.'],
          ['7.5 cm in front of the mirror', 'That adds 1/30 instead of subtracting it.'],
          ['15 cm behind the mirror', 'A positive image distance is in front.'],
          ['20 cm in front of the mirror', 'You can’t subtract the distances. Subtract their reciprocals.']),
        ask('You stand 2.0 m from a flat mirror and step back 1.0 m. How far are you from your image now?',
          ['6.0 m', 'You are 3.0 m in front and the image is 3.0 m behind.'],
          ['3.0 m', 'That is your distance to the mirror.'],
          ['5.0 m', 'The image moves back too.'],
          ['4.0 m', 'That was the distance before you moved.']),
      ],
      revisit:
        'Add the reciprocals of the image and object distances to get the reciprocal of the focal length. Concave is positive, convex is negative. A positive image distance is real and in front. The size of the magnification is image distance over object distance.',
    },
    {
      id: '13.3a',
      ced: '13.3.A.1–4',
      title: 'Refraction and Snell’s Law',
      minutes: 8,
      summary:
        'Light changes speed when it enters a new material, and that can bend it. It bends toward the normal when it slows down, and away when it speeds up.',
      body: String.raw`### Index of refraction

$$n = \frac{c}{v}$$

$c = 3.00 \times 10^8$ m/s is the speed of light in a vacuum, and $v$ is its speed in the material. A **larger** $n$ means **slower** light.

| Material | $n$ |
|---|---|
| vacuum, air | 1.00 |
| water | 1.33 |
| common glass | about 1.5 |
| diamond | 2.42 |

$n$ has no unit, and it is never less than 1 here.

### Snell's law

$$n_1 \sin\theta_1 = n_2 \sin\theta_2$$

Both angles are from the **normal**.

- **Into a higher $n$:** light slows and bends **toward** the normal.
- **Into a lower $n$:** light speeds up and bends **away** from the normal.
- **Along the normal:** light changes speed but **doesn't bend**.

### Why things look moved
Light from a fish bends away from the normal as it leaves the water. Your brain traces the ray back in a **straight line**. So the fish looks **closer to the surface** than it is.

### Try it
Send light from air into glass, and then into diamond. The angle stays the same on top. Which one bends the ray more?`
        + '\n\n' + steps({
          title: 'Light in air hits water (n = 1.33) at 40° from the normal. Find its angle and speed in the water.',
          steps: [
            { title: 'Write Snell’s law', body: '$1.00 \\sin 40° = 1.33 \\sin\\theta_2$' },
            { title: 'Solve for the sine', body: '$\\sin\\theta_2 = \\frac{0.643}{1.33} = 0.483$, so $\\theta_2 = 28.9°$' },
            { title: 'Find the speed', body: '$v = \\frac{c}{n} = \\frac{3.00 \\times 10^8}{1.33} = 2.26 \\times 10^8$ m/s' },
          ],
          answer: '28.9° and 2.26 × 10⁸ m/s. The angle is smaller than 40°, as it should be: water slows light.',
        }) + String.raw`

### In the lab: measure $n$
Shine a laser from air into a clear block at several angles. Measure both angles from the normal with a protractor.

$$\sin\theta_{air} = n \sin\theta_{block}$$

Plot $\sin\theta_{air}$ (vertical) against $\sin\theta_{block}$ (horizontal). The points make a straight line, and its **slope is $n$**. A graph of the angles themselves is **curved**.`,
      blocks: [
        sim('snell-lab', 'into'),
        sort('A ray crosses the boundary at 30° to the normal. Which way does it bend?', ['Toward the normal', 'Away from the normal'],
          ['From air into glass', 'Toward the normal', 'n goes up from 1.00 to about 1.5.'],
          ['From water into air', 'Away from the normal', 'n goes down.'],
          ['From glass into water', 'Away from the normal', 'n goes from about 1.5 to 1.33.'],
          ['From water into diamond', 'Toward the normal', 'n goes from 1.33 to 2.42.'],
          ['Into a material where light travels faster', 'Away from the normal', 'Faster light means a lower n.']),
      ],
      precheck: ask('Light travels at 2.0 × 10⁸ m/s in a plastic. What is its index of refraction?',
        ['1.5', 'n = c/v = 3.0/2.0.'],
        ['0.67', 'That is v/c. The index can’t be less than 1.'],
        ['6.0', 'That multiplies the speeds.'],
        ['1.0', 'That would mean light isn’t slowed at all.']),
      checkpoints: [
        ask('A ray goes from air into material X at 50° and refracts to 30°. What is the index of X?',
          ['1.53', 'n = sin 50°/sin 30° = 0.766/0.500.'],
          ['1.67', 'That is 50/30. Use the sines, not the angles.'],
          ['0.65', 'That is upside down.'],
          ['1.35', 'That uses cosines, upside down. Angles are from the normal, so use sines.']),
        ask('A ray enters a glass block along the normal. What happens?',
          ['It slows down but keeps going straight', 'sin 0° = 0, so both angles are zero.'],
          ['It bends toward the normal', 'It is already on the normal.'],
          ['Nothing changes', 'Its speed changes.'],
          ['It reflects completely', 'Total internal reflection needs a large angle and a lower n on the other side.']),
      ],
      revisit:
        'Index of refraction = speed of light in a vacuum over speed in the material. Snell’s law: index times sine of the angle is the same on both sides. Slower light bends toward the normal. In the lab, plot the sines and read the index from the slope.',
    },
    {
      id: '13.3b',
      ced: '13.3.A.5',
      title: 'Total Internal Reflection',
      minutes: 5,
      summary:
        'Going into a lower index, light can bend so far that it never gets out. Past the critical angle, all of it reflects.',
      body: String.raw`### When it happens
You need **both** conditions:

1. Light goes from a **higher** $n$ to a **lower** $n$.
2. The angle of incidence is **larger than the critical angle**.

### The critical angle
At the critical angle, the refracted ray is at **90°**. It runs along the surface. Put $\sin 90° = 1$ into Snell's law:

$$\theta_{critical} = \sin^{-1}\!\left(\frac{n_2}{n_1}\right)$$

$n_1$ is the material the light **starts** in, so $n_2/n_1$ is less than 1.

- **Below** the critical angle: some light refracts and some reflects.
- **Above** it: **no** light gets through. All of it reflects.

### Examples to air
| From | Critical angle |
|---|---|
| water | 48.8° |
| glass ($n = 1.5$) | 41.8° |
| diamond | 24.4° |

Diamond's critical angle is small. So most light that enters a cut diamond bounces around inside before it gets out, and that is why it sparkles.

**Optical fibers** work this way too. Light hits the wall of the fiber at a large angle again and again, and none leaks out.

### Try it
Light starts in glass. Raise the angle slowly past 41.8° and watch the refracted ray flatten and then vanish. Then swap the materials. Can you find a critical angle now?`
        + '\n\n' + steps({
          title: 'Light in glass (n = 1.50) hits a glass–water surface (n = 1.33) at 65°. Does any get into the water?',
          steps: [
            { title: 'Check the direction', body: 'The index goes down, from 1.50 to 1.33, so a critical angle exists.' },
            { title: 'Find the critical angle', body: '$\\sin^{-1}\\left(\\frac{1.33}{1.50}\\right) = 62.5°$' },
            { title: 'Compare', body: '65° is larger than 62.5°.' },
          ],
          answer: 'No. All of the light reflects back into the glass.',
        }),
      blocks: [sim('snell-lab', 'out')],
      precheck: ask('In which case can total internal reflection happen?',
        ['Light in water reaches air', 'The index goes down.'],
        ['Light in air reaches water', 'The index goes up, so some light always gets in.'],
        ['Light in water reaches glass', 'Glass has the higher index.'],
        ['Light in air reaches a diamond', 'Diamond has the higher index.']),
      checkpoints: [
        ask('A clear plastic has a critical angle of 40° to air. What is its index of refraction?',
          ['1.56', 'sin 40° = 1.00/n, so n = 1/0.643.'],
          ['0.64', 'That is sin 40°. The plastic’s index must be more than 1.'],
          ['1.31', 'That is 1/cos 40°.'],
          ['1.19', 'That is 1/tan 40°.']),
        ask('A glass fiber is put in water instead of air. What happens to the critical angle?',
          ['It gets larger, so more light can leak out', 'n₂/n₁ is larger, so fewer angles are past the critical angle.'],
          ['It gets smaller', 'The two indexes are closer now, so the critical angle grows.'],
          ['It stays the same', 'It depends on both materials.'],
          ['Total internal reflection can’t happen at all', 'Glass still has a higher index than water.']),
      ],
      revisit:
        'Total internal reflection needs a higher index on the starting side and an angle past the critical angle. The sine of the critical angle is the lower index over the higher one. At that angle the refracted ray runs along the surface.',
    },
    {
      id: '13.4a',
      ced: '13.4.A.1–4, 13.4.A.7',
      title: 'Lenses: Focal Points and Ray Diagrams',
      minutes: 7,
      summary:
        'A converging lens bends parallel rays to a focal point on the far side. A diverging lens spreads them. The three-ray method works here too.',
      body: String.raw`### Two lenses
| Lens | Shape | Parallel rays |
|---|---|---|
| **Converging** (convex) | thick in the middle | meet at F on the **far** side |
| **Diverging** (concave) | thin in the middle | spread, as if from F on the **near** side |

**Watch out:** the names swap. A **convex lens** converges light, but a **convex mirror** spreads it.

A lens has a focal point on **each** side, because light can come from either side.

### The three principal rays
1. **Parallel ray:** comes in parallel to the axis and bends through the focal point on the far side.
2. **Center ray:** goes straight through the center of the lens and **doesn't bend**.
3. **Focal ray:** passes through the focal point on the near side and comes out parallel.

For a **diverging** lens, the parallel ray bends as if it came **from** the near focal point. The focal ray **aims** at the far focal point.

### Real and virtual
- **Real:** the rays meet on the **far** side of the lens. It is inverted.
- **Virtual:** the rays spread, and seem to come from the **same side as the object**. It is upright.

This is another difference from mirrors. A mirror's real image is on the object's side.

### What each lens can do
- **Converging, object beyond F:** real and inverted. Cameras, projectors and your eye do this.
- **Converging, object inside F:** virtual, upright and enlarged. That is a magnifying glass.
- **Diverging, any distance:** virtual, upright and reduced.

### Half a lens
Cover the top half of a lens, and you still see the **whole** image. It is only **dimmer**, because light from every point of the object passes through every part of the lens.

### Try it
Pick the converging lens and make the image the same size as the object. How far is the object, in focal lengths? Then switch to the diverging lens and try to make a real image.`,
      blocks: [
        sim('image-lab', 'converging'),
        sort('Converging or diverging? (It may be a lens or a mirror.)', ['Converging', 'Diverging'],
          ['A convex lens', 'Converging', 'It is thicker in the middle.'],
          ['A convex mirror', 'Diverging', 'Its reflected rays spread.'],
          ['A concave lens', 'Diverging', 'It is thinner in the middle.'],
          ['A concave mirror', 'Converging', 'It curves around the light and gathers it.'],
          ['A magnifying glass', 'Converging', 'Only a converging lens can enlarge.'],
          ['A lens that can’t make a real image of an object', 'Diverging', 'Its images are always virtual.']),
      ],
      precheck: ask('A ray passes through the center of a thin lens. What does it do?',
        ['It goes straight on', 'The center ray doesn’t bend.'],
        ['It bends through the focal point', 'The parallel ray does that.'],
        ['It comes out parallel to the axis', 'The focal ray does that.'],
        ['It reflects back', 'Lenses transmit light.']),
      checkpoints: [
        ask('You cover the bottom half of a projector’s lens. What happens to the image?',
          ['The whole image is still there, but dimmer', 'Light from each point passes through every part of the lens.'],
          ['The bottom half disappears', 'Each half of the lens makes the whole image.'],
          ['The top half disappears', 'The image is inverted, but no part is lost.'],
          ['The image shrinks to half its size', 'The distances didn’t change, so the size doesn’t.']),
        ask('A lens makes an upright image that is larger than the object. What is true?',
          ['The lens is converging, and the object is inside its focal point', 'That is a magnifying glass.'],
          ['The lens is converging, and the object is beyond its focal point', 'That image would be inverted.'],
          ['The lens is diverging, and the object is close', 'A diverging lens always reduces.'],
          ['The image is real', 'A real image from one lens is inverted.']),
      ],
      revisit:
        'Convex lenses converge light, and concave lenses spread it. Draw the parallel, center and focal rays. A lens’s real image is on the far side and inverted. Its virtual image is on the object’s side and upright. Covering part of a lens only dims the image.',
    },
    {
      id: '13.4b',
      ced: '13.4.A.5–6',
      title: 'The Thin-Lens Equation and the Lab',
      minutes: 7,
      summary:
        'Lenses use the same equation as mirrors. A straight-line graph of the reciprocals gives you the focal length.',
      body: String.raw`### Same equation, same signs

$$\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}$$

$$|M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|$$

| Quantity | Positive | Negative |
|---|---|---|
| $f$ | converging | diverging |
| $s_i$ | far side, **real** | object's side, **virtual** |

Distances are measured from the **middle of the lens**.`
        + '\n\n' + steps({
          title: 'A 2.0 cm bulb is 15 cm from a converging lens with f = 10 cm. Describe the image.',
          steps: [
            { title: 'Solve for 1/sᵢ', body: '$\\frac{1}{s_i} = \\frac{1}{10} - \\frac{1}{15} = \\frac{1}{30}$' },
            { title: 'Flip it', body: '$s_i = +30$ cm: real, on the far side' },
            { title: 'Find its height', body: '$|M| = \\frac{30}{15} = 2$, so the image is 4.0 cm tall' },
          ],
          answer: 'Real, inverted and 4.0 cm tall, 30 cm past the lens.',
        })
        + '\n\n' + steps({
          title: 'An object is 30 cm from a diverging lens with f = −15 cm. Describe the image.',
          steps: [
            { title: 'Solve for 1/sᵢ', body: '$\\frac{1}{s_i} = -\\frac{1}{15} - \\frac{1}{30} = -\\frac{3}{30}$' },
            { title: 'Flip it', body: '$s_i = -10$ cm: virtual, on the object’s side' },
            { title: 'Magnification', body: '$|M| = \\frac{10}{30} = 0.33$' },
          ],
          answer: 'Virtual, upright and one third as tall, 10 cm from the lens on the object’s side.',
        }) + String.raw`

### In the lab: find $f$
1. Put a bright object on a track, with the lens beyond its focal length.
2. Move a **screen** until the image is sharp.
3. Measure $s_o$ and $s_i$ from the lens. Repeat for five or more object distances.

Now make a straight line. Solve for $1/s_i$:

$$\frac{1}{s_i} = -\frac{1}{s_o} + \frac{1}{f}$$

Plot $1/s_i$ against $1/s_o$. The slope is **−1**, and the **vertical intercept is $1/f$**. So the intercept is *not* the focal length. Flip it.

**Example.** The intercept is 0.080 cm⁻¹. Then $f = 1/0.080 = 12.5$ cm.

**Quick estimate:** aim the lens at a window across a large room. The object is very far, so $1/s_o$ is almost 0, and the sharp image is about one focal length away.

### Your eye
The distance from your eye's lens to the retina, $s_i$, can't change. To see something **closer** ($s_o$ smaller), $1/f$ must get larger. So the muscles make the lens **thicker**, which gives it a **shorter** focal length.`,
      precheck: ask('An object is 40 cm from a converging lens with f = 20 cm. Where is the image?',
        ['40 cm from the lens, on the far side', '1/20 − 1/40 = 1/40. At 2f, the image is at 2f.'],
        ['20 cm from the lens, on the far side', 'That is the focal point, where very distant objects focus.'],
        ['13 cm from the lens, on the far side', 'That adds 1/40 instead of subtracting it.'],
        ['40 cm from the lens, on the object’s side', 'A positive image distance is on the far side.']),
      checkpoints: [
        ask('A student plots 1/sᵢ against 1/sₒ and gets a vertical intercept of 0.050 cm⁻¹. What is the focal length?',
          ['20 cm', 'The intercept is 1/f, so f = 1/0.050.'],
          ['0.050 cm', 'The intercept is 1/f, not f.'],
          ['50 cm', 'That moves the decimal point instead of flipping the number.'],
          ['−1 cm', 'That is the slope, which has no unit.']),
        ask('You look from a distant tree to the book in your hand. What does the lens in your eye do?',
          ['It gets thicker, so its focal length gets shorter', 'sₒ is smaller and sᵢ is fixed, so 1/f must grow.'],
          ['It gets thinner, so its focal length gets longer', 'That is for looking farther away.'],
          ['It moves closer to the retina', 'The image distance stays about the same in the eye.'],
          ['Nothing, since the retina finds the image', 'The image must land on the retina to be sharp.']),
      ],
      revisit:
        'Lenses use the mirror equation. Converging is positive, diverging is negative. A positive image distance is real, on the far side. In the lab, plot reciprocal image distance against reciprocal object distance: the slope is negative one and the intercept is one over the focal length.',
    },
  ],
};

export default pack;
