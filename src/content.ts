export type Question = {
  id: string;
  prompt: string;
  options: string[];
  correct: number;
  why: string;
};

export type Section = {
  id: string;
  chapterId: string;
  title: string;
  lede: string;
};

export type Chapter = {
  id: string;
  number: string;
  title: string;
  blurb: string;
  topics: string[];
  sections: Section[];
};

export const chapters: Chapter[] = [
  {
    id: 'kreise',
    number: '1',
    title: 'Kreise & Figuren',
    blurb:
      'Geraden, Bögen und regelmäßige Vielecke: Hier lernst du die Figuren kennen, an denen Sinus und Kosinus zuerst auftauchen.',
    topics: ['Tangente & Sekante', 'Bogen & Sehne', 'Zehneck', 'Erdkrümmung'],
    sections: [
      {
        id: 'geraden',
        chapterId: 'kreise',
        title: 'Geraden am Kreis',
        lede: 'Tangente, Sekante, Passante, Zentrale: Vier Begriffe, die sich mit einem einzigen Abstand unterscheiden lassen.',
      },
      {
        id: 'bogen-sehne',
        chapterId: 'kreise',
        title: 'Kreisbogen & Sehne',
        lede: 'Aus Radius und Mittelpunktswinkel werden Bogenlänge, Sehne, Höhe und Fläche – der erste Auftritt von Sinus und Kosinus.',
      },
      {
        id: 'vielecke',
        chapterId: 'kreise',
        title: 'Regelmäßige Vielecke',
        lede: 'Zehneck, Zwölfeck und die Krümmung der Erde: Sinus und Kosinus direkt an der Figur.',
      },
    ],
  },
  {
    id: 'dreiecke',
    number: '2',
    title: 'Beliebige Dreiecke',
    blurb:
      'Rechtwinklige Dreiecke sind nur der Anfang. Sinus- und Kosinussatz öffnen jedes Dreieck – auch ohne rechten Winkel.',
    topics: ['Sinussatz', 'SSW-Fall', 'Kosinussatz', 'Flächen'],
    sections: [
      {
        id: 'sinussatz',
        chapterId: 'dreiecke',
        title: 'Der Sinussatz',
        lede: 'Seitenlängen und ihre Gegenwinkel ins Verhältnis setzen – in jedem Dreieck, nicht nur im rechtwinkligen.',
      },
      {
        id: 'ssw',
        chapterId: 'dreiecke',
        title: 'Sonderfall SSW',
        lede: 'Zwei Seiten und ein gegenüberliegender Winkel – und plötzlich sind zwei verschiedene Dreiecke möglich.',
      },
      {
        id: 'kosinussatz',
        chapterId: 'dreiecke',
        title: 'Der Kosinussatz',
        lede: 'Das verallgemeinerte Pythagoras-Rezept für drei Seiten oder zwei Seiten mit eingeschlossenem Winkel.',
      },
      {
        id: 'flaeche-vierecke',
        chapterId: 'dreiecke',
        title: 'Flächen & Vierecke',
        lede: 'Dreiecksflächen über den Sinus, Parallelogramme und ihre Diagonalen über den Kosinussatz.',
      },
    ],
  },
  {
    id: 'einheitskreis',
    number: '3',
    title: 'Einheitskreis & Bogenmaß',
    blurb:
      'Ein Kreis mit Radius 1 verwandelt Winkel in Koordinaten. Damit wird aus Trigonometrie eine Funktion.',
    topics: ['cos & sin', 'Koordinaten', 'Radiant', 'Umrechnen'],
    sections: [
      {
        id: 'einheitskreis',
        chapterId: 'einheitskreis',
        title: 'Der Einheitskreis',
        lede: 'Ein Punkt auf dem Kreis, ein Winkel, zwei Koordinaten: $x = \\cos\\varphi$, $y = \\sin\\varphi$.',
      },
      {
        id: 'bogenmass',
        chapterId: 'einheitskreis',
        title: 'Gradmaß & Bogenmaß',
        lede: 'Warum 180° dasselbe ist wie π – und was die Bogenlänge damit zu tun hat.',
      },
    ],
  },
  {
    id: 'funktionen',
    number: '4',
    title: 'Wellen & Parameter',
    blurb:
      'Sinus und Kosinus als Funktionen über alle Winkel: regelmäßige Wellen, die sich stauchen, strecken und verschieben lassen.',
    topics: ['Periode', 'Amplitude', 'Phasenverschiebung', 'a · sin(bx − d) + e'],
    sections: [
      {
        id: 'wellen',
        chapterId: 'funktionen',
        title: 'Sinus- & Kosinuswelle',
        lede: 'Aus der Drehung am Kreis wird eine Welle, die sich alle 360° wiederholt und zwischen −1 und 1 pendelt.',
      },
      {
        id: 'parameter',
        chapterId: 'funktionen',
        title: 'Parameter a, b, d, e',
        lede: 'Stauchen, strecken, spiegeln und verschieben: die allgemeine Form $f(x) = a\\cdot\\sin(bx - d) + e$.',
      },
    ],
  },
];

