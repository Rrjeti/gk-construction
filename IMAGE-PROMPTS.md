# G.K Construction: Gemini image prompts

Copy each prompt into Gemini as it is. Every image shares the same look (photoreal, warm daylight, black and safety-yellow accents) so the site feels consistent.

**Workflow**
1. Generate each image and download it.
2. Rename it to the **file name** shown (for example `hero.png`) and put it in `images/source/`.
3. Run `python3 tools/optimize_images.py`. It crops, resizes and converts everything to fast `.webp` files in `images/`. No code changes needed.
   (Or send the images back to Claude and they'll be optimized and placed for you.)

**Tips**
- If Gemini adds text, letters or a logo to a helmet or shirt, reply: *"Same image, but remove all text and logos."*
- If the result looks too "AI" (plastic skin, perfect symmetry), reply: *"Make it look like a real candid photo: natural skin texture, slight imperfections, realistic lighting."*
- Check the corners for a watermark before using an image.

---

## 1. Hero: `hero.png` (4:3 landscape)
```
Photorealistic editorial photograph, 4:3 landscape. A friendly, confident male contractor in his late 30s with a short trimmed beard, smiling naturally at the camera. He wears a bright safety-yellow hard hat, clear safety glasses pushed up on the hat, a plain black work t-shirt and a brown leather tool belt. He stands inside a classic Chicago brick home under renovation: exposed wood wall framing, fresh drywall sheets, a stepladder and sawdust, with warm golden daylight coming through a large window behind him. Subject placed slightly right of center, waist-up, shot at eye level with a 50mm lens at f/2, background softly blurred. Warm, inviting, trustworthy mood. Realistic skin texture. No text, no logos, no watermarks.
```

## 2. About: `about.png` (4:3 landscape)
```
Photorealistic photograph, 4:3 landscape. Two construction professionals reviewing renovation plans together on a tablet inside a Chicago brick bungalow that is being remodeled. On the left, a contractor in a safety-yellow hard hat and black work jacket points at the screen; on the right, a project manager in a dark navy button-up shirt holds the tablet and smiles. Exposed brick wall, wood framing and natural window light in the background, shallow depth of field. Candid, professional, collaborative mood, warm tones with black and yellow accents. No text, no logos, no watermarks.
```

## 3. Flooring: `service-flooring.png` (16:9 wide)
```
Photorealistic photograph, 16:9 wide. Low-angle close-up of a contractor's hands in black work gloves clicking a light natural-oak laminate plank into place on a living room floor. Half of the room is finished with new laminate, the other half shows the bare underlayment; a rubber mallet, tapping block, spacers and a tape measure lie nearby. Bright modern Chicago apartment interior with a large window and soft daylight, shallow depth of field. Clean, crisp, high-end renovation look. No text, no logos, no watermarks.
```

## 4. Bathroom: `service-bathroom.png` (16:9 wide)
```
Photorealistic interior photograph, 16:9 wide. A freshly remodeled modern bathroom in a Chicago home: walk-in shower with large-format warm gray porcelain tile, frameless glass panel, matte black shower fixtures, a floating walnut vanity with a white quartz top, round backlit mirror and a hexagon mosaic floor. Soft natural light from a small window plus warm accent lighting. Shot with a wide-angle lens at chest height, interior-design magazine style, perfectly clean and styled with a folded towel and a small plant. No people, no text, no logos, no watermarks.
```

## 5. Roofing & Siding: `service-roofing.png` (16:9 wide)
```
Photorealistic photograph, 16:9 wide. A roofer wearing a safety-yellow hard hat, black long-sleeve shirt and a safety harness installs dark charcoal architectural asphalt shingles on the roof of a two-story suburban Illinois home. New light gray vinyl siding and white trim are visible on the wall below. Clear blue sky with a few soft clouds, bright mid-morning sunlight, photographed from a slightly elevated angle across the roofline. Professional, safe, well-organized job site. No text, no logos, no watermarks.
```

## 6. Painting: `service-painting.png` (16:9 wide)
```
Photorealistic photograph, 16:9 wide. A painter in a plain black t-shirt rolls warm white paint onto a living room wall with a long-handled roller, leaving a crisp line between the fresh paint and the old pale gray color. Blue painter's tape along the white trim, canvas drop cloths on the hardwood floor, a paint tray and a stepladder. Tall windows fill the room with soft daylight. Clean, tidy and professional, slight motion in the roller. No text, no logos, no watermarks.
```

## 7. Tile: `service-tile.png` (16:9 wide)
```
Photorealistic photograph, 16:9 wide. Close-up of a tile installer wearing knee pads and work gloves setting a large-format matte light-gray porcelain floor tile, using yellow tile-leveling clips and a notched trowel with gray thinset mortar. Rows of perfectly aligned tiles stretch behind him, a laser level line is visible across the floor. Natural light, shallow depth of field, focus on the hands and the tile edge. Precise, high-craft feel. No text, no logos, no watermarks.
```

## 8. Drywall: `service-drywall.png` (16:9 wide)
```
Photorealistic photograph, 16:9 wide. A contractor in a black t-shirt and safety glasses stands on a short stepladder applying joint compound with a wide taping knife over a new drywall seam in a bright room under renovation. Some walls are freshly taped and sanded, others still bare drywall; a mud pan, sanding pole and buckets sit on a drop cloth. Soft daylight, clean job site, realistic dust. No text, no logos, no watermarks.
```

## 9. Foundation: `service-foundation.png` (16:9 wide)
```
Photorealistic photograph, 16:9 wide. Residential foundation work for a home addition behind a classic red-brick Chicago house: freshly poured concrete foundation walls with wooden forms and exposed steel rebar, gravel base and a neat excavation. A worker in a safety-yellow hard hat and black jacket checks the wall with a level. Warm late-afternoon golden light, slightly elevated wide shot, organized and professional job site. No text, no logos, no watermarks.
```

## 10. CTA helmet: `cta-helmet.png` (4:3 landscape)
```
Product photograph, 4:3 landscape. A glossy safety-yellow construction hard hat resting on top of several rolled-up architectural blueprints and one open blueprint sheet. Set against a pure, solid, very dark charcoal-black background (#111111) that fills the whole frame. Dramatic soft studio light from the upper left, a subtle warm rim light on the helmet, gentle reflections. The helmet and blueprints are centered with plenty of empty black space on every side. Clean, premium, minimal. No text, no logos, no watermarks.
```

## 11. Team portrait: `team.png` (3:4 portrait)
```
Photorealistic studio portrait, 3:4 vertical. A friendly, confident woman in her early 30s, construction project manager, smiling warmly at the camera. She wears a safety-yellow hard hat, a tailored black blazer over a plain white shirt, arms relaxed. Waist-up framing, subject centered with some space above the hard hat. Plain, solid warm light-yellow studio background (#FFE27A) with soft, even lighting and a gentle shadow. Natural skin texture, approachable and trustworthy. No text, no logos, no watermarks.
```
