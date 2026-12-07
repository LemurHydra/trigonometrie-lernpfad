import { Prose } from '../components/Prose';
import { RadianDial, UnitCircle } from '../components/widgets/UnitCircle';

const EINHEITSKREIS = `
Bisher waren Winkel nur Größen an Figuren. Jetzt wird daraus eine **Position**.

Der **Einheitskreis** ist ein Kreis mit Radius 1 um den Ursprung. Ein Strahl vom Ursprung schließt mit der positiven x-Achse den Winkel $\\varphi$ ein. Der Schnittpunkt mit dem Kreis hat die Koordinaten

$$ P(\\varphi) = (\\cos\\varphi \\mid \\sin\\varphi). $$

Der x-Wert ist der Kosinus, der y-Wert der Sinus. Das ist die Definition – für alle Winkel, nicht nur für spitze.

### Vorzeichen

- 1. Quadrant ($0^\\circ$–$90^\\circ$): $x > 0$, $y > 0$
- 2. Quadrant ($90^\\circ$–$180^\\circ$): $x < 0$, $y > 0$
- 3. Quadrant ($180^\\circ$–$270^\\circ$): $x < 0$, $y < 0$
- 4. Quadrant ($270^\\circ$–$360^\\circ$): $x > 0$, $y < 0$

### Pythagoras im Kreis

Der Punkt liegt auf dem Kreis mit Radius 1, also:

$$ \\sin^2\\varphi + \\cos^2\\varphi = 1 $$

Damit kannst du aus einem Wert den anderen berechnen – bis auf das Vorzeichen, das der Quadrant liefert.

### Tangens

Der Tangens ist das Verhältnis der beiden Koordinaten: $\\tan\\varphi = \\frac{\\sin\\varphi}{\\cos\\varphi}$. Er entspricht der Steigung des Strahls – und ist nicht definiert, wenn $\\cos\\varphi = 0$, also bei $90^\\circ$ und $270^\\circ$.
`;

const EINHEITSKREIS_NACH = `
Ziehe den Punkt am Kreis entlang und beobachte, wie $\\cos\\varphi$ und $\\sin\\varphi$ ihre Vorzeichen wechseln. Genau diese Bewegung erzeugt später die Wellen in Kapitel 4.

> **Merke.** Der Einheitskreis ist die Brücke zwischen Dreiecken und Funktionen: Jeder Winkel liefert einen Punkt, jeder Punkt liefert das Wertepaar $(\\cos\\varphi \\mid \\sin\\varphi)$.
`;

export function EinheitskreisSection() {
  return (
    <>
      <Prose text={EINHEITSKREIS} />
      <UnitCircle />
      <Prose text={EINHEITSKREIS_NACH} />
    </>
  );
}

const BOGENMASS = `
Ein Winkel lässt sich auf zwei Arten messen: mit Grad oder mit der Länge des Bogens, den er am Einheitskreis markiert.

Eine volle Drehung ist $360^\\circ$ – und der Umfang des Einheitskreises ist $2\\pi\\cdot1 = 2\\pi$. Also gilt:

$$ 360^\\circ \\;\\widehat{=}\\; 2\\pi\\ \\text{rad}, \\qquad 180^\\circ \\;\\widehat{=}\\; \\pi\\ \\text{rad} $$

Die Umrechnung:

$$ \\varphi_{\\text{rad}} = \\varphi_{\\text{Grad}} \\cdot \\frac{\\pi}{180^\\circ}, \\qquad \\varphi_{\\text{Grad}} = \\varphi_{\\text{rad}} \\cdot \\frac{180^\\circ}{\\pi} $$

### Warum Radiant?

Weil dann die Bogenlänge direkt der Winkel ist: Am Einheitskreis gilt $b = \\varphi_{\\text{rad}}$. Das Bogenmaß ist eine Länge geteilt durch eine Länge, also eine reine Zahl – deshalb steht oft keine Einheit dahinter.

Wichtige Werte:

- $30^\\circ = \\pi/6$
- $45^\\circ = \\pi/4$
- $60^\\circ = \\pi/3$
- $90^\\circ = \\pi/2$
- $180^\\circ = \\pi$
- $270^\\circ = 3\\pi/2$
- $360^\\circ = 2\\pi$

**Beispiel.** $72^\\circ$ sind $72\\cdot\\pi/180 = 2\\pi/5$ rad. Am Einheitskreis ist der Bogen also $2\\pi/5 \\approx 1{,}257$ lang; bei einem Radius von $5\\,$cm wären es $6{,}28\\,$cm.
`;

const BOGENMASS_NACH = `
Der Balken im Bild ist der abgerollte Bogen: Seine Länge ist genau der Winkel im Bogenmaß. Bei $180^\\circ$ ist er halb so lang wie der ganze Umfang $2\\pi$.

> **Merke.** Grad und Bogenmaß beschreiben denselben Winkel. In der Analysis und in der Physik rechnet man mit Radiant, weil dann Ableitungen und Bogenlängen ohne Umrechnungsfaktor funktionieren.
`;

export function BogenmassSection() {
  return (
    <>
      <Prose text={BOGENMASS} />
      <RadianDial />
      <Prose text={BOGENMASS_NACH} />
    </>
  );
}
