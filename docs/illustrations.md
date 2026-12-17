# Ilustraciones — «El oficio de Dédalo»

Narrativa: el mito de Dédalo, el artesano e inventor griego. Ícaro, Dédalo y Apolo se turnan en el panel azul; Atenea cierra la página.

| Dónde | Ilustración | Obra original | Licencia |
|---|---|---|---|
| Panel azul (1/3) | Ícaro | Hendrick Goltzius, *Icarus* (serie *Los cuatro deshonrados*), 1588 — Rijksmuseum | CC0 — [Commons](https://commons.wikimedia.org/wiki/File:Icarus_De_vier_vallers_(serietitel),_RP-P-OB-10.363.jpg) |
| Panel azul (2/3) | Dédalo | *Daedalus leert Icarus hoe te vliegen* — Rijksmuseum (RP-P-2007-270) | CC0 — [Commons](https://commons.wikimedia.org/wiki/File:Daedalus_leert_Icarus_hoe_te_vliegen,_RP-P-2007-270.jpg) |
| Sin uso ahora (versión A) | La fragua de Vulcano (Hefesto, dios de los artesanos) | Francesco Primaticcio, *Vulcan's Forge* — The Met | CC0 — [Commons](https://commons.wikimedia.org/wiki/File:Vulcan%27s_Forge_MET_DP824217.jpg) |
| Pantalla de carga | Las manos de *La creación de Adán* (se acercan mientras sube el contador) | Miguel Ángel, Capilla Sixtina, c. 1512 | Dominio público — [Commons](https://commons.wikimedia.org/wiki/File:Michelangelo_-_Creation_of_Adam_(cropped).jpg) |
| Panel azul (3/3) | Apolo | Vaciado de la cabeza del Apolo de Belvedere — Statens Museum for Kunst | Dominio público — [Commons](https://commons.wikimedia.org/wiki/File:Ubekendt,_Hoved_fra_statuen_Apollo_Belvedere,_,_KAS2181,_Statens_Museum_for_Kunst.jpg) |
| Contacto | Atenea junto al Partenón (diosa de la artesanía y maestra de Dédalo) | Grabado aportado por Álvaro (`public/images/myth/athena.webp`) | Propio — ver nota abajo |

## Regenerar o añadir una ilustración

1. Descarga el original (≥1800 px) en `scripts/illustrations/sources/` (ignorado por git).
2. Añade o ajusta la entrada en `scripts/illustrations/jobs.json` (`crop` en fracciones, `hi`/`lo` = percentiles de nivel, `mode: "ink"` para grabados de líneas, `"light"` para grabados oscuros y fotos de escultura; `flatten` elimina halos de fondo, `warm` aísla tonos de piel en pinturas).
3. Ejecuta con Pillow y NumPy instalados:

```bash
python3 scripts/illustrations/treat.py scripts/illustrations/jobs.json
```

4. Registra la imagen en `arts` de `src/components/ui.tsx` y su texto alternativo y pie en `translations.ts` (`arts`, ES y EN, en el mismo orden).

## Atenea (footer)

No sale de `treat.py`: es un grabado a ancho completo cuyo cielo se funde con el fondo. Se pasa a duotono (negro → `#0000f2`, blanco → blanco) para que el cielo quede exactamente en el azul de la web, y se exporta a WebP:

```bash
T="pow(clip((r(X,Y)-60)/(235-60),0,1),0.9)"
ffmpeg -i atenea-original.png -vf "format=gray,format=gbrp,geq=r='255*$T':g='255*$T':b='242+13*$T'" athena.png
cwebp -q 80 -m 6 athena.png -o public/images/myth/athena.webp
```

### Atenea en tinta azul (contacto)

`athena-ink.webp` sale de `athena.webp`: las líneas blancas pasan a ser el canal alfa y el color es `#0000f2`, así el grabado se imprime directamente sobre el papel sin recuadro. Con Pillow:

```python
from PIL import Image
im = Image.open("public/images/myth/athena.webp").convert("RGB")
alpha = im.getchannel("R").point(lambda v: min(255, int(v * 1.08)))
out = Image.new("RGBA", im.size, (0, 0, 242, 255)); out.putalpha(alpha)
out.resize((1600, 683)).save("public/images/myth/athena-ink.webp", quality=78, method=6)
```
