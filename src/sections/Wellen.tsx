import { Prose } from '../components/Prose';
import { ParameterLab, SineCosinePlot } from '../components/widgets/Wave';

const WELLEN = `
Lässt man den Winkel $\\varphi$ über $360^\\circ$ hinauslaufen, wiederholt sich die Position auf dem Kreis. Aus $\\sin\\varphi$ und $\\cos\\varphi$ werden dadurch **periodische Funktionen**.

- Definitionsbereich: alle Winkel
- Wertebereich: $[-1;\\,1]$
- Periode: $360^\\circ$ bzw. $2\\pi$

$$ f(x) = \\sin x, \\qquad g(x) = \\cos x $$

Beide Graphen sind wellenförmig und im Prinzip dieselbe Kurve:

$$ \\cos x = \\sin\\left(x + 90^\\circ\\right) = \\sin\\left(x + \\tfrac{\\pi}{2}\\right) $$

Der Kosinus ist also um eine Viertelperiode nach links verschoben. Der Sinus startet bei $0$ und steigt, der Kosinus startet bei $1$ und fällt.

### Eigenschaften

- $\\sin$ ist punktsymmetrisch zum Ursprung: $\\sin(-x) = -\\sin x$.
- $\\cos$ ist achsensymmetrisch zur y-Achse: $\\cos(-x) = \\cos x$.
- Beide haben Nullstellen im Abstand von $180^\\circ$.

> **Merke.** Die Welle ist die Kreisbewegung, aufgeschrieben über den Winkel – deshalb beschreibt sie Schwingungen, Wellen, Töne und Wechselstrom.
`;

const WELLEN_NACH = `
Der Graph zeigt beide Funktionen über zwei volle Perioden. Bei $0^\\circ$ startet der Sinus bei $0$, der Kosinus bei $1$; bei $90^\\circ$ ist es genau umgekehrt. Zwischen $-1$ und $1$ bleibt alles – die Amplitude ist $1$.
`;

export function WellenSection() {
  return (
    <>
      <Prose text={WELLEN} />
      <SineCosinePlot />
      <Prose text={WELLEN_NACH} />
    </>
  );
}

const PARAMETER = `
Die allgemeine Form in diesem Lernpfad ist

$$ f(x) = a\\cdot\\sin(b\\cdot x - d) + e $$

Jeder Buchstabe verändert die Welle auf eine eigene Art.

- **$a$ – Amplitude:** Die Welle schwingt um $|a|$ nach oben und unten. Ein negatives $a$ spiegelt sie zusätzlich an der x-Achse.
- **$b$ – Periode:** Die Periodenlänge beträgt $\\frac{360^\\circ}{|b|}$ (im Bogenmaß $\\frac{2\\pi}{|b|}$). $b > 1$ staucht, $0 < b < 1$ streckt waagerecht.
- **$d$ – Verschiebung:** Der Term $bx - d$ ist null bei $x = \\frac{d}{b}$. Die Welle ist also um $\\frac{d}{b}$ nach rechts verschoben – bei negativem $d$ nach links.
- **$e$ – Mittellinie:** Der Graph wird um $e$ nach oben oder unten verschoben. Die Mittellinie liegt bei $y = e$.

Damit ist der Wertebereich $[e - |a|;\\, e + |a|]$.

### Die Klammer-Schreibweise

Klammert man $b$ aus, wird die Verschiebung sichtbar:

$$ a\\cdot\\sin(bx - d) + e = a\\cdot\\sin\\left(b\\left(x - \\tfrac{d}{b}\\right)\\right) + e $$

Die Verschiebung ist also $\\frac{d}{b}$ – nicht $d$. Das ist der häufigste Fehler.

**Beispiel.** $f(x) = 2\\sin\\left(3x - 90^\\circ\\right) + 1$: Amplitude $2$, Periode $120^\\circ$, Verschiebung $30^\\circ$ nach rechts, Mittellinie $y = 1$. Der Wertebereich ist $[-1;\\,3]$.

> **Merke.** $a$ und $e$ wirken senkrecht, $b$ und $d$ waagerecht. Erst strecken bzw. stauchen, dann verschieben.
`;

const PARAMETER_NACH = `
### Systematisch zum Graphen

1. **Amplitude und Spiegelung:** $|a|$ einzeichnen, bei negativem $a$ nach unten statt nach oben starten.
2. **Periode:** $\\frac{360^\\circ}{|b|}$ berechnen und die vier Marken (Start, Maximum, Null, Minimum) passend setzen.
3. **Verschiebung:** den Startpunkt um $\\frac{d}{b}$ verschieben.
4. **Mittellinie:** alles um $e$ anheben oder absenken.

> **Merke.** $b$ und $d$ gemeinsam legen die Lage fest. Wer nur $d$ abliest, verschiebt die Welle fast immer zu weit.
`;

export function ParameterSection() {
  return (
    <>
      <Prose text={PARAMETER} />
      <ParameterLab />
      <Prose text={PARAMETER_NACH} />
    </>
  );
}
