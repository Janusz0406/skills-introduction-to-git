# Szachy i ćwiczenia dla dziecka (7 lat)

Materiały do druku, A4, najlepiej w kolorze.

| Plik | Strony | Zawartość |
|---|---|---|
| `pdf/Szachowe_Wyzwania.pdf` | 8 | 9 gier szachowych z instrukcjami, diagramami i tabelą postępów |
| `pdf/Mat_w_1_ruchu.pdf` | 6 | 20 zadań „mat w 1 ruchu” na 3 poziomach, rozwiązania, dyplom |
| `pdf/Ups_cos_poszlo_nie_tak.pdf` | 9 | Zeszyt o radzeniu sobie z błędami i porażkami |

## Jak wygenerować PDF-y od nowa

W folderze `zrodla/`:

```bash
npm install
node build.js && node pdf.js szachy.html Szachowe_Wyzwania.pdf
node mates.js && node pdf.js mates.html Mat_w_1_ruchu.pdf
node oops.js  && node pdf.js oops.html Ups_cos_poszlo_nie_tak.pdf
```

Pozycje z `mates.json` sprawdza `check.py` (biblioteka `chess`: `pip install chess`).
