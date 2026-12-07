import { Prose } from '../components/Prose';
import { Parallelogram } from '../components/widgets/Parallelogram';
import { SSAExplorer, TriangleSolver } from '../components/widgets/Triangle';

const SINUSSATZ = `
In einem beliebigen Dreieck gibt es keine Hypotenuse. Trotzdem lassen sich Seiten und Winkel verbinden – über die Höhe.

Fällt man die Höhe von $C$ auf die Seite $c$, entstehen zwei rechtwinklige Dreiecke. In beiden ist die Höhe $h_c = b\\sin\\alpha = a\\sin\\beta$. Division durch $\\sin\\alpha\\sin\\beta$ liefert den **Sinussatz**:

$$ \\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma} $$

Alle drei Verhältnisse sind gleich – und zwar gleich dem Durchmesser des Umkreises $2R$. Das verbindet dieses Kapitel mit dem Kreis aus Kapitel 1.

### Wann hilft er?

- **WSW:** zwei Winkel und eine Seite. Der dritte Winkel ist $180^\\circ - \\alpha - \\beta$.
- **SSW:** zwei Seiten und ein Winkel gegenüber einer der Seiten – dazu gleich mehr.

Für SSS und SWS brauchst du den Kosinussatz.

**Beispiel.** Gegeben sind $a = 7{,}2\\,$cm, $\\alpha = 48^\\circ$ und $\\beta = 67^\\circ$. Dann ist $\\gamma = 65^\\circ$ und

$$ b = a\\cdot\\frac{\\sin\\beta}{\\sin\\alpha} = 7{,}2\\cdot\\frac{0{,}9205}{0{,}7431} \\approx 8{,}92\\,\\text{cm}, \\qquad c \\approx 8{,}78\\,\\text{cm}. $$
`;

const SINUSSATZ_NACH = `
Stelle im Rechner unten zwei Winkel und die Seite $c$ ein. Die restlichen Seiten erscheinen sofort – der Rechner arbeitet mit genau diesem Verhältnis.

> **Merke.** Der Sinussatz verknüpft immer eine Seite mit dem Winkel, der **genau gegenüber** liegt. Sortiere die Paare vor dem Einsetzen.
`;

export function SinussatzSection() {
  return (
    <>
      <Prose text={SINUSSATZ} />
      <TriangleSolver modes={['wsw']} initial={{ alpha: 48, beta: 67, c: 9 }} />
      <Prose text={SINUSSATZ_NACH} />
    </>
  );
}

const SSW = `
Bei **SSW** sind zwei Seiten und ein Winkel gegeben, der einer der beiden Seiten gegenüberliegt – zum Beispiel $a$, $b$ und $\\alpha$. Das klingt eindeutig, ist es aber nicht: Der Winkel gehört nicht zu beiden Seiten, also ist das Dreieck nicht festgelegt.

Zeichne die Grundlinie $c$, trage $\\alpha$ an und markiere $b$ – damit steht der Punkt $C$ fest. Jetzt muss die Seite $a$ von $C$ bis zur Grundlinie reichen. Der Kreis um $C$ mit Radius $a$ kann die Grundlinie

- **nicht treffen** → keine Lösung,
- **genau berühren** → eine Lösung (rechter Winkel bei $B$),
- **zweimal treffen** → zwei Lösungen,
- **einmal treffen** → eine Lösung.

Entscheidend ist die Höhe $h = b\\sin\\alpha$:

- $a < h$: keine Lösung.
- $a = h$: genau eine Lösung, nämlich $\\beta = 90^\\circ$.
- $h < a < b$: zwei Lösungen – der Kreis trifft die Grundlinie zweimal.
- $a \\ge b$: genau eine Lösung.

Ist $\\alpha \\ge 90^\\circ$, gibt es höchstens eine Lösung, denn zwei Winkel über 90° passen nicht in ein Dreieck.

> **Merke.** SSW ist der einzige Fall, in dem die Angaben nicht eindeutig sein müssen. Prüfe immer zuerst die Höhe $h = b\\sin\\alpha$.
`;

