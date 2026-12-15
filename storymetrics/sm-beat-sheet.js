/* Storymetrics public beat sheet behaviour. Built by storymetrics/public/build.js. Edit storymetrics/public, not this file. */
!function(){function boot(){
var SMX=(function(){var D={"acts":[{"n":1,"roman":"I","name":"Disruption","range":"0–25%","movement":"Established equilibrium is destabilized and a new opportunity requires an active commitment.","overview":"The protagonist's established reality is disrupted. Attempts to accommodate the disruption expose the limitations of the Armored Identity, creating the conditions for the transformational journey. The protagonist progresses from a reactive response to an event to becoming committed to the central conflict."},{"n":2,"roman":"II","name":"Exploration","range":"26–50%","movement":"From unfamiliarity to finding a new standing culminating in irreversible escalation.","overview":"The protagonist explores the implications of the original disruption, acquiring knowledge, developing competencies, and testing assumptions. As antagonistic forces become increasingly defined, the protagonist discovers that the conflict is more complex and consequential than initially understood."},{"n":3,"roman":"III","name":"Confrontation","range":"51–75%","movement":"Assertive zeal amidst intensified conflict requires crafty tactics garnering major wins, but ultimately debilitating defeat.","overview":"Armed with the understanding acquired at the Point of No Return, the protagonist takes increasingly decisive action. Direct confrontation gives way to more sophisticated strategies, but incomplete understanding and unresolved internal contradictions undermine apparent progress."},{"n":4,"roman":"IV","name":"Integration","range":"76–100%","movement":"Self reckoning paves the way for conscious awakening and the ultimate confrontation and climax; and, finally personal authorship.","overview":"The protagonist confronts the deeper implications of the journey, reassessing their relationship with the Ghost Narrative, protective Identity, and the foundational forces of antagonism."}],"postures":[{"id":"sleeper","num":"","label":"Status Quo","name":"The Sleeper","short":"Sleeper","act":1,"from":1,"to":10,"range":"1–10%","color":"#7d84a0","summary":"The Sleeper operates inside an unexamined Status Quo, relying on familiar habits and protective behaviors (Armored Identity) while often blind to, or in denial about the deep yearning, need, or sense of destiny simmering below the surface."},{"id":"skeptic","num":"I","label":"Sector I","name":"The Skeptic","short":"Skeptic","act":1,"from":11,"to":18,"range":"~11–18%","color":"#5a74b4","summary":"The Skeptic is guarded and resistant to the beckoning disruption, questioning the opportunity and refusing call, clinging to old rules or rationalizations to stay safe in the cocoon of familiarity."},{"id":"orphan","num":"II","label":"Sector II","name":"The Orphan","short":"Orphan","act":1,"from":19,"to":25,"range":"~19–25%","color":"#4361aa","summary":"The Orphan is figuratively or literally stripped of family, support system, easy shelter or old certainties. By the end of Sector II, the Orphan finally truly engages with their Primary Objective, and sets out to achieve their goal."},{"id":"wanderer","num":"III","label":"Sector III","name":"The Wanderer","short":"Wanderer","act":2,"from":26,"to":33,"range":"~26–33%","color":"#314aa1","summary":"The Wanderer navigates unfamiliar terrain, testing new rules, and gathering allies and tools without yet understanding the full cost or face of the conflict."},{"id":"initiate","num":"IV","label":"Sector IV","name":"The Initiate","short":"Initiate","act":2,"from":34,"to":42,"range":"~34–42%","color":"#293f8c","summary":"The Initiate makes tangible advances, actively securing a place in this new world order, learning skills, making alliances. Antagonistic opposition sharpens."},{"id":"seeker","num":"V","label":"Sector V","name":"The Seeker","short":"Seeker","act":2,"from":43,"to":50,"range":"~43–50%","color":"#23326f","summary":"The Seeker is driven by deepening purpose, pressing toward the hidden truth at the center of the conflict. Stakes escalate. A life-changing dilemma leads to an inescapable truth: there’s no turning back."},{"id":"warrior","num":"VI","label":"Sector VI","name":"The Warrior","short":"Warrior","act":3,"from":51,"to":58,"range":"~51–58%","color":"#a3302d","summary":"The Warrior engages the conflict head-on with hard-won skill and resolve. But conceit and victory are often ridiculed by profound humbling, betrayal and defeat."},{"id":"shadowdancer","num":"VII","label":"Sector VII","name":"The Shadowdancer","short":"Shadowdancer","act":3,"from":59,"to":66,"range":"~59–66%","color":"#6a3b6c","summary":"The Shadowdancer must turn inward to explore what they are truly willing to do to achieve their goal. Personal reckoning and a dance of wits is required of them, emerging with a newfound willingness to operate covertly, think laterally, or venture into moral grey zones."},{"id":"sophomore","num":"VIII","label":"Sector VIII","name":"The Sophomore","short":"Sophomore","aka":"Wise-Fool","act":3,"from":67,"to":75,"range":"~67–75%","color":"#94502f","summary":"The Sophomore (Wise-Fool) ventures forth with smug overconfidence in their new plan and confidence. Blindsided by a central flaw, lingering voices of a Ghost thought to be in the past, haunting echoes qualify the stakes for all there is to lose."},{"id":"seer","num":"IX","label":"Sector IX","name":"The Seer","short":"Seer","act":4,"from":76,"to":83,"range":"~76–83%","color":"#9a7637","summary":"The Seer is stripped of illusions in the aftermath of collapse, finally seeing the consequence of their flaw, core wound, or the source of their Ghost Narrative. They see the true nature of their opposition, what truly matters, and what they’re actually fighting for."},{"id":"ascendant","num":"X","label":"Sector X","name":"The Ascendant","short":"Ascendant","act":4,"from":84,"to":92,"range":"~84–92%","color":"#b8883a","summary":"The Ascendant metabolizes internal clarity into purposeful external action. Direct confrontation with Shadow Arc ignites the Ultimate Crisis, culminating in the Essential Catharsis."},{"id":"wayfinder","num":"XI","label":"Sector XI","name":"The Wayfinder","short":"Wayfinder","act":4,"from":93,"to":96,"range":"~93–96%","color":"#c79d45","summary":"The Wayfinder embodies the integration of knowledge, experience, skill, and Essence. The Wayfinder does not merely understand the thematic truth of the Story; they enact it."},{"id":"storyteller","num":"XII","label":"Sector XII","name":"The Storyteller","short":"Storyteller","act":4,"from":97,"to":100,"range":"~97–100%","color":"#1f2a5c","summary":"The Storyteller represents the protagonist's evolving capacity to assume authorship of their own narrative."}],"beats":[{"id":"opening","name":"Opening","type":"MB","posture":"sleeper","pct":1,"pos":"Story start"},{"id":"core","name":"Fascinating Core","type":"RB","posture":"sleeper","pct":5,"pos":"~5%"},{"id":"gate1","name":"Gate 1 · Inciting Threshold","type":"GT","posture":"sleeper","pct":9,"pos":"Gate"},{"id":"inciting","name":"Inciting Event","type":"MB","posture":"sleeper","pct":10,"pos":"~10%","fnLabel":"Disruption"},{"id":"call","name":"Call to Adventure","type":"","posture":"skeptic","pct":12,"pos":"~12%"},{"id":"mentorship","name":"Mentorship","type":"","posture":"skeptic","pct":15,"pos":"~15%"},{"id":"catalyst","name":"Essential Catalyst","type":"SB","posture":"skeptic","pct":18,"pos":"~18%"},{"id":"pivot2","name":"Sector II Pivot","type":"PV","posture":"orphan","pct":20,"pos":"20%"},{"id":"gate2","name":"Gate 2 · Wanderer Threshold","type":"GT","posture":"orphan","pct":24,"pos":"Gate"},{"id":"threshold","name":"Crossing the Threshold","type":"MB","posture":"orphan","pct":25,"pos":"25%","fnLabel":"Commitment"},{"id":"test-wanderer","name":"Wanderer’s First Test","type":"FT","posture":"wanderer","pct":27,"pos":"First Test"},{"id":"pivot3","name":"Sector III Pivot","type":"PV","posture":"wanderer","pct":30,"pos":"30%"},{"id":"rite","name":"Rite of Passage","type":"SB","posture":"wanderer","pct":33,"pos":"~33%"},{"id":"pivot4","name":"Sector IV Pivot","type":"PV","posture":"initiate","pct":38,"pos":"38%"},{"id":"shadowrising","name":"Shadow Rising","type":"SB","posture":"initiate","pct":42,"pos":"~42%"},{"id":"pivot5","name":"Sector V Pivot","type":"PV","posture":"seeker","pct":44,"pos":"44%"},{"id":"gate3","name":"Gate 3 · Warrior Threshold","type":"GT","posture":"seeker","pct":49,"pos":"Gate"},{"id":"ponr","name":"Point of No Return","type":"MB","posture":"seeker","pct":50,"pos":"50%","fnLabel":"Irreversible Escalation"},{"id":"test-warrior","name":"Warrior’s First Test","type":"FT","posture":"warrior","pct":52,"pos":"First Test"},{"id":"pivot6","name":"Sector VI Pivot","type":"PV","posture":"warrior","pct":54,"pos":"54%"},{"id":"pyrrhic","name":"Pyrrhic Victory","type":"SB","posture":"warrior","pct":58,"pos":"~58%"},{"id":"pivot7","name":"Sector VII Pivot","type":"PV","posture":"shadowdancer","pct":62,"pos":"62%"},{"id":"mirage","name":"The Mirage","type":"SB","posture":"shadowdancer","pct":66,"pos":"~66%"},{"id":"pivot8","name":"Sector VIII Pivot","type":"PV","posture":"sophomore","pct":70,"pos":"70%"},{"id":"gate4","name":"Gate 4 · Seer Threshold","type":"GT","posture":"sophomore","pct":74,"pos":"Gate"},{"id":"allislost","name":"All Is Lost","type":"MB","posture":"sophomore","pct":75,"pos":"~75%","fnLabel":"Collapse"},{"id":"test-seer","name":"Seer’s First Test","type":"FT","posture":"seer","pct":77,"pos":"First Test"},{"id":"pivot9","name":"Sector IX Pivot","type":"PV","posture":"seer","pct":80,"pos":"80%"},{"id":"reckoning","name":"Essential Reckoning","type":"SB","posture":"seer","pct":83,"pos":"~83%"},{"id":"pivot10","name":"Sector X Pivot","type":"PV","posture":"ascendant","pct":88,"pos":"88%"},{"id":"gate5","name":"Gate 5 · Wayfinder Threshold","type":"GT","posture":"ascendant","pct":89,"pos":"Gate"},{"id":"crisis","name":"Ultimate Crisis","type":"MB","posture":"ascendant","pct":90,"pos":"~90%","fnLabel":"Existential Confrontation"},{"id":"catharsis","name":"Essential Catharsis","type":"SB","posture":"ascendant","pct":92,"pos":"~92%"},{"id":"test-wayfinder","name":"Wayfinder’s First Test","type":"FT","posture":"wayfinder","pct":93,"pos":"First Test"},{"id":"resonance","name":"Core Resonance","type":"RB","posture":"wayfinder","pct":95,"pos":"~95%"},{"id":"climax","name":"Climax","type":"MB","posture":"wayfinder","pct":96,"pos":"~96%","fnLabel":"Resolution"},{"id":"end","name":"The End","type":"END","posture":"storyteller","pct":100,"pos":"100%"}],"designations":[{"code":"MB","name":"Major Beat","def":"A fundamental structural hinge that alters the trajectory of the narrative. Marked with a star on the Story Clock."},{"code":"SB","name":"Sector Beat","def":"The climax of each Sector’s posture: a consequential beat that precipitates a shift to the next posture."},{"code":"RB","name":"Resonance Beat","def":"Fascinating Core and Core Resonance: the story’s thematic question, and a response to it."},{"code":"PV","name":"Pivot","def":"A consequential turn within a Sector that advances the narrative without changing the posture."},{"code":"GT","name":"Gate","def":"The threshold that precedes each Major Beat."},{"code":"FT","name":"First Test","def":"The test that follows a Major Beat."}],"howTo":["Storymetrics speaks to narrative cadence, and is not intended as a formula. It provides structural reference points, analytical instruments, and developmental resources that support creative authorship without prescribing narrative content.","Use this beat sheet where it is most helpful to *your process*: for some, that will be as an outlining tool, pantsers may find it helpful for orientation, or to free-write toward certain plotted milestones; and, others find it more helpful when revising. In the end it’s your story and you decide its direction—these beats will help you most when you’re stuck or unsure of what to do next.","Start with your protagonist and their Primary Objective: the central conflict and desired outcome.","At each beat, ask what changes, how it affects the pursuit of that objective, and what it reveals about the character and the opposition.","Percentages are approximate positions based on prevailing narrative movements, not hard and fast rules; dramatic function comes first."],"glossary":[{"t":"Story Clock","d":"Maps the progressive evolution of a protagonist through four Acts and thirteen archetypal postures, beginning with the Sleeper in the Status Quo and culminating with the Storyteller in Sector XII.","k":"Framework"},{"t":"Archetypal Posture","a":["archetypal posture","Archetypal Postures","archetypal postures"],"d":"An evolving psychological and behavioral posture rather than a fixed character type. Each reflects the protagonist's relationship with the central dramatic problem, the forces of antagonism, and their own developing understanding of themselves and the world.","k":"Framework"},{"t":"Sector","a":["Sectors"],"d":"One of the twelve segments of the Story Clock, each associated with an evolving archetypal posture. Sector Beats precipitate the shift from one posture to the next.","k":"Framework"},{"t":"Braided Trifecta","d":"Three interconnected narrative threads that run through the whole journey: the Outer Journey, the Inner Journey, and the Shadow Arc.","k":"Framework"},{"t":"Agency Arc","d":"Interwoven throughout the three threads of the Braided Trifecta, it tracks the protagonist's evolving relationship with choice, consequence, self-determination, and responsibility.","k":"Framework"},{"t":"Status Quo","d":"The established world before the central dramatic journey begins. In Storymetrics, the Status Quo is deliberately not designated as a Sector: it represents the absence of the central dramatic journey, not the absence of narrative, activity, tension, or conflict.","k":"Framework"},{"t":"Outer Journey","d":"Charts the protagonist’s pursuit of a conscious objective through evolving strategies, escalating resistance, consequential choices, and their outcomes.","k":"Outer Journey"},{"t":"Primary Objective","d":"What the protagonist consciously wants to achieve. When this objective is achieved either the story is over, or there is a realization that this is not their actual objective, and rather reflects an outdated mindset.","k":"Outer Journey"},{"t":"Plan","d":"The strategy through which the protagonist seeks to achieve their Primary Objective.","k":"Outer Journey","strict":true},{"t":"Resistance","d":"The obstacles, complications, and counterforces that challenge the protagonist’s pursuit.","k":"Outer Journey","strict":true},{"t":"Conflict","d":"The consequential collision between the protagonist’s pursuit and the forces of opposition.","k":"Outer Journey","strict":true},{"t":"Resolution","d":"The outcome of the pursuit, whether through achievement, failure, relinquishment, or transformation of the original objective.","k":"Outer Journey","strict":true},{"t":"Inner Journey","d":"The transformational journey through which the protagonist's Armored Identity is challenged by the Catalyst, creating the potential for Essence to assume leadership.","k":"Inner Journey"},{"t":"Armored Identity","a":["protective Identity","protective identity","armored Identity"],"d":"The protective self, often unconscious, the protagonist has constructed in response to past experiences, wounds, or beliefs.","k":"Inner Journey"},{"t":"Ghost Narrative","d":"A lingering trauma or unresolved belief rooted in the character's past that informs their current behaviors, inner conflict, and outward Identity. It is very often unconscious; much of the Inner Journey revolves around the protagonist retracing its source.","k":"Inner Journey"},{"t":"Catalyst","d":"The person, experience, or influence that challenges the protective Armored Identity and creates the potential for transformation.","k":"Inner Journey"},{"t":"Essence","d":"The authentic self that emerges as the protagonist relinquishes the unconscious authority of their protective Identity.","k":"Inner Journey"},{"t":"Shadow Arc","d":"The evolution and progressive unveiling of the antagonistic forces driving the conflict and challenging the protagonist's worldview.","k":"Shadow Arc"},{"t":"Ambient Pressure","d":"Diffuse forces of resistance exerting pressure on the protagonist and their world.","k":"Shadow Arc"},{"t":"Villain","d":"The personification of antagonism, giving the opposition a more recognizable and tangible form.","k":"Shadow Arc"},{"t":"Overlord Antagonist","d":"(optional) The higher-order power, institution, or entity directing or enabling the Villain, where applicable.","k":"Shadow Arc"},{"t":"Uber-Antagonist","d":"The foundational existential, psychological, or systemic force underlying the conflict—often transcended rather than defeated.","k":"Shadow Arc"},{"t":"Charge of Change","d":"Whether a scene creates a real shift in tension or outcome. In a tragedy, Key Beats will most likely have opposing Charge of Change for all primary turning points.","k":"Diagnostic"},{"t":"Major Beat","d":"A fundamental structural hinge that alters the trajectory of the narrative. Marked with a star on the Story Clock.","k":"Beat designation"},{"t":"Sector Beat","d":"The climax of each Sector’s posture: a consequential beat that precipitates a shift to the next posture.","k":"Beat designation"},{"t":"Resonance Beat","d":"Fascinating Core and Core Resonance: the story’s thematic question, and a response to it.","k":"Beat designation"},{"t":"Pivot","d":"A consequential turn within a Sector that advances the narrative without changing the posture.","k":"Beat designation"},{"t":"Gate","d":"The threshold that precedes each Major Beat.","k":"Beat designation"},{"t":"First Test","d":"The test that follows a Major Beat.","k":"Beat designation"}],"sequences":[{"id":"activation","name":"Activation","from":2,"to":12,"act":1},{"id":"commitment","name":"Commitment","from":20,"to":30,"act":1},{"id":"escalation","name":"Escalation","from":44,"to":56,"act":2},{"id":"collapse","name":"Collapse","from":69,"to":79,"act":3},{"id":"convergence","name":"Convergence","from":88,"to":99,"act":4}],"clockLegend":[{"k":"acts","t":"Acts","d":"The four outer movements: Disruption, Exploration, Confrontation and Integration."},{"k":"sectors","t":"Sectors & Archetypal Postures","d":"Thirteen segments, each carrying a posture, from the Sleeper to the Storyteller."},{"k":"major","t":"Major Beats","d":"The structural hinges, marked with stars, from the Opening to the Climax."},{"k":"sector","t":"Sector Beats","d":"The climax of each Sector’s posture."},{"k":"resonance","t":"Resonance Beats","d":"Fascinating Core and Core Resonance: the thematic question, and a response to it."},{"k":"pivots","t":"Pivots","d":"Consequential turns within a Sector.","locked":true},{"k":"gates","t":"Gates","d":"The thresholds that precede each Major Beat.","locked":true},{"k":"tests","t":"First Tests","d":"The tests that follow each Major Beat.","locked":true},{"k":"sequences","t":"Sequences","d":"Activation, Commitment, Escalation, Collapse and Convergence: the movements that carry the story through its key transitions.","locked":true}]};
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
D.slug=slug;D.esc=esc;D.md=esc;D.typeNames={MB:"Major Beat",SB:"Sector Beat",RB:"Resonance Beat",PV:"Pivot",GT:"Gate",FT:"First Test"};
D.postureById=function(id){for(var i=0;i<D.postures.length;i++)if(D.postures[i].id===id)return D.postures[i]};
D.beatById=function(id){for(var i=0;i<D.beats.length;i++)if(D.beats[i].id===id)return D.beats[i]};
D.postures.forEach(function(p){D.glossary.push({t:p.name,a:[p.short],d:p.summary,k:p.label+" · "+p.range,posture:p.id})});
return D})();
var SMXUI = (function (SM) {
var ICONS = {
sleeper: '<path d="M27 7a16 16 0 1 0 13 25A13.5 13.5 0 0 1 27 7Z"/><path d="M37.5 8.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9Z"/><circle cx="33" cy="19" r=".9" class="f"/><circle cx="41" cy="20" r=".7" class="f"/>',
skeptic: '<path d="M13 43V7h22v36"/><path d="M8 43h32"/><path d="M13 7l9 3v31l-9 2Z"/><circle cx="19" cy="26" r="1" class="f"/><path d="M26 17l6-2M26 25h7M26 33l6 2" class="l"/>',
orphan: '<circle cx="24" cy="6.5" r="2.2"/><path d="M18 14h12l-2.5-4.5h-7Z"/><rect x="16" y="14" width="16" height="21" rx="2"/><path d="M15 35h18l-2 4.5H17Z"/><path d="M24 31c-3.2-2.6-2.6-6.6 0-10 2.6 3.4 3.2 7.4 0 10Z" class="fl"/><path d="M20 18v13M28 18v13" class="l"/>',
wanderer: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="12.5" class="l"/><path d="M24 11.5 28.5 24 24 36.5 19.5 24Z"/><path d="M24 11.5 28.5 24h-9Z" class="f"/><path d="M24 4v3.5M24 40.5V44M4 24h3.5M40.5 24H44"/>',
initiate: '<circle cx="14" cy="24" r="8"/><circle cx="14" cy="24" r="3"/><path d="M22 24h21M37 24v6M42 24v5M32 24v3.5"/>',
seeker: '<path d="M7 27 33 15l2.6 5.6-26 12Z"/><path d="M33 15l6.5-3 2.6 5.6-6.5 3"/><path d="M22 26.5 15.5 43M22 26.5 28.5 43M22 26.5V43"/><path d="M41 4.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>',
warrior: '<path d="M24 4 27 9v21h-6V9Z"/><path d="M24 9.5v18" class="l"/><path d="M15 30h18"/><path d="M22 30h4v8.5h-4Z"/><circle cx="24" cy="41.5" r="2.4"/>',
shadowdancer: '<path d="M5 18c6-3.5 13-3.5 19 .8 6-4.3 13-4.3 19-.8 0 9.5-5 15.5-10.5 15.5-4 0-6.3-2.8-8.5-6-2.2 3.2-4.5 6-8.5 6C10 33.5 5 27.5 5 18Z"/><path d="M11 22.5c2.2-1.8 5.4-1.8 7.6 0-2.2 2.6-5.4 2.6-7.6 0ZM29.4 22.5c2.2-1.8 5.4-1.8 7.6 0-2.2 2.6-5.4 2.6-7.6 0Z"/><path d="M39 31l5 13" class="l"/>',
sophomore: '<path d="M9 35.5Q8 27 3.5 24.5Q12 21 17.5 27Q19 15 24 8.5Q29 15 30.5 27Q36 21 44.5 24.5Q40 27 39 35.5Z"/><path d="M9 35.5h30v5.5H9Z"/><circle cx="3.6" cy="27" r="2.3"/><circle cx="24" cy="6" r="2.3"/><circle cx="44.4" cy="27" r="2.3"/><path d="M16 38.2h.01M24 38.2h.01M32 38.2h.01" class="dot"/>',
seer: '<path d="M4 26c5-8 12-12 20-12s15 4 20 12c-5 8-12 12-20 12S9 34 4 26Z"/><circle cx="24" cy="26" r="6.5"/><circle cx="24" cy="26" r="2.4" class="f"/><path d="M24 4v5M12 8l2.6 4.2M36 8l-2.6 4.2" class="l"/>',
ascendant: '<path d="M16.5 24a7.5 7.5 0 0 1 15 0"/><path d="M24 9.5V13M14 14l2.3 2.3M34 14l-2.3 2.3M10 22h3M35 22h3" class="l"/><path d="M3 42 17 25l7 8.5 7.5-10L45 42Z"/><path d="M28.2 28l3.3-4.5 3.4 4.6" class="l"/>',
wayfinder: '<path d="M24 3.5 27.6 20.4 44.5 24 27.6 27.6 24 44.5 20.4 27.6 3.5 24 20.4 20.4Z"/><path d="M13 13l5 5M35 13l-5 5M13 35l5-5M35 35l-5-5" class="l"/><circle cx="24" cy="24" r="2.2" class="f"/>',
storyteller: '<path d="M24 18c-6-4-13-4-19-2v24c6-2 13-2 19 2 6-4 13-4 19-2V16c-6-2-13-2-19 2Z"/><path d="M24 18v24"/><path d="M44 3.5c-8 2-13.5 9-15.5 18l2.2 1c3.3-7 8.4-12.5 13.3-19Z"/><path d="M28.5 21.5 26.8 26" class="l"/>'
};
function icon(id, cls) {
return '<svg class="smx-ico ' + (cls || '') + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + (ICONS[id] || '') + '</svg>';
}
var GLYPH = {
star: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>',
quill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 2.5C14 4 9.5 9.5 7.5 17l1.8.8C11.8 12 15.8 7 21 2.5Z" fill="currentColor"/><path d="M7.5 17 5.8 21.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>'
};
var entries = [], byKey = {};
SM.glossary.forEach(function (g) {
var key = SM.slug(g.t);
byKey[key] = g; g.key = key;
[g.t].concat(g.a || []).forEach(function (form) { entries.push({ form: form, key: key, strict: g.strict }); });
});
entries.sort(function (a, b) { return b.form.length - a.form.length; });
function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
var rx = new RegExp('(^|[^A-Za-z\\-])(' + entries.map(function (e) { return reEsc(e.form); }).join('|') + ')(?![A-Za-z\\-])', 'g');
var formMap = {}; entries.forEach(function (e) { formMap[e.form] = e; });
function linkify(root, opts) {
opts = opts || {};
var scopes = root.querySelectorAll('[data-gloss]');
if (root.hasAttribute && root.hasAttribute('data-gloss')) scopes = [root].concat([].slice.call(scopes));
[].forEach.call(scopes, function (scope) {
var seen = {}; var skip = (scope.getAttribute('data-gloss-skip') || '').split(',');
skip.forEach(function (k) { if (k) seen[k] = 1; });
var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
acceptNode: function (n) {
var p = n.parentNode;
while (p && p !== scope) {
if (p.nodeType === 1 && (p.classList.contains('smx-term') || /^(TEXTAREA|INPUT|BUTTON|SELECT|SCRIPT|STYLE|H1|H2|A)$/.test(p.tagName) || p.hasAttribute('data-nogloss') || (p !== scope && p.hasAttribute('data-gloss')))) return NodeFilter.FILTER_REJECT;
p = p.parentNode;
}
return NodeFilter.FILTER_ACCEPT;
}
});
var nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
nodes.forEach(function (node) {
var text = node.nodeValue; if (!text || text.length < 2) return;
rx.lastIndex = 0; var m, last = 0, frag = null;
while ((m = rx.exec(text))) {
var form = m[2], e = formMap[form]; if (!e) continue;
var start = m.index + m[1].length;
if (seen[e.key]) continue;
if (e.strict && (start === 0 || /[.!?]\s*$/.test(text.slice(0, start)))) continue;
seen[e.key] = 1;
frag = frag || document.createDocumentFragment();
frag.appendChild(document.createTextNode(text.slice(last, start)));
var span = document.createElement('span');
span.className = 'smx-term'; span.tabIndex = 0; span.setAttribute('role', 'button');
span.setAttribute('data-term', e.key); span.textContent = form;
var g = byKey[e.key]; if (g.posture) span.style.setProperty('--tc', SM.postureById(g.posture).color);
frag.appendChild(span); last = start + form.length;
}
if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
});
});
}
var tip, tipFor = null, hideT = null, showT = null, refHref = '';
function ensureTip(host) {
if (tip) return tip;
tip = document.createElement('div');
tip.className = 'smx-tip'; tip.id = 'smx-tip'; tip.setAttribute('role', 'tooltip');
host.appendChild(tip);
tip.addEventListener('mouseenter', function () { clearTimeout(hideT); });
tip.addEventListener('mouseleave', function () { hideTip(120); });
return tip;
}
function showTip(el) {
var g = byKey[el.getAttribute('data-term')]; if (!g) return;
clearTimeout(hideT);
var pc = g.posture ? SM.postureById(g.posture) : null;
tip.style.setProperty('--tc', pc ? pc.color : '#b89256');
tip.innerHTML = (pc ? '<span class="smx-tip__ico">' + icon(pc.id) + '</span>' : '') +
'<span class="smx-tip__k">' + SM.esc(g.k) + '</span><span class="smx-tip__t">' + SM.esc(g.t) + '</span>' +
'<span class="smx-tip__d">' + SM.esc(g.d) + '</span>' +
(refHref ? '<a class="smx-tip__more" href="' + refHref + '#' + (g.posture ? 'p-' + g.posture : 'g-' + g.key) + '">Open in the reference →</a>' : '');
tip.classList.add('is-on'); tipFor = el; el.setAttribute('aria-describedby', 'smx-tip');
var r = el.getBoundingClientRect(), tw = Math.min(330, window.innerWidth - 24);
tip.style.width = tw + 'px';
var left = Math.max(12, Math.min(window.innerWidth - tw - 12, r.left + r.width / 2 - tw / 2));
var th = tip.offsetHeight, below = r.bottom + 10 + th < window.innerHeight || r.top < th + 20;
tip.style.left = left + 'px';
tip.style.top = (below ? r.bottom + 10 : r.top - th - 10) + 'px';
tip.classList.toggle('is-above', !below);
tip.style.setProperty('--ax', Math.max(14, Math.min(tw - 14, r.left + r.width / 2 - left)) + 'px');
}
function hideTip(delay) {
clearTimeout(hideT);
hideT = setTimeout(function () { if (tip) tip.classList.remove('is-on'); if (tipFor) tipFor.removeAttribute('aria-describedby'); tipFor = null; }, delay || 0);
}
function initTips(root, opts) {
opts = opts || {}; refHref = opts.refHref || '';
ensureTip(document.body);
var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;
root.addEventListener('mouseover', function (e) {
if (touch) return; var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
clearTimeout(showT); clearTimeout(hideT); showT = setTimeout(function () { showTip(t); }, 90);
});
root.addEventListener('mouseout', function (e) {
if (touch) return; var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
clearTimeout(showT); hideTip(160);
});
root.addEventListener('click', function (e) {
var t = e.target.closest && e.target.closest('.smx-term'); if (!t) return;
e.preventDefault(); if (tipFor === t && tip.classList.contains('is-on')) hideTip(); else showTip(t);
});
root.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('smx-term')) showTip(e.target); });
root.addEventListener('focusout', function (e) { if (e.target.classList && e.target.classList.contains('smx-term')) hideTip(150); });
root.addEventListener('keydown', function (e) {
if (e.target.classList && e.target.classList.contains('smx-term') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showTip(e.target); }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTip(); });
document.addEventListener('click', function (e) { if (tipFor && !e.target.closest('.smx-term') && !e.target.closest('.smx-tip')) hideTip(); });
window.addEventListener('scroll', function () { if (tipFor && !touch) hideTip(); else if (tipFor) showTip(tipFor); }, { passive: true });
}
function badge(type) {
if (!type) return '';
return '<span class="smx-badge smx-badge--' + type + '" data-nogloss>' + (type === 'MB' ? GLYPH.star : '') + SM.esc(SM.typeNames[type]) + '</span>';
}
function spine(opts) {
opts = opts || {};
var h = '<div class="smx-spine" role="img" aria-label="Story spine: four acts, thirteen archetypal postures and twenty key beats from 1% to 100%">';
h += '<div class="smx-spine__acts">' + SM.acts.map(function (a) {
return '<span style="left:' + ((a.n - 1) * 25) + '%"><b>Act ' + a.roman + '</b> <em>' + a.name + '</em></span>';
}).join('') + '</div>';
h += '<div class="smx-spine__track">';
SM.postures.forEach(function (p) {
var from = p.from - 1, w = p.to - from;
h += '<a class="smx-spine__band" href="#' + (opts.bandHref ? opts.bandHref(p) : 'p-' + p.id) + '" style="left:' + from + '%;width:' + w + '%;--pc:' + p.color + '" data-posture="' + p.id + '" title="' + SM.esc(p.name + ' · ' + p.range) + '"><span>' + SM.esc(p.short) + '</span></a>';
});
[25, 50, 75].forEach(function (x) { h += '<i class="smx-spine__act" style="left:' + x + '%"></i>'; });
h += '</div><div class="smx-spine__beats">';
SM.beats.forEach(function (b) {
h += '<a class="smx-spine__beat smx-spine__beat--' + (b.type || 'x') + '" href="#' + (opts.beatHref ? opts.beatHref(b) : 'b-' + b.id) + '" style="left:' + b.pct + '%" data-beat="' + b.id + '" aria-label="' + SM.esc(b.pos + ' ' + b.name) + '"><i class="smx-spine__d"></i><span class="smx-spine__lbl">' + SM.esc(b.pos) + ' · ' + SM.esc(b.name) + '</span></a>';
});
h += '</div>' + (opts.extra || '') + '</div>';
return h;
}
function braid(w, hgt) {
w = w || 640; hgt = hgt || 90;
var cols = ['#18656e', '#b89256', '#aa6641'], out = '';
for (var k = 0; k < 3; k++) {
var d = '', ph = k * 2 * Math.PI / 3;
for (var x = 0; x <= w; x += 8) {
var y = hgt / 2 + Math.sin(x / w * Math.PI * 4 + ph) * (hgt / 2 - 10);
d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
}
out += '<path pathLength="1" d="' + d + '" stroke="' + cols[k] + '" class="smx-braid__p smx-braid__p' + k + '"/>';
}
return '<svg class="smx-braid" viewBox="0 0 ' + w + ' ' + hgt + '" preserveAspectRatio="none" aria-hidden="true">' + out + '</svg>';
}
function safeStore() {
try { var k = '__smx_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; } catch (e) { return null; }
}
return { icon: icon, GLYPH: GLYPH, linkify: linkify, initTips: initTips, badge: badge, spine: spine, braid: braid, byKey: byKey, safeStore: safeStore };
})(SMX);
(function (SM, UI) {
var roots = [].slice.call(document.querySelectorAll('.smx.bs'));
if (!roots.length || window.__smxbs) return; window.__smxbs = 1;
var esc = SM.esc;
var PDF = 'https://storycraft-2026.github.io/course-tools/storymetrics/storymetrics-beat-sheet.pdf';
var STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5 12 8l6.5 2-6.5 2L10 18.5 8 12l-6.5-2L8 8Z"/></svg>';
var LOCK = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4" y="9" width="12" height="8.5" rx="1.8"/><path d="M7 9V6.6a3 3 0 0 1 6 0V9"/></svg>';
function $(sel) { return document.querySelector('.bs ' + sel) || document.querySelector(sel); }
function $$(sel) { return [].slice.call(document.querySelectorAll(sel)); }
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('.bs [data-ico]').forEach(function (el) { el.outerHTML = UI.icon(el.getAttribute('data-ico')); });
$$('.bs [data-track]').forEach(function (el) {
var seq = '<div class="bs-tr__seq">' + SM.sequences.map(function (s) {
return '<span style="left:' + s.from + '%;width:' + (s.to - s.from) + '%" title="' + esc(s.name) + ': taught in the Novel Lab"><b>' + LOCK + esc(s.name) + '</b></span>';
}).join('') + '</div>';
var h = '<div class="bs-tr"><div class="bs-tr__acts">' + SM.acts.map(function (a) {
return '<span style="left:' + ((a.n - 1) * 25) + '%">Act ' + a.roman + ' <em>' + esc(a.name) + '</em></span>';
}).join('') + '</div>' + seq + '<div class="bs-tr__band">' + SM.postures.map(function (p) {
var w = p.to - p.from + 1;
return '<a class="bs-tr__p' + (w < 6 ? ' is-thin' : '') + '" href="#p-' + p.id + '" data-posture="' + p.id + '" style="--pc:' + p.color + ';flex:' + w + '" title="' + esc(p.name + ' · ' + p.range) + '"><span>' + esc(w < 6 ? p.num : p.short) + '</span></a>';
}).join('') + [25, 50, 75].map(function (x) { return '<i class="bs-tr__div" style="left:' + x + '%"></i>'; }).join('') +
'</div><div class="bs-tr__mb">' + SM.beats.filter(function (b) { return b.type === 'MB'; }).map(function (b, i) {
return '<a class="bs-tr__star' + (i % 2 ? ' is-low' : '') + '" href="#b-' + b.id + '" style="left:' + Math.max(1.5, b.pct) + '%" aria-label="' + esc(b.name + ', ' + b.pos) + '">' + STAR + '<b>' + esc(b.pos.replace('Story start', '0%')) + '</b><span>' + esc(b.name) + '</span></a>';
}).join('') + '</div><div class="bs-tr__ends"><span>Story start</span><span>The end</span></div></div>';
el.innerHTML = h;
});
roots.forEach(function (r) { UI.linkify(r); });
UI.initTips(document.body, { refHref: '' });
var hero = $('.bs-hero');
if (hero) requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('is-in'); }, 60); });
var rv = $$('.bs .bs-steps li, .bs .bs-sector, .bs .bs-deep__list li, .bs .bs-cmp, .bs .bs-flow__acts li, .bs .bs-track, .bs .bs-clock__fig, .bs .bs-key, .bs .bs-form__art');
if ('IntersectionObserver' in window && !reduce) {
rv.forEach(function (el, i) { el.classList.add('bs-rv'); el.style.transitionDelay = ((el.style.getPropertyValue('--i') || 0) % 4) * 80 + 'ms'; });
var io = new IntersectionObserver(function (es) {
es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px' });
rv.forEach(function (el) { io.observe(el); });
}
function go(hash, flash) {
var el = document.getElementById(hash.replace(/^#/, ''));
if (!el) return false;
var lk = el.closest && el.closest('details.bs-lk');
if (lk && !lk.open) lk.open = true;
var y = el.getBoundingClientRect().top + window.pageYOffset - 96;
window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' });
if (history.replaceState) history.replaceState(null, '', '#' + el.id);
var target = el.classList.contains('bs-lb') || el.classList.contains('bs-sector') ? el : null;
if (flash && target) { target.classList.remove('is-hit'); void target.offsetWidth; target.classList.add('is-hit'); }
return true;
}
document.addEventListener('click', function (e) {
var a = e.target.closest && e.target.closest('a[href^="#"]');
if (!a || !a.closest('.bs, .bs-search')) return;
var h = a.getAttribute('href');
if (h.length > 1 && document.getElementById(h.slice(1))) { e.preventDefault(); closeSearch(); go(h, true); }
});
var nav = $('.bs-nav'), acts = $$('.bs .bs-act, .bs .bs-clock'), bands = $$('.bs .bs-nav__bar i, .bs .bs-tr__p'), links = $$('.bs .bs-nav__links a[data-act]');
var secEls = $$('.bs .bs-sector');
function spy() {
var hb = hero ? hero.getBoundingClientRect().bottom : 0;
if (nav) nav.classList.toggle('is-on', hb < 0);
var y = window.innerHeight * .3, act = null, pos = null;
acts.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) act = s.getAttribute('data-act') || 'clock'; });
secEls.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) pos = s.getAttribute('data-posture'); });
links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-act') === act); });
bands.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === pos); });
}
var spyT = 0;
window.addEventListener('scroll', function () { if (!spyT) spyT = requestAnimationFrame(function () { spyT = 0; spy(); }); }, { passive: true });
spy();
var ov = null;
document.addEventListener('click', function (e) {
var z = e.target.closest && e.target.closest('[data-zoom]');
if (!z) return;
var img = z.querySelector('img');
if (!ov) {
ov = document.createElement('div'); ov.className = 'bs-lb-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'The Story Clock, enlarged');
ov.innerHTML = '<img alt=""><button type="button" aria-label="Close">×</button>';
document.body.appendChild(ov);
ov.addEventListener('click', function () { ov.classList.remove('is-on'); z.focus(); });
}
var big = ov.querySelector('img'); big.src = img.currentSrc || img.src; big.alt = img.alt;
ov.classList.add('is-on'); ov.querySelector('button').focus();
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov) ov.classList.remove('is-on'); });
var gIn = $('[data-gfilter]');
if (gIn) gIn.addEventListener('input', function () {
var q = gIn.value.trim().toLowerCase(), any = false;
$$('.bs [data-ggroup]').forEach(function (g) {
var n = 0;
[].forEach.call(g.querySelectorAll('[data-gitem]'), function (it) {
var ok = !q || it.textContent.toLowerCase().indexOf(q) > -1; it.hidden = !ok; if (ok) n++;
});
g.hidden = !n; if (n) any = true;
});
var none = $('.bs-gloss__none'); if (none) none.hidden = any;
});
var idx = [];
SM.acts.forEach(function (a) { idx.push({ t: 'Act ' + a.roman + ': ' + a.name, k: a.range + ' · ' + a.movement, h: '#act-' + a.n, dot: a.roman, c: '#b11f24', top: 1 }); });
idx.push({ t: 'The Story Clock', k: 'Acts, Sectors and key beats in a single view', h: '#story-clock', dot: '◷', c: '#1f2a5c', top: 1 });
SM.postures.forEach(function (p) { idx.push({ t: p.name, k: p.label + ' · ' + p.range + ' · ' + p.summary, h: '#p-' + p.id, ico: p.id, c: p.color }); });
SM.beats.forEach(function (b) {
var p = SM.postureById(b.posture);
idx.push({ t: b.name, k: b.pos + (SM.typeNames[b.type] ? ' · ' + SM.typeNames[b.type] : '') + ' · ' + p.name + ' · Taught in the Novel Lab', h: '#b-' + b.id, lk: b.type !== 'MB', mb: b.type === 'MB', c: p.color, top: b.type === 'MB' });
});
SM.glossary.forEach(function (g) {
if (g.posture) return;
idx.push({ t: g.t, k: g.k + ' · ' + g.d, h: '#g-' + SM.slug(g.t), dot: 'Aa', c: '#636a86', alt: (g.a || []).join(' ') });
});
var alias = { midpoint: 'point of no return', 'dark night': 'all is lost', 'dark night of the soul': 'all is lost', finale: 'climax', 'inciting incident': 'inciting event', 'opening image': 'opening', 'final image': 'the end', 'catalyst': 'inciting event', 'break into two': 'crossing the threshold', 'three act': 'act i', 'four act': 'act i', 'character arc': 'the sleeper' };
idx.forEach(function (it) { it.s = (it.t + ' ' + (it.alt || '') + ' ' + it.k).toLowerCase(); });
idx.forEach(function (it) { Object.keys(alias).forEach(function (k) { if (it.t.toLowerCase().indexOf(alias[k]) === 0 || it.t.toLowerCase().indexOf(alias[k]) === 5) it.s += ' ' + k; }); });
var pal = document.createElement('div');
pal.className = 'bs-search'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-modal', 'true'); pal.setAttribute('aria-label', 'Search the beat sheet');
pal.innerHTML = '<div class="bs-search__box"><label class="bs-search__bar"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>' +
'<input type="search" placeholder="Search acts, postures, beats and terms" aria-label="Search acts, postures, beats and terms" autocomplete="off"><kbd>Esc</kbd></label>' +
'<ul class="bs-search__list" role="listbox"></ul><div class="bs-search__foot"><span>↑ ↓ to move</span><span>Enter to jump</span></div></div>';
document.body.appendChild(pal);
var pIn = pal.querySelector('input'), pList = pal.querySelector('ul'), sel = 0, shown = [], lastFocus = null;
function score(it, q) {
var t = it.t.toLowerCase();
if (t === q) return 0; if (t.indexOf(q) === 0) return 1; if (t.indexOf(q) > -1) return 2;
return it.s.indexOf(q) > -1 ? 3 : 9;
}
function render() {
var q = pIn.value.trim().toLowerCase();
shown = q ? idx.map(function (it) { return { it: it, s: score(it, q) }; }).filter(function (x) { return x.s < 9; })
.sort(function (a, b) { return a.s - b.s; }).slice(0, 12).map(function (x) { return x.it; })
: idx.filter(function (it) { return it.top; });
sel = Math.min(sel, Math.max(0, shown.length - 1));
pList.innerHTML = shown.length ? shown.map(function (it, i) {
return '<li><a href="' + it.h + '" role="option" class="' + (i === sel ? 'is-sel' : '') + '" data-i="' + i + '"><span class="bs-search__dot' + (it.mb ? ' is-mb' : '') + (it.lk ? ' is-lk' : '') + '" style="--pc:' + it.c + '">' +
(it.ico ? UI.icon(it.ico) : it.mb ? STAR : it.lk ? LOCK : esc(it.dot)) + '</span><span><span class="bs-search__t">' + esc(it.t) + '</span><span class="bs-search__k">' + esc(it.k) + '</span></span></a></li>';
}).join('') : '<li class="bs-search__empty">Nothing matches. Try a beat like “midpoint” or a term like “Ghost Narrative”.</li>';
}
function openSearch() { lastFocus = document.activeElement; pal.classList.add('is-on'); pIn.value = ''; sel = 0; render(); pIn.focus(); }
function closeSearch() { if (!pal.classList.contains('is-on')) return; pal.classList.remove('is-on'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
pIn.addEventListener('input', function () { sel = 0; render(); });
pIn.addEventListener('keydown', function (e) {
if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); render(); }
else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); render(); }
else if (e.key === 'Enter') { e.preventDefault(); if (shown[sel]) { closeSearch(); go(shown[sel].h, true); } }
});
pList.addEventListener('mousemove', function (e) {
var a = e.target.closest('a[data-i]'); if (!a) return; var i = +a.getAttribute('data-i');
if (i !== sel) { sel = i; [].forEach.call(pList.querySelectorAll('a'), function (x, j) { x.classList.toggle('is-sel', j === sel); }); }
});
pal.addEventListener('click', function (e) { if (e.target === pal) closeSearch(); });
document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-search]')) { e.preventDefault(); openSearch(); } });
document.addEventListener('keydown', function (e) {
var tag = (document.activeElement && document.activeElement.tagName) || '';
var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (document.activeElement && document.activeElement.isContentEditable);
if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openSearch(); }
else if (e.key === 'Escape') closeSearch();
});
if (/[?&]sent=1/.test(location.search)) {
document.documentElement.classList.add('bs-sent');
var fc = $('.bs-form__copy');
if (fc) {
fc.innerHTML = '<p class="smx-eyebrow">Sent</p><h2>It’s on its way to your inbox</h2>' +
'<p>Check your email for the Story Clock primer and the four acts guide. Want them right now? Download the PDF here.</p>' +
'<div class="bs-form__ok"><a class="bs-btn bs-btn--gold" href="' + PDF + '" target="_blank" rel="noopener">Download the PDF</a>' +
'<a class="bs-btn bs-btn--ghost" href="/novel-lab">See the Novel Lab</a></div>';
setTimeout(function () { go('#get-the-guide'); }, 300);
}
}
if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { go(location.hash, true); }, 400);
})(SMX, SMXUI);
}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot()}();