export const sections: Section[] = chapters.flatMap((chapter) => chapter.sections);

export const chapterOf = (section: Section): Chapter =>
  chapters.find((chapter) => chapter.id === section.chapterId) ?? chapters[0];

export const quiz: Record<string, Question[]> = {
  geraden: [
    {
      id: 'geraden-1',
      prompt:
        'Eine Gerade hat vom Mittelpunkt eines Kreises ($r = 4\\,$cm) den Abstand $4\\,$cm. Wie liegt sie zum Kreis?',
      options: [
        'Sekante – sie schneidet den Kreis in zwei Punkten',
        'Tangente – sie berührt den Kreis in genau einem Punkt',
        'Passante – sie geht ohne Berührung am Kreis vorbei',
        'Zentrale – sie verläuft durch den Mittelpunkt',
      ],
      correct: 1,
      why: 'Abstand $d = r$ bedeutet genau einen gemeinsamen Punkt: Die Gerade ist eine Tangente und steht senkrecht auf dem Radius zum Berührpunkt.',
    },
    {
      id: 'geraden-2',
      prompt:
        'Ein Kreis hat $r = 5\\,$cm. Eine Sekante verläuft im Abstand $d = 3\\,$cm vom Mittelpunkt. Wie lang ist die Sehne?',
      options: ['$4\\,$cm', '$6\\,$cm', '$8\\,$cm', '$10\\,$cm'],
      correct: 2,
      why: 'Die halbe Sehne ist $\\sqrt{r^2 - d^2} = \\sqrt{25 - 9} = 4\\,$cm. Die ganze Sehne ist also $2 \\cdot 4 = 8\\,$cm lang.',
    },
  ],
  'bogen-sehne': [
    {
      id: 'bogen-1',
      prompt:
        'Ein Kreis mit $r = 10\\,$m hat einen Mittelpunktswinkel von $60^\\circ$. Wie lang ist der zugehörige Bogen?',
      options: ['$\\approx 5,24\\,$m', '$\\approx 10,47\\,$m', '$\\approx 20,94\\,$m', '$\\approx 60\\,$m'],
      correct: 1,
      why: 'Der Bogen ist der Bruchteil $\\tfrac{60}{360}$ des Umfangs: $b = 2\\pi r \\cdot \\tfrac{60}{360} = 2\\pi \\cdot 10 \\cdot \\tfrac16 \\approx 10,47\\,$m.',
    },
    {
      id: 'bogen-2',
      prompt:
        'Wie hängt die Sehnenlänge $s$ mit Radius $r$ und Mittelpunktswinkel $\\varphi$ zusammen?',
      options: [
        '$s = 2r\\sin\\left(\\tfrac{\\varphi}{2}\\right)$',
        '$s = r\\sin\\varphi$',
        '$s = 2r\\cos\\left(\\tfrac{\\varphi}{2}\\right)$',
        '$s = r\\varphi$',
      ],
      correct: 0,
      why: 'Halbiert man das gleichschenklige Dreieck aus zwei Radien und der Sehne, ist die halbe Sehne die Gegenkathete zum halben Winkel: $\\tfrac{s}{2} = r\\sin\\left(\\tfrac{\\varphi}{2}\\right)$.',
    },
  ],
  vielecke: [
    {
      id: 'vielecke-1',
      prompt:
        'Ein regelmäßiges Zehneck hat den Umkreisradius $r = 5\\,$cm. Wie lang ist eine Seite?',
      options: ['$\\approx 1,55\\,$cm', '$\\approx 3,09\\,$cm', '$\\approx 4,76\\,$cm', '$\\approx 5,00\\,$cm'],
      correct: 1,
      why: 'Der Mittelpunktswinkel ist $36^\\circ$, das halbe Dreieck liefert $s = 2r\\sin(18^\\circ) = 10 \\cdot 0,309 \\approx 3,09\\,$cm.',
    },
    {
      id: 'vielecke-2',
      prompt:
        'Welche Formel gibt den Flächeninhalt eines regelmäßigen $n$-Ecks mit Umkreisradius $r$ an?',
      options: [
        '$A = \\tfrac12 n r^2 \\sin\\left(\\tfrac{360^\\circ}{n}\\right)$',
        '$A = n r^2 \\cos\\left(\\tfrac{360^\\circ}{n}\\right)$',
        '$A = \\tfrac12 n r^2 \\cos\\left(\\tfrac{180^\\circ}{n}\\right)$',
        '$A = 2\\pi r$',
      ],
      correct: 0,
      why: 'Das Vieleck zerfällt in $n$ gleiche Dreiecke mit den Seiten $r$, $r$ und dem Winkel $\\tfrac{360^\\circ}{n}$. Jedes hat die Fläche $\\tfrac12 r^2 \\sin\\left(\\tfrac{360^\\circ}{n}\\right)$.',
    },
  ],
  sinussatz: [
    {
      id: 'sinussatz-1',
      prompt:
        'Im Dreieck gilt $\\alpha = 30^\\circ$, $\\beta = 90^\\circ$ und $a = 5\\,$cm. Wie lang ist $b$?',
      options: ['$2,5\\,$cm', '$5\\,$cm', '$8,66\\,$cm', '$10\\,$cm'],
      correct: 3,
      why: 'Aus $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$ folgt $b = a\\cdot\\tfrac{\\sin\\beta}{\\sin\\alpha} = 5\\cdot\\tfrac{1}{0,5} = 10\\,$cm.',
    },
    {
      id: 'sinussatz-2',
      prompt: 'Wann bringt dich der Sinussatz direkt ans Ziel?',
      options: [
        'Wenn zwei Winkel und eine Seite bekannt sind',
        'Wenn alle drei Seiten bekannt sind',
        'Wenn zwei Seiten und der eingeschlossene Winkel bekannt sind',
        'Nur in rechtwinkligen Dreiecken',
      ],
      correct: 0,
      why: 'Bei zwei Winkeln ist der dritte sofort klar, und mit einer bekannten Seite lassen sich die übrigen über die Seitenverhältnisse berechnen. Für SSS und SWS brauchst du den Kosinussatz.',
    },
  ],
  ssw: [
    {
      id: 'ssw-1',
      prompt:
        'Gegeben sind $a = 4\\,$cm, $b = 6\\,$cm und $\\alpha = 30^\\circ$ (Winkel gegenüber von $a$). Wie viele Dreiecke gibt es?',
      options: ['Keine Lösung', 'Genau eine Lösung', 'Zwei Lösungen', 'Unendlich viele Lösungen'],
      correct: 2,
      why: 'Die Höhe ist $h = b\\sin\\alpha = 3\\,$cm. Es gilt $h < a < b$, also trifft der Kreis um $C$ die Grundlinie zweimal – zwei verschiedene Dreiecke.',
    },
    {
      id: 'ssw-2',
      prompt: 'In welchem Fall hat die SSW-Aufgabe keine Lösung?',
      options: [
        'Wenn $a > b$ ist',
        'Wenn $a < h = b\\sin\\alpha$ ist',
        'Wenn $\\alpha = 90^\\circ$ ist',
        'Wenn $a$ genau so lang ist wie $b$',
      ],
      correct: 1,
      why: 'Reicht die Seite $a$ nicht bis zur Höhe $h$ heran, erreicht sie die Grundlinie nie: Es entsteht kein Dreieck.',
    },
  ],
  kosinussatz: [
    {
      id: 'kosinussatz-1',
      prompt:
        'Welche Gleichung ist der Kosinussatz für die Seite $a$ im Dreieck mit den Winkeln $\\alpha, \\beta, \\gamma$?',
      options: [
        '$a^2 = b^2 + c^2 - 2bc\\cos\\alpha$',
        '$a^2 = b^2 + c^2 + 2bc\\sin\\alpha$',
        '$a = b + c - 2bc\\cos\\alpha$',
        '$a^2 = b^2 - c^2 + 2bc\\cos\\beta$',
      ],
      correct: 0,
      why: 'Gegenüber von $a$ liegt der Winkel $\\alpha$, und genau er steht im Kosinus-Term. Für $\\alpha = 90^\\circ$ bleibt $a^2 = b^2 + c^2$ – der Satz des Pythagoras.',
    },
    {
      id: 'kosinussatz-2',
      prompt:
        'Ein Dreieck hat $a = 5\\,$cm, $b = 6\\,$cm und $c = 7\\,$cm. Wie groß ist $\\alpha$?',
      options: ['$\\approx 44,4^\\circ$', '$\\approx 57,1^\\circ$', '$\\approx 78,5^\\circ$', '$60^\\circ$'],
      correct: 0,
      why: '$\\cos\\alpha = \\tfrac{b^2 + c^2 - a^2}{2bc} = \\tfrac{36 + 49 - 25}{84} \\approx 0,714$, also $\\alpha \\approx 44,4^\\circ$.',
    },
  ],
  'flaeche-vierecke': [
    {
      id: 'flaeche-1',
      prompt:
        'Ein Dreieck hat die Seiten $b$ und $c$ sowie den eingeschlossenen Winkel $\\alpha$. Wie groß ist seine Fläche?',
      options: [
        '$A = \\tfrac12 bc\\sin\\alpha$',
        '$A = bc\\sin\\alpha$',
        '$A = \\tfrac12 bc\\cos\\alpha$',
        '$A = \\tfrac12 (b + c)\\sin\\alpha$',
      ],
      correct: 0,
      why: 'Der Sinus liefert die Höhe auf eine der beiden Seiten: $h_c = b\\sin\\alpha$. Damit ist $A = \\tfrac12 c\\cdot b\\sin\\alpha$.',
    },
    {
      id: 'flaeche-2',
      prompt:
        'Ein Parallelogramm hat $b = 8\\,$cm, $c = 5\\,$cm und den Innenwinkel $\\alpha = 50^\\circ$. Wie groß ist die Fläche?',
      options: ['$25\\,$cm²', '$30,6\\,$cm²', '$40\\,$cm²', '$61,3\\,$cm²'],
      correct: 1,
      why: '$A = b\\,c\\sin\\alpha = 8 \\cdot 5 \\cdot \\sin 50^\\circ \\approx 40 \\cdot 0,766 \\approx 30,6\\,$cm².',
    },
  ],
  einheitskreis: [
    {
      id: 'einheitskreis-1',
      prompt: 'Welche Koordinaten hat der Punkt auf dem Einheitskreis bei $120^\\circ$?',
      options: [
        '$(0,5 \\mid 0,87)$',
        '$(-0,5 \\mid 0,87)$',
        '$(-0,87 \\mid 0,5)$',
        '$(0,87 \\mid -0,5)$',
      ],
      correct: 1,
      why: '$\\cos 120^\\circ = -0,5$ (x-Wert) und $\\sin 120^\\circ = \\tfrac{\\sqrt3}{2} \\approx 0,87$ (y-Wert). Im zweiten Quadranten ist x negativ, y positiv.',
    },
    {
      id: 'einheitskreis-2',
      prompt: 'Welche Beziehung gilt für jeden Winkel $\\varphi$ auf dem Einheitskreis?',
      options: [
        '$\\sin^2\\varphi + \\cos^2\\varphi = 1$',
        '$\\sin\\varphi + \\cos\\varphi = 1$',
        '$\\sin^2\\varphi - \\cos^2\\varphi = 1$',
        '$\\sin\\varphi \\cdot \\cos\\varphi = 1$',
      ],
      correct: 0,
      why: 'Der Punkt $(\\cos\\varphi \\mid \\sin\\varphi)$ liegt auf dem Kreis mit Radius 1. Mit Pythagoras folgt $\\cos^2\\varphi + \\sin^2\\varphi = 1$.',
    },
  ],
  bogenmass: [
    {
      id: 'bogenmass-1',
      prompt: 'Welchem Bogenmaß entspricht $60^\\circ$?',
      options: ['$\\tfrac{\\pi}{6}$', '$\\tfrac{\\pi}{3}$', '$\\tfrac{\\pi}{2}$', '$\\tfrac{2\\pi}{3}$'],
      correct: 1,
      why: '$60^\\circ \\cdot \\tfrac{\\pi}{180^\\circ} = \\tfrac{60\\pi}{180} = \\tfrac{\\pi}{3}$.',
    },
    {
      id: 'bogenmass-2',
      prompt: 'Welcher Winkel gehört zu $\\tfrac{3\\pi}{4}$?',
      options: ['$45^\\circ$', '$120^\\circ$', '$135^\\circ$', '$270^\\circ$'],
      correct: 2,
      why: '$\\tfrac{3\\pi}{4}$ im Bogenmaß sind $\\tfrac34 \\cdot 180^\\circ = 135^\\circ$.',
    },
  ],
  wellen: [
    {
      id: 'wellen-1',
      prompt: 'Welche Periode hat die Funktion $f(x) = \\sin x$?',
      options: ['$90^\\circ$ bzw. $\\tfrac{\\pi}{2}$', '$180^\\circ$ bzw. $\\pi$', '$360^\\circ$ bzw. $2\\pi$', '$720^\\circ$ bzw. $4\\pi$'],
      correct: 2,
      why: 'Nach einer vollen Drehung um den Einheitskreis wiederholt sich alles: $360^\\circ$ bzw. $2\\pi$.',
    },
    {
      id: 'wellen-2',
      prompt: 'Wie entsteht der Kosinusgraph aus dem Sinusgraphen?',
      options: [
        'Verschiebung um $90^\\circ$ nach links',
        'Verschiebung um $90^\\circ$ nach rechts',
        'Verschiebung um $180^\\circ$ nach links',
        'Verschiebung um $1$ nach unten',
      ],
      correct: 0,
      why: '$\\cos x = \\sin\\left(x + 90^\\circ\\right)$: Der Kosinus startet bei $1$, der Sinus bei $0$. Der Kosinus ist dem Sinus also um eine Viertelperiode voraus – nach links verschoben.',
    },
  ],
  parameter: [
    {
      id: 'parameter-1',
      prompt: 'Wie lauten Amplitude und Wertebereich von $f(x) = 3\\sin x + 1$?',
      options: [
        'Amplitude $3$, Wertebereich $[-2;\\,4]$',
        'Amplitude $1$, Wertebereich $[-3;\\,3]$',
        'Amplitude $3$, Wertebereich $[0;\\,4]$',
        'Amplitude $4$, Wertebereich $[-1;\\,1]$',
      ],
      correct: 0,
      why: 'Die Amplitude ist $|a| = 3$, die Mittellinie liegt bei $e = 1$. Also schwankt die Funktion zwischen $1 - 3 = -2$ und $1 + 3 = 4$.',
    },
    {
      id: 'parameter-2',
      prompt: 'Welche Periode hat $f(x) = \\sin(2x)$?',
      options: ['$90^\\circ$', '$180^\\circ$', '$360^\\circ$', '$720^\\circ$'],
      correct: 1,
      why: 'Der Faktor $b = 2$ staucht die Welle: Periode $= \\tfrac{360^\\circ}{|b|} = 180^\\circ$.',
    },
  ],
};