const SSW_NACH = `
### Die beiden Lösungen

Für beide Dreiecke gilt derselbe Sinuswert: $\\sin\\beta$ und $\\sin(180^\\circ-\\beta)$ sind gleich. Der Taschenrechner liefert nur den spitzen Winkel. Die zweite Lösung entsteht, indem du $\\beta' = 180^\\circ - \\beta$ nimmst und daraus $\\gamma'$ und $c'$ neu berechnest.

Im Bild oben teilen sich beide Dreiecke die Seite $b$ und den Winkel $\\alpha$; nur die Seite $a$ trifft die Grundlinie an einer anderen Stelle.
`;

export function SSWSection() {
  return (
    <>
      <Prose text={SSW} />
      <SSAExplorer />
      <Prose text={SSW_NACH} />
    </>
  );
}

const KOSINUS = `
Im rechtwinkligen Dreieck gilt $a^2 = b^2 + c^2$. Der Kosinussatz erweitert das um den Winkel zwischen $b$ und $c$:

$$ a^2 = b^2 + c^2 - 2bc\\cos\\alpha $$

### Woher kommt das?

Lege das Dreieck in ein Koordinatensystem: $A$ in den Ursprung, $B$ auf die x-Achse bei $(c \\mid 0)$. Dann liegt $C$ bei $(b\\cos\\alpha \\mid b\\sin\\alpha)$ – hier taucht der Einheitskreis auf. Der Abstand zwischen $B$ und $C$ ist $a$:

$$ a^2 = (b\\cos\\alpha - c)^2 + (b\\sin\\alpha)^2 = b^2 + c^2 - 2bc\\cos\\alpha $$

Für $\\alpha = 90^\\circ$ ist $\\cos\\alpha = 0$ und der Satz wird zum Pythagoras.

### Nach einem Winkel auflösen

$$ \\cos\\alpha = \\frac{b^2 + c^2 - a^2}{2bc} $$

**Beispiel.** $a = 5$, $b = 6$, $c = 7$ (in cm): $\\cos\\alpha = \\frac{36+49-25}{84} = \\frac{60}{84} \\approx 0{,}714$, also $\\alpha \\approx 44{,}4^\\circ$. Entsprechend $\\beta \\approx 57{,}1^\\circ$ und $\\gamma \\approx 78{,}5^\\circ$.
`;

const KOSINUS_NACH = `
> **Merke.** Drei Seiten (SSS) → Kosinussatz für den ersten Winkel. Zwei Seiten und der eingeschlossene Winkel (SWS) → Kosinussatz für die dritte Seite. Danach geht es mit dem Sinussatz weiter.
`;

export function KosinussatzSection() {
  return (
    <>
      <Prose text={KOSINUS} />
      <TriangleSolver />
      <Prose text={KOSINUS_NACH} />
    </>
  );
}

const FLAECHEN = `
### Dreiecksfläche über den Sinus

Die Höhe auf $c$ ist $h_c = b\\sin\\alpha$. Damit ist die Fläche:

$$ A = \\tfrac12 c\\cdot b\\sin\\alpha = \\tfrac12 bc\\sin\\alpha $$

Zwei Seiten und der eingeschlossene Winkel genügen also – ganz ohne Höhe.

**Beispiel.** $b = 6\\,$cm, $c = 7\\,$cm und $\\alpha = 60^\\circ$: $A = \\tfrac12\\cdot6\\cdot7\\cdot\\sin60^\\circ \\approx 18{,}19\\,$cm².

### Parallelogramm

Ein Parallelogramm ist ein doppeltes Dreieck. Mit der Grundseite $b$ und der schrägen Seite $c$ gilt:

$$ A = b\\cdot c\\cdot\\sin\\alpha $$

Auch die Diagonalen lassen sich mit dem Kosinussatz berechnen. Sie schließen die Winkel $\\alpha$ bzw. $180^\\circ - \\alpha$ ein:

$$ e^2 = b^2 + c^2 + 2bc\\cos\\alpha, \\qquad f^2 = b^2 + c^2 - 2bc\\cos\\alpha $$

> **Merke.** Sinus für Flächen, Kosinus für Diagonalen – beide kommen aus demselben Dreieck.
`;

export function FlaechenSection() {
  return (
    <>
      <Prose text={FLAECHEN} />
      <Parallelogram />
    </>
  );
}
