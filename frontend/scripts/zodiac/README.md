# Con giáp (`public/assets/animals/*.svg`)

Ảnh gốc trong `src/` sinh bằng Z-Image Turbo (Tongyi-MAI, giấy phép Apache-2.0) qua Hugging Face Space
`mcp-tools/Z-Image-Turbo`, 1024×1024, seed 11. Prompt chung, thay `<con vật>`:

> Elegant solid black silhouette of `<con vật>`, … side view facing right, graceful flowing contour like a traditional
> Asian paper-cut or lacquer art motif, single flat black shape, no outline, no texture, no shading, pure white
> background, centered, generous margin, minimal vector logo style

| File | `<con vật>` |
|---|---|
| mouse | a rat, full body, long curving tail |
| buffalo | an Asian water buffalo with large backward-curving crescent horns, full body |
| tiger | a tiger walking, full body, tail raised, white stripes cut out of the black body |
| cat | a cat sitting upright, tail curled around its paws, pointed ears |
| dragon | (prompt riêng, bên dưới) |
| snake | a snake coiled in a graceful S curve, head raised, forked tongue |
| horse | a horse galloping, full body, flowing mane and tail |
| goat | a goat with curved horns and small beard, full body |
| monkey | a monkey sitting, holding a peach, long curling tail |
| chicken | a rooster standing, comb, long arching tail feathers |
| dog | a dog standing alert, full body, ears up, tail curled up |
| pig | a plump pig standing, full body, curly tail, round belly (motif tranh Đông Hồ thay cho paper-cut) |

Rồng (dáng rồng thời Trần: thân thắt nút, vây răng cưa), seed 11:

> Black silhouette of one very long thick snake-like Vietnamese dragon whose body ties itself into two large open round loops forming a figure-eight knot, a continuous row of sharp saw-tooth spikes along the whole outer edge of the body, tail tapering to a thin pointed wavy tip at the top right, large head at the lower left facing left with a tall flame-shaped crest and long flowing mane streaming upward, curled elephant-trunk snout, open jaws, two clawed legs, small white scale cut-outs, flat paper-cut style, solid black, pure white background, centered, generous margin

Chuyển sang SVG (ngưỡng đen trắng, vtracer, đặt vừa khung 213×296):

```sh
uv run --no-project --with pillow --with vtracer python -I scripts/zodiac/vectorize.py scripts/zodiac/src/<tên>.webp public/assets/animals/<tên>.svg
```
