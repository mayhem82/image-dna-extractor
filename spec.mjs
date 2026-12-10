export const REPORT_SECTIONS = Object.freeze([
 'Extraction identity and timestamp','Source integrity and metadata','Scene overview','Full-frame visual census','Subjects and anatomy','Object and device inventory','Environmental and material conditions','Grid-zone trace register','Camera geometry and perspective','Depth and spatial relationships','Contact and interaction mapping','Accessibility and obstruction map','Surface and structural observations','Visible hazards and red flags','Fine-detail and anomaly register','Text and symbol transcription','Optical distortion and limitations','Measurements and derivations','Multi-frame comparisons, if applicable','Uncertainty and unknowns','Contradiction register','Omission audit','Evidence-linked findings','Verification requirements','Export manifest and provenance','Final evidence-integrity statement'
]);
export const SPECIALISTS = Object.freeze([
 {id:'structor',name:'The Structor',scope:'Visible spatial distortion, layout, viewing angle, planes and depth order. No invented hidden structure or physical dimensions.'},
 {id:'echoframe',name:'Echoframe',scope:'Visible repetitions, symmetry, panels, screws, tiles and corresponding features. Repetition is not proof of cloning or manipulation.'},
 {id:'labelwatch',name:'Labelwatch',scope:'Visible text, symbols, decals and markings. Transcribe only supported characters, retaining unreadable spans and alternate readings. No completion from context.'},
 {id:'shadowcall',name:'Shadowcall',scope:'Visible shadows, lighting and occlusion. Separate observed shadow boundaries from inferred illumination or layout.'},
 {id:'gridwarden',name:'Gridwarden',scope:'Source pixel rectangles and trace-grid alignment. Detect incorrect zones, off-frame bounds and drift between records.'},
 {id:'chromasift',name:'Chromasift',scope:'Visible hue, stains, discolouration and surface differences. Camera/display colour is not calibrated material identification.'},
 {id:'spectrahold',name:'Spectrahold',scope:'Visible faint edges and low-contrast outlines. Do not invent non-visible detail, digitally unmask occluded areas or claim enhancement that was not performed.'},
 {id:'framehound',name:'Framehound',scope:'Frame boundaries, partial objects, cropping and edge discontinuities. Missing edges do not prove tampering.'}
]);
export function pipeline() {
 return [{id:'pass-0',pass:0,role:null},...SPECIALISTS.map(role=>({id:'role-'+role.id,pass:1,role})),...Array.from({length:8},(_,i)=>({id:'pass-'+(i+2),pass:i+2,role:null}))];
}
export const PROVENANCE_NOTE='Requirements recovered from prior MAYHEM protocol excerpts and inspected repository files. The complete original master specification has not been retrieved as a standalone source document. Earlier 3×3/6×6 grid variants remain historical; this app uses the later 10×10 grid. The eight named specialists are separate real model requests using the configured provider, not independent people or vendors. MIRE is separate from extraction and requires an explicit instruction.';
