import { Prose } from '../components/Prose';
import { ArcChord, CircleLine } from '../components/widgets/Circle';
import { RegularPolygon } from '../components/widgets/Polygon';

const GERADEN_INTRO = `
Ein Kreis und eine Gerade können sich auf drei Arten treffen. Entscheidend ist nicht der Winkel der Geraden, sondern ihr **Abstand $d$ vom Mittelpunkt $M$** – verglichen mit dem Radius $r$.

- **Passante:** $d > r$. Die Gerade geht am Kreis vorbei, es gibt keinen gemeinsamen Punkt.
- **Tangente:** $d = r$. Die Gerade berührt den Kreis in genau einem Punkt.
- **Sekante:** $d < r$. Die Gerade schneidet den Kreis in zwei Punkten.
- **Zentrale:** $d = 0$. Eine Sekante durch den Mittelpunkt – sie enthält einen Durchmesser.

> **Merke.** Die Tangente steht senkrecht auf dem Radius, der zum Berührpunkt führt. Dieser rechte Winkel ist der Einstieg in alle folgenden Rechnungen.
`;

const GERADEN_SEHNE = `
### Die Sehne ausrechnen

Eine Sekante schneidet zwei Punkte aus dem Kreis. Die Strecke dazwischen heißt **Sehne**. Zusammen mit dem Mittelpunkt bildet sie ein gleichschenkliges Dreieck mit den Schenkeln $r$ und der Basis $s$.

Der Abstand $d$ steht senkrecht auf der Sehne und halbiert sie. Damit gilt im rechtwinkligen Dreieck:

$$ \\left(\\tfrac{s}{2}\\right)^2 + d^2 = r^2 \\quad\\Longrightarrow\\quad s = 2\\sqrt{r^2 - d^2} $$

**Beispiel.** Ein Kreis mit $r = 5\\,$cm wird von einer Sekante im Abstand $d = 3\\,$cm geschnitten. Dann ist die halbe Sehne $\\sqrt{25 - 9} = 4\\,$cm und die ganze Sehne $8\\,$cm lang – das klassische 3-4-5-Dreieck.

Sobald ein Winkel ins Spiel kommt, reicht der Pythagoras nicht mehr. Dann übernimmt der Sinus.
`;

export function GeradenSection() {
  return (
    <>
      <Prose text={GERADEN_INTRO} />
      <CircleLine />
      <Prose text={GERADEN_SEHNE} />
    </>
  );
}

const BOGEN_INTRO = `
Jetzt kommt der **Mittelpunktswinkel** $\\varphi$ ins Spiel. Er beschreibt, wie weit zwei Radien auseinanderliegen – und damit, welchen Teil des Kreises wir betrachten.

### Bogenlänge

Der volle Umfang ist $2\\pi r$ und entspricht $360^\\circ$. Ein Winkel $\\varphi$ nimmt also den Bruchteil $\\varphi/360^\\circ$ davon ein:

$$ b = 2\\pi r \\cdot \\frac{\\varphi}{360^\\circ} $$

Im **Bogenmaß** (Kapitel 3) wird daraus die besonders einfache Form $b = r\\cdot\\varphi$.

### Sehne und Höhe

Die Sehne gehört zu einem gleichschenkligen Dreieck aus zwei Radien. Halbiert man es, entsteht ein rechtwinkliges Dreieck mit dem halben Winkel $\\varphi/2$:

$$ s = 2r\\sin\\left(\\frac{\\varphi}{2}\\right) $$

Der Abstand vom Mittelpunkt zur Sehne ist $r\\cos(\\varphi/2)$. Der Rest bis zum Bogen ist die **Segmenthöhe**:

$$ h = r - r\\cos\\left(\\frac{\\varphi}{2}\\right) $$
`;

