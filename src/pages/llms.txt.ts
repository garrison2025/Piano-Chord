import { releaseChords } from '../data/chords.js';
import { createChord, prettyNote } from '../lib/music.js';
import { SITE_NAME, SITE_ORIGIN, SITE_EMAIL, SITE_SOURCE, THEORY_REFERENCE } from '../data/siteIdentity.js';

const pages = [
  ['Home','/','Free piano chord reference, notes and practice paths.'],
  ['Chord lessons','/chords/','Twenty-nine authored lessons with notes, diagrams and inversions.'],
  ['Chord finder','/tools/chord-finder/','Identify supported chords from selected pitch classes.'],
  ['Inversion explorer','/tools/inversion-explorer/','Hear root positions and inversions.'],
  ['Chord compare','/tools/chord-compare/','Compare shared and changing notes between two chords.'],
  ['Virtual piano','/tools/virtual-piano/','88 keys; browser-based performance, recording and export.'],
  ['120-chord library','/tools/chord-library/','Twelve roots and ten searchable chord families.'],
  ['Scales and keys','/tools/scales-and-keys/','Explore major and natural minor scales and diatonic chords.'],
  ['Chord progressions','/tools/chord-progressions/','Listen to and practise four-bar progressions.'],
  ['Metronome','/tools/metronome/','Adjustable browser-based metronome.'],
  ['Printable piano chord chart','/printables/piano-chord-chart/','24 major/minor triads and 36 seventh chords; A4 and US Letter PDF charts.'],
  ['Reading piano chord diagrams','/guides/how-to-read-piano-chords/','Learn note names, intervals and keyboard diagrams.'],
  ['Seventh chords explained','/guides/seventh-chords-piano/','Compare seventh chord qualities and practise examples.'],
  ['Open-source notices','/open-source/','Third-party software notices.'],
  ['About, sources and corrections','/about/','Editorial methodology, project identity and contact.']
];

export function GET(){
  const link=(name,path,description)=>'- ['+name+']('+SITE_ORIGIN+path+'): '+description;
  const lines=[
    '# '+SITE_NAME,'',
    '> Free English-language piano chord lessons and interactive practice tools. Includes '+releaseChords.length+' authored lessons, 120 searchable chord formulas, an 88-key piano and original keyboard diagrams.','',
    'Canonical website: '+SITE_ORIGIN+'/',
    'Content language: en',
    'Contact: '+SITE_EMAIL,'',
    '## Tools, guides and charts','',
    ...pages.map(([name,path,description])=>link(name,path,description)),'',
    '## Chord lessons: reference notes','',
    ...releaseChords.map(entry=>{
      const chord=createChord(entry);
      return link(entry.name+' ('+entry.symbol+')','/chords/'+entry.slug+'/',
        chord.notes.map(prettyNote).join(' – ')+'. Includes '+chord.inversions.length+' playable chord positions.');
    }),'',
    '## Theory, limitations and transparency','',
    '- Chord formulas use twelve-tone equal temperament. Enharmonic spelling depends on musical context.',
    '- Diagrams show reference voicings, not mandatory fingerings. Audio is browser-synthesized.',
    '- Chord detection is limited to supported note families and cannot infer every harmonic function.',
    '- [Independent theory reference]('+THEORY_REFERENCE.url+')',
    '- [Privacy]('+SITE_ORIGIN+'/privacy/)',
    '- [Terms of use]('+SITE_ORIGIN+'/terms/)',
    '- [Official project source]('+SITE_SOURCE+')','',
    'This optional navigation file complements HTML and the sitemap; it is not a permission statement or a search-ranking guarantee.',''
  ];
  return new Response(lines.join('\n'),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