const BOGEN_REST = `
### Flächen

Die Sektorfläche ist der Bruchteil der Kreisfläche. Das Kreissegment ist der Sektor minus das Dreieck aus den beiden Radien:

$$ A_{\\text{Sektor}} = \\pi r^2 \\cdot \\frac{\\varphi}{360^\\circ}, \\qquad A_{\\text{Segment}} = \\tfrac12 r^2\\left(\\varphi_{\\text{rad}} - \\sin\\varphi\\right) $$

**Beispiel.** Ein Kreis mit $r = 10\\,$m und $\\varphi = 60^\\circ$: Der Bogen ist $10\\pi/3 \\approx 10{,}47\\,$m lang, die Sehne $2\\cdot10\\cdot\\sin30^\\circ = 10\\,$m, die Segmenthöhe $10(1-\\cos30^\\circ) \\approx 1{,}34\\,$m. Die Sektorfläche beträgt $52{,}36\\,$m², das Segment noch $9{,}06\\,$m².

> **Merke.** Bogen, Sehne und Höhe sind drei verschiedene Wege durch dasselbe gleichschenklige Dreieck – je nachdem, ob du den Bogen, die Grundlinie oder den Abstand brauchst.
`;

export function BogenSection() {
  return (
    <>
      <Prose text={BOGEN_INTRO} />
      <ArcChord />
      <Prose text={BOGEN_REST} />
    </>
  );
}

const VIELECKE = `
Ein regelmäßiges Vieleck besteht aus $n$ gleichen Dreiecken: zwei Radien zum Umkreis und eine Seite. Der Winkel am Mittelpunkt ist $360^\\circ/n$.

Mit dem halben Dreieck (rechtwinklig) bekommst du alle Größen:

$$ s = 2r\\sin\\left(\\frac{180^\\circ}{n}\\right), \\qquad h = r\\cos\\left(\\frac{180^\\circ}{n}\\right) $$

$h$ ist der Abstand vom Mittelpunkt zur Seite, also der Inkreisradius. Die Fläche summiert sich aus $n$ Dreiecken:

$$ A = n\\cdot \\tfrac12 \\cdot s \\cdot h = \\tfrac12 n r^2 \\sin\\left(\\frac{360^\\circ}{n}\\right) $$

**Beispiel Zehneck.** Mit $r = 5\\,$cm ist der Mittelpunktswinkel $36^\\circ$ und die Seite $s = 10\\sin18^\\circ \\approx 3{,}09\\,$cm. Die Höhe ist $5\\cos18^\\circ \\approx 4{,}76\\,$cm, die Fläche $\\tfrac12\\cdot10\\cdot25\\cdot\\sin36^\\circ \\approx 73{,}47\\,$cm².
`;

const ERDKRUEMMUNG = `
### Erdkrümmung

Die Erde ist fast eine Kugel. Von einem Turm der Höhe $h$ reicht der Blick bis zum **Horizont**. Der Blickstrahl ist eine Tangente an die Erdkugel, der Radius zum Horizont steht also senkrecht darauf. Mit dem Satz des Pythagoras:

$$ (R+h)^2 = R^2 + s^2 \\quad\\Longrightarrow\\quad s = \\sqrt{2Rh + h^2} $$

Alternativ über den Mittelpunktswinkel $\\varphi$: $\\cos\\varphi = \\frac{R}{R+h}$, die Bogenlänge ist $R\\varphi$.

**Beispiel.** Mit $R = 6371\\,$km und $h = 100\\,$m $= 0{,}1\\,$km folgt $s \\approx \\sqrt{2\\cdot6371\\cdot0{,}1} \\approx 35{,}7\\,$km. Der Horizont liegt also nur rund 36 km entfernt.

> **Merke.** Die Tangente am Kreis ist die mathematische Form von „geradeaus schauen“: Sie berührt die Erde im Horizont und steht senkrecht auf dem Radius.
`;

export function VieleckeSection() {
  return (
    <>
      <Prose text={VIELECKE} />
      <RegularPolygon />
      <Prose text={ERDKRUEMMUNG} />
    </>
  );
}
