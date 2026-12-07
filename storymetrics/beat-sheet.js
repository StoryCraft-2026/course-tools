/* Storymetrics public beat sheet behaviour. Built by storymetrics/public/build.js. Edit storymetrics/public, not this file. */
!function(){function boot(){
var SMX=(function(){var D={"acts":[{"n":1,"roman":"I","name":"Disruption","range":"1–25%","movement":"Established equilibrium is destabilized and a new opportunity requires an active commitment.","overview":"The protagonist's established reality is disrupted. Attempts to accommodate the disruption expose the limitations of the Armored Identity, creating the conditions for the transformational journey. The protagonist progresses from a reactive response to an event to becoming committed to the central conflict."},{"n":2,"roman":"II","name":"Exploration","range":"~26–50%","movement":"From unfamiliarity to finding a new standing culminating in irreversible escalation.","overview":"The protagonist explores the implications of the original disruption, acquiring knowledge, developing competencies, and testing assumptions. As antagonistic forces become increasingly defined, the protagonist discovers that the conflict is more complex and consequential than initially understood."},{"n":3,"roman":"III","name":"Confrontation","range":"~51–75%","movement":"Assertive zeal amidst intensified conflict requires crafty tactics garnering major wins, but ultimately debilitating defeat.","overview":"Armed with the understanding acquired at the Point of No Return, the protagonist takes increasingly decisive action. Direct confrontation gives way to more sophisticated strategies, but incomplete understanding and unresolved internal contradictions undermine apparent progress."},{"n":4,"roman":"IV","name":"Integration","range":"~76–100%","movement":"Self reckoning paves the way for conscious awakening and the ultimate confrontation and climax; and, finally personal authorship.","overview":"The protagonist confronts the deeper implications of the journey, reassessing their relationship with the Ghost Narrative, protective Identity, and the foundational forces of antagonism."}],"postures":[{"id":"sleeper","num":"","label":"Status Quo","name":"The Sleeper","short":"Sleeper","act":1,"from":1,"to":10,"range":"1–10%","color":"#7f918a","summary":"The Sleeper operates inside an unexamined Status Quo, relying on familiar habits and protective behaviors (Armored Identity) while often blind to, or in denial about the deep yearning, need, or sense of destiny simmering below the surface."},{"id":"skeptic","num":"I","label":"Sector I","name":"The Skeptic","short":"Skeptic","act":1,"from":11,"to":18,"range":"~11–18%","color":"#5f9480","summary":"The Skeptic is guarded and resistant to the beckoning disruption, questioning the opportunity and refusing call, clinging to old rules or rationalizations to stay safe in the cocoon of familiarity."},{"id":"orphan","num":"II","label":"Sector II","name":"The Orphan","short":"Orphan","act":1,"from":19,"to":25,"range":"~19–25%","color":"#3f8580","summary":"The Orphan is figuratively or literally stripped of family, support system, easy shelter or old certainties. By the end of Sector II, the Orphan finally truly engages with their Primary Objective, and sets out to achieve their goal."},{"id":"wanderer","num":"III","label":"Sector III","name":"The Wanderer","short":"Wanderer","act":2,"from":26,"to":33,"range":"~26–33%","color":"#2a7579","summary":"The Wanderer navigates unfamiliar terrain, testing new rules, and gathering allies and tools without yet understanding the full cost or face of the conflict."},{"id":"initiate","num":"IV","label":"Sector IV","name":"The Initiate","short":"Initiate","act":2,"from":34,"to":42,"range":"~34–42%","color":"#18656e","summary":"The Initiate makes tangible advances, actively securing a place in this new world order, learning skills, making alliances. Antagonistic opposition sharpens."},{"id":"seeker","num":"V","label":"Sector V","name":"The Seeker","short":"Seeker","act":2,"from":43,"to":50,"range":"~43–50%","color":"#2a566b","summary":"The Seeker is driven by deepening purpose, pressing toward the hidden truth at the center of the conflict. Stakes escalate. A life-changing dilemma leads to an inescapable truth: there’s no turning back."},{"id":"warrior","num":"VI","label":"Sector VI","name":"The Warrior","short":"Warrior","act":3,"from":51,"to":58,"range":"~51–58%","color":"#9a4f36","summary":"The Warrior engages the conflict head-on with hard-won skill and resolve. But conceit and victory are often ridiculed by profound humbling, betrayal and defeat."},{"id":"shadowdancer","num":"VII","label":"Sector VII","name":"The Shadowdancer","short":"Shadowdancer","act":3,"from":59,"to":66,"range":"~59–66%","color":"#614f66","summary":"The Shadowdancer must turn inward to explore what they are truly willing to do to achieve their goal. Personal reckoning and a dance of wits is required of them, emerging with a newfound willingness to operate covertly, think laterally, or venture into moral grey zones."},{"id":"sophomore","num":"VIII","label":"Sector VIII","name":"The Sophomore","short":"Sophomore","aka":"Wise-Fool","act":3,"from":67,"to":75,"range":"~67–75%","color":"#aa6641","summary":"The Sophomore (Wise-Fool) ventures forth with smug overconfidence in their new plan and confidence. Blindsided by a central flaw, lingering voices of a Ghost thought to be in the past, haunting echoes qualify the stakes for all there is to lose."},{"id":"seer","num":"IX","label":"Sector IX","name":"The Seer","short":"Seer","act":4,"from":76,"to":83,"range":"~76–83%","color":"#8a7350","summary":"The Seer is stripped of illusions in the aftermath of collapse, finally seeing the consequence of their flaw, core wound, or the source of their Ghost Narrative. They see the true nature of their opposition, what truly matters, and what they’re actually fighting for."},{"id":"ascendant","num":"X","label":"Sector X","name":"The Ascendant","short":"Ascendant","act":4,"from":84,"to":92,"range":"~84–92%","color":"#a77f3f","summary":"The Ascendant metabolizes internal clarity into purposeful external action. Direct confrontation with Shadow Arc ignites the Ultimate Crisis, culminating in the Essential Catharsis."},{"id":"wayfinder","num":"XI","label":"Sector XI","name":"The Wayfinder","short":"Wayfinder","act":4,"from":93,"to":96,"range":"~93–96%","color":"#b89256","summary":"The Wayfinder embodies the integration of knowledge, experience, skill, and Essence. The Wayfinder does not merely understand the thematic truth of the Story; they enact it."},{"id":"storyteller","num":"XII","label":"Sector XII","name":"The Storyteller","short":"Storyteller","act":4,"from":97,"to":100,"range":"~97–100%","color":"#3d5a50","summary":"The Storyteller represents the protagonist's evolving capacity to assume authorship of their own narrative."}],"beats":[{"id":"opening","pct":1,"pos":"1%","name":"Opening / First Beat","type":"RB","posture":"sleeper","fn":"Establishes the protagonist’s familiar world; how they operate, what they yearn for and what holds them back.","prompt":"How can you reveal character through dilemma & action?"},{"id":"core","pct":5,"pos":"~5%","name":"Fascinating Core","type":"RB","posture":"sleeper","fn":"Hints at the story’s thematic heart.","prompt":"What larger question is already present?"},{"id":"inciting","pct":10,"pos":"~10%","name":"Inciting Event","type":"MB","posture":"sleeper","fnLabel":"Disruption","fn":"Status Quo is disrupted. Ultimately nothing will ever be the same as it was. The Story is now set in motion.","prompt":"What changes, and why is this disruption consequential to this Protagonist (and the story)?"},{"id":"call","pct":12,"pos":"~12%","name":"Call to Adventure","type":"","posture":"skeptic","fn":"Makes the demands of the disruption apparent.","prompt":"What is being asked of the protagonist? What internalized beliefs or self-doubts make them resist this initial call?"},{"id":"mentorship","pct":15,"pos":"~15%","name":"Mentorship","type":"","posture":"skeptic","fn":"Introduces an ally, perspective, tool, or experience that will guide the protagonist forward.","prompt":"What will help them engage with the central problem posed by the inciting event?"},{"id":"catalyst","pct":18,"pos":"~18%","name":"Essential Catalyst","type":"SB","posture":"skeptic","fn":"Challenges their Armored Identity.","prompt":"What experience pierces the protective identity they have established and gives the first glimpse of who they really are, want to be, or will need to become?"},{"id":"threshold","pct":25,"pos":"~25%","name":"Crossing the Threshold","type":"MB","posture":"orphan","fnLabel":"Commitment","fn":"Commits to engaging with the unknown.","prompt":"What choice or circumstance takes the protagonist fully into unfamiliar territory?"},{"id":"rite","pct":33,"pos":"~33%","name":"Rite of Passage","type":"SB","posture":"wanderer","fn":"Demonstrates ability to navigate the new reality.","prompt":"What challenge or opportunity shows that the protagonist can engage more meaningfully?"},{"id":"pivot4","pct":38,"pos":"~38%","name":"Sector IV Pivot","type":"PV","posture":"initiate","fn":"Introduces a consequential complication or discovery that challenges emerging competence and confidence.","prompt":"What unexpected turn challenges the protagonist’s initial approach?"},{"id":"shadowrising","pct":42,"pos":"~42%","name":"Shadow Rising","type":"SB","posture":"initiate","fn":"Bring antagonism and central conflict into sharper focus.","prompt":"What reveals the greater nature or reach of the opposition?"},{"id":"ponr","pct":50,"pos":"~50%","name":"Point of No Return","type":"MB","posture":"seeker","fnLabel":"Irreversible Escalation","fn":"A revelation, reversal, consequential decision, or irreversible escalation fundamentally recontextualizes the conflict. The protagonist enters the second half of the journey with heightened stakes and a fundamentally altered relationship with the central dramatic problem.","prompt":"What raises the stakes and makes retreat untenable?"},{"id":"pyrrhic","pct":58,"pos":"~58%","name":"Pyrrhic Victory","type":"SB","posture":"warrior","fn":"Success reveals a setback. New strategies fail, and expose the cost of apparent progress.","prompt":"What hard-won victory carries a price that demands a new approach?"},{"id":"pivot7","pct":62,"pos":"~62%","name":"Sector VII Pivot","type":"PV","posture":"shadowdancer","fn":"Complications require personal inquiry and assessment of commitment. Perhaps it’s time to explore lateral, strategic, covert, risky, morally grey, or psychologically complex approaches to tackle this opponent.","prompt":"What turn exposes a new risk or hidden dimension of the conflict? Where and how far is the Protagonist willing to take it?"},{"id":"mirage","pct":66,"pos":"~66%","name":"The Mirage","type":"SB","posture":"shadowdancer","fn":"Create an illusion of control.","prompt":"What apparent breakthrough conceals a consequential blind spot?"},{"id":"allislost","pct":75,"pos":"~75%","name":"All Is Lost","type":"MB","posture":"sophomore","fnLabel":"Collapse","fn":"Antagonistic forces reveal the depths of their depravity, extent of their scheming, and sheer might, striking at the core of the protagonist's Essence and the very reason they needed their Armored Identity, and the risk of the very journey they embarked upon. What was once the most unimaginable and dire circumstance now becomes fully realized. The primary Plan fails, forcing collapse.","prompt":"What is the worst thing that could possibly happen to the Protagonist as we met them in Act I?"},{"id":"reckoning","pct":83,"pos":"~83%","name":"Essential Reckoning","type":"SB","posture":"seer","fn":"The protagonist finally recognizes the origins, purpose, and limitations of their Armored Identity, bringing about an Essential Reckoning. Here they recognize the deeper truth about themselves.","prompt":"Stripped of their familiar certainties and defenses, what is the protagonist now capable of perceiving about themselves, the conflict, and the relationship between the two?"},{"id":"crisis","pct":90,"pos":"~90%","name":"Ultimate Crisis","type":"MB","posture":"ascendant","fnLabel":"Existential confrontation","fn":"Antagonistic forces confront the protagonist with a potentially catastrophic crisis, compromising Essence, while Armored Identity makes its final stand.","prompt":"How could the Antagonistic forces trigger the very same dynamic that fomented the Ghost Narrative, collapsed the Essence and ignited the Armored Identity?"},{"id":"catharsis","pct":92,"pos":"~92%","name":"Essential Catharsis","type":"SB","posture":"ascendant","fn":"Release unconscious dependence on protective Identity.","prompt":"What must the protagonist relinquish, accept or embrace in order to step fully into themselves?"},{"id":"climax","pct":96,"pos":"~96%","name":"Climax","type":"MB","posture":"wayfinder","fnLabel":"Resolution","fn":"The Protagonist is now capable of consciously deploying the competencies that once served their protective Identity without being unconsciously governed by it. Here, integration becomes action.","prompt":"What decisive action that was previously unavailable or inconceivable to the Protagonist brings thematic resonance and delivers a meaningful resolution to the central dramatic problem?"},{"id":"lastbeat","pct":98.5,"pos":"~97–100%","name":"Aftermath / Last Beat","type":"RB","posture":"storyteller","fn":"Reveal the consequences and meaning of the journey.","prompt":"How might the ending echo or reframe the themes introduced in the opening?"}],"designations":[{"code":"MB","name":"Major Beat","def":"A fundamental structural hinge that alters the trajectory of the narrative."},{"code":"SB","name":"Sector Beat","def":"A consequential Beat that precipitates a shift in archetypal posture."},{"code":"RB","name":"Resonance Beat","def":"A Beat of particular thematic, symbolic, or emotional significance, often reflecting the voice of the author."},{"code":"PV","name":"Pivot Beat","def":"A consequential turn within an Act or Sector that advances the narrative without necessarily precipitating an archetypal transition."}],"howTo":["Storymetrics speaks to narrative cadence, and is not intended as a formula. It provides structural reference points, analytical instruments, and developmental resources that support creative authorship without prescribing narrative content.","Use this beat sheet where it is most helpful to *your process*: for some, that will be as an outlining tool, pantsers may find it helpful for orientation, or to free-write toward certain plotted milestones; and, others find it more helpful when revising. In the end it’s your story and you decide its direction—these beats will help you most when you’re stuck or unsure of what to do next.","Start with your protagonist and their Primary Objective: the central conflict and desired outcome.","At each beat, ask what changes, how it affects the pursuit of that objective, and what it reveals about the character and the opposition.","Percentages are approximate positions based on prevailing narrative movements, not hard and fast rules; dramatic function comes first."],"glossary":[{"t":"Story Clock","d":"Maps the progressive evolution of a protagonist through four Acts and thirteen archetypal postures, beginning with the Sleeper in the Status Quo and culminating with the Storyteller in Sector XII.","k":"Framework","key":"story-clock"},{"t":"Archetypal Posture","a":["archetypal posture","Archetypal Postures","archetypal postures"],"d":"An evolving psychological and behavioral posture rather than a fixed character type. Each reflects the protagonist's relationship with the central dramatic problem, the forces of antagonism, and their own developing understanding of themselves and the world.","k":"Framework","key":"archetypal-posture"},{"t":"Sector","a":["Sectors"],"d":"One of the twelve segments of the Story Clock, each associated with an evolving archetypal posture. Sector Beats precipitate the shift from one posture to the next.","k":"Framework","key":"sector"},{"t":"Braided Trifecta","d":"Three interconnected narrative threads that run through the whole journey: the Outer Journey, the Inner Journey, and the Shadow Arc.","k":"Framework","key":"braided-trifecta"},{"t":"Agency Arc","d":"Interwoven throughout the three threads of the Braided Trifecta, it tracks the protagonist's evolving relationship with choice, consequence, self-determination, and responsibility.","k":"Framework","key":"agency-arc"},{"t":"Status Quo","d":"The established world before the central dramatic journey begins. In Storymetrics, the Status Quo is deliberately not designated as a Sector: it represents the absence of the central dramatic journey, not the absence of narrative, activity, tension, or conflict.","k":"Framework","key":"status-quo"},{"t":"Outer Journey","d":"Charts the protagonist’s pursuit of a conscious objective through evolving strategies, escalating resistance, consequential choices, and their outcomes.","k":"Outer Journey","key":"outer-journey"},{"t":"Primary Objective","d":"What the protagonist consciously wants to achieve. When this objective is achieved either the story is over, or there is a realization that this is not their actual objective, and rather reflects an outdated mindset.","k":"Outer Journey","key":"primary-objective"},{"t":"Plan","d":"The strategy through which the protagonist seeks to achieve their Primary Objective.","k":"Outer Journey","strict":true,"key":"plan"},{"t":"Resistance","d":"The obstacles, complications, and counterforces that challenge the protagonist’s pursuit.","k":"Outer Journey","strict":true,"key":"resistance"},{"t":"Conflict","d":"The consequential collision between the protagonist’s pursuit and the forces of opposition.","k":"Outer Journey","strict":true,"key":"conflict"},{"t":"Resolution","d":"The outcome of the pursuit, whether through achievement, failure, relinquishment, or transformation of the original objective.","k":"Outer Journey","strict":true,"key":"resolution"},{"t":"Inner Journey","d":"The transformational journey through which the protagonist's Armored Identity is challenged by the Catalyst, creating the potential for Essence to assume leadership.","k":"Inner Journey","key":"inner-journey"},{"t":"Armored Identity","a":["protective Identity","protective identity","armored Identity"],"d":"The protective self, often unconscious, the protagonist has constructed in response to past experiences, wounds, or beliefs.","k":"Inner Journey","key":"armored-identity"},{"t":"Ghost Narrative","d":"A lingering trauma or unresolved belief rooted in the character's past that informs their current behaviors, inner conflict, and outward Identity. It is very often unconscious; much of the Inner Journey revolves around the protagonist retracing its source.","k":"Inner Journey","key":"ghost-narrative"},{"t":"Catalyst","d":"The person, experience, or influence that challenges the protective Armored Identity and creates the potential for transformation.","k":"Inner Journey","key":"catalyst"},{"t":"Essence","d":"The authentic self that emerges as the protagonist relinquishes the unconscious authority of their protective Identity.","k":"Inner Journey","key":"essence"},{"t":"Shadow Arc","d":"The evolution and progressive unveiling of the antagonistic forces driving the conflict and challenging the protagonist's worldview.","k":"Shadow Arc","key":"shadow-arc"},{"t":"Ambient Pressure","d":"Diffuse forces of resistance exerting pressure on the protagonist and their world.","k":"Shadow Arc","key":"ambient-pressure"},{"t":"Villain","d":"The personification of antagonism, giving the opposition a more recognizable and tangible form.","k":"Shadow Arc","key":"villain"},{"t":"Overlord Antagonist","d":"(optional) The higher-order power, institution, or entity directing or enabling the Villain, where applicable.","k":"Shadow Arc","key":"overlord-antagonist"},{"t":"Uber-Antagonist","d":"The foundational existential, psychological, or systemic force underlying the conflict—often transcended rather than defeated.","k":"Shadow Arc","key":"uber-antagonist"},{"t":"Major Beat","a":["MB","Major Beats"],"d":"A fundamental structural hinge that alters the trajectory of the narrative.","k":"Beat designation","key":"major-beat"},{"t":"Sector Beat","a":["SB","Sector Beats"],"d":"A consequential Beat that precipitates a shift in archetypal posture.","k":"Beat designation","key":"sector-beat"},{"t":"Resonance Beat","a":["RB"],"d":"A Beat of particular thematic, symbolic, or emotional significance, often reflecting the voice of the author.","k":"Beat designation","key":"resonance-beat"},{"t":"Pivot Beat","a":["Pivots","Pivot"],"d":"A consequential turn within an Act or Sector that advances the narrative without necessarily precipitating an archetypal transition.","k":"Beat designation","key":"pivot-beat"},{"t":"Charge of Change","d":"Whether a scene creates a real shift in tension or outcome. In a tragedy, Key Beats will most likely have opposing Charge of Change for all primary turning points.","k":"Diagnostic","key":"charge-of-change"},{"t":"Inciting Event","d":"A consequential disruption fundamentally alters the Status Quo and introduces or activates the central dramatic problem.","k":"Beat · ~10% MB","key":"inciting-event"},{"t":"Call to Adventure","d":"Makes the demands of the disruption apparent. Even enthusiastic acceptance of the Call to Adventure may conceal resistance to its deeper implications.","k":"Beat · ~12%","key":"call-to-adventure"},{"t":"Essential Catalyst","d":"A consequential experience that pierces the Armored Identity and gives the first glimpse of the transformation that they will need to undergo.","k":"Beat · ~18% SB","key":"essential-catalyst"},{"t":"Crossing the Threshold","d":"Through choice, circumstance, or a combination of both, the protagonist commits to pursuing their Primary Objective, enters into unfamiliar territory, and thus engages with the central conflict.","k":"Beat · ~25% MB","key":"crossing-the-threshold"},{"t":"Rite of Passage","d":"The protagonist acquires or demonstrates sufficient understanding, adaptability, or competence to engage more meaningfully in the central conflict.","k":"Beat · ~33% SB","key":"rite-of-passage"},{"t":"Sector IV Pivot","d":"Introduces a consequential complication or discovery, challenging the protagonist's emerging competence and sustaining the dramatic momentum of Act II.","k":"Beat · ~38% Pivot","key":"sector-iv-pivot"},{"t":"Shadow Rising","d":"The antagonistic threat becomes more clearly defined, immediate, or personal, revealing a greater dimension of the conflict.","k":"Beat · ~42% SB","key":"shadow-rising"},{"t":"Point of No Return","d":"A revelation, reversal, consequential decision, or irreversible escalation fundamentally recontextualizes the conflict.","k":"Beat · ~50% MB","key":"point-of-no-return"},{"t":"Pyrrhic Victory","d":"A tactical achievement, costly confrontation, or qualified success exposes the limitations of the protagonist's current approach. Progress comes at a meaningful price.","k":"Beat · ~58% SB","key":"pyrrhic-victory"},{"t":"Sector VII Pivot","d":"Introduces a consequential turn that complicates the protagonist's evolving strategies and exposes previously unrecognized dimensions of the confrontation.","k":"Beat · ~62% Pivot","key":"sector-vii-pivot"},{"t":"The Mirage","a":["Mirage"],"d":"Apparent progress, a breakthrough, or a newly viable strategy creates the perception that the protagonist has acquired the means to prevail. This perception conceals a critical blind spot.","k":"Beat · ~66% SB","key":"the-mirage"},{"t":"All Is Lost","d":"The protagonist's strategy collapses, their understanding proves insufficient, and the protective logic of the Armored Identity can no longer adequately reconcile them with reality.","k":"Beat · ~75% MB","key":"all-is-lost"},{"t":"Essential Reckoning","d":"The protagonist comes into a fundamentally altered relationship with their Ghost Narrative, recognizing the protective purpose of their Armored Identity while confronting its limitations.","k":"Beat · ~83% SB","key":"essential-reckoning"},{"t":"Ultimate Crisis","d":"Antagonistic pressure converges across the Braided Trifecta, confronting the protagonist with a potentially catastrophic predicament. Armored Identity makes its final stand.","k":"Beat · ~90% MB","key":"ultimate-crisis"},{"t":"Essential Catharsis","d":"Through a consequential emotional, relational, or existential release, the protagonist relinquishes their unconscious dependence upon armored Identity, creating the conditions for integrated action.","k":"Beat · ~92% SB","key":"essential-catharsis"},{"t":"Climax","d":"The decisive resolution of the central dramatic conflict demonstrates the relationship between the protagonist's transformation and the story's thematic truth. The three threads of the Braided Trifecta converge in consequential action.","k":"Beat · ~96% MB","key":"climax"},{"t":"Last Beat","a":["Aftermath"],"d":"The narrative echoes, reframes, or responds to its opening thematic proposition. It may offer closure, ambiguity, or an invitation into a subsequent journey.","k":"Beat · ~97–100% RB","key":"last-beat"}]};
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
D.slug=slug;D.esc=esc;D.md=esc;D.typeNames={MB:"Major Beat",SB:"Sector Beat",RB:"Resonance Beat",PV:"Pivot"};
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
function $(sel) { return document.querySelector('.bs ' + sel) || document.querySelector(sel); }
function $$(sel) { return [].slice.call(document.querySelectorAll(sel)); }
$$('.bs [data-ico]').forEach(function (el) { el.outerHTML = UI.icon(el.getAttribute('data-ico')); });
$$('.bs [data-spine]').forEach(function (el) { el.innerHTML = UI.spine(); });
roots.forEach(function (r) { UI.linkify(r); });
UI.initTips(document.body, { refHref: '' });
var hero = $('.bs-hero');
if (hero) requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('is-in'); }, 60); });
var rv = $$('.bs .bs-steps li, .bs .bs-pos__card, .bs .bs-deep__list li, .bs .bs-cmp, .bs .bs-sheet');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
rv.forEach(function (el) { el.classList.add('bs-rv'); });
var io = new IntersectionObserver(function (es) {
es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px' });
rv.forEach(function (el) { io.observe(el); });
}
function go(hash, flash) {
var el = document.getElementById(hash.replace(/^#/, ''));
if (!el) return false;
var y = el.getBoundingClientRect().top + window.pageYOffset - 86;
window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
if (history.replaceState) history.replaceState(null, '', '#' + el.id);
var target = el.classList.contains('bs-beat') ? el : (el.closest && el.closest('.bs-beat'));
if (flash && target) { target.classList.remove('is-hit'); void target.offsetWidth; target.classList.add('is-hit'); }
return true;
}
document.addEventListener('click', function (e) {
var a = e.target.closest && e.target.closest('a[href^="#"]');
if (!a || !a.closest('.bs, .bs-search')) return;
var h = a.getAttribute('href');
if (h.length > 1 && document.getElementById(h.slice(1))) { e.preventDefault(); closeSearch(); go(h, true); }
});
var nav = $('.bs-nav'), acts = $$('.bs .bs-act'), bands = $$('.bs .bs-nav__bar i'), links = $$('.bs .bs-nav__links a[data-act]');
var posEls = $$('.bs .bs-pos');
function spy() {
var hb = hero ? hero.getBoundingClientRect().bottom : 0;
if (nav) nav.classList.toggle('is-on', hb < 0);
var y = window.innerHeight * .3, act = null, pos = null;
acts.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) act = s.getAttribute('data-act'); });
posEls.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) pos = s.getAttribute('data-posture'); });
links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('data-act') === act); });
bands.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-posture') === pos); });
}
var spyT = 0;
window.addEventListener('scroll', function () { if (!spyT) spyT = requestAnimationFrame(function () { spyT = 0; spy(); }); }, { passive: true });
spy();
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
SM.acts.forEach(function (a) { idx.push({ t: 'Act ' + a.roman + ': ' + a.name, k: a.range + ' · ' + a.movement, h: '#act-' + a.n, dot: a.roman, c: '#17231e' }); });
SM.postures.forEach(function (p) { idx.push({ t: p.name, k: p.label + ' · ' + p.range + ' · ' + p.summary, h: '#p-' + p.id, ico: p.id, c: p.color }); });
SM.beats.forEach(function (b) { var p = SM.postureById(b.posture); idx.push({ t: b.name, k: b.pos + (b.type ? ' · ' + SM.typeNames[b.type] : '') + ' · ' + b.fn, h: '#b-' + b.id, dot: b.pos.replace(/[~%]/g, '').split('–')[0], c: p.color, mb: b.type === 'MB' }); });
SM.glossary.forEach(function (g) {
if (g.posture || /^Beat ·/.test(g.k)) return;
idx.push({ t: g.t, k: g.k + ' · ' + g.d, h: '#g-' + SM.slug(g.t), dot: 'Aa', c: '#6b7a70', alt: (g.a || []).join(' ') });
});
idx.forEach(function (it) { it.s = (it.t + ' ' + (it.alt || '') + ' ' + it.k).toLowerCase(); });
var pal = document.createElement('div');
pal.className = 'bs-search'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-modal', 'true'); pal.setAttribute('aria-label', 'Search the beat sheet');
pal.innerHTML = '<div class="bs-search__box"><label class="bs-search__bar"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>' +
'<input type="search" placeholder="Search beats, postures and terms" aria-label="Search beats, postures and terms" autocomplete="off"><kbd>Esc</kbd></label>' +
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
: idx.filter(function (it) { return it.mb || /^Act /.test(it.t); });
sel = Math.min(sel, Math.max(0, shown.length - 1));
pList.innerHTML = shown.length ? shown.map(function (it, i) {
return '<li><a href="' + it.h + '" role="option" class="' + (i === sel ? 'is-sel' : '') + '" data-i="' + i + '"><span class="bs-search__dot' + (it.mb ? ' is-mb' : '') + '" style="--pc:' + it.c + '">' +
(it.ico ? UI.icon(it.ico) : esc(it.dot)) + '</span><span><span class="bs-search__t">' + esc(it.t) + '</span><span class="bs-search__k">' + esc(it.k) + '</span></span></a></li>';
}).join('') : '<li class="bs-search__empty">Nothing matches. Try a beat like “midpoint” or a term like “Ghost Narrative”.</li>';
}
var alias = { midpoint: 'point of no return', 'dark night': 'all is lost', 'dark night of the soul': 'all is lost', 'call to action': 'call to adventure', finale: 'climax', 'inciting incident': 'inciting event', 'b story': 'mentorship', 'opening image': 'opening', 'final image': 'last beat', 'denouement': 'aftermath' };
idx.forEach(function (it) { Object.keys(alias).forEach(function (k) { if (it.t.toLowerCase().indexOf(alias[k]) === 0) it.s += ' ' + k; }); });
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
'<p>Check your email for the beat sheet. Want it right now? Download it here.</p>' +
'<div class="bs-form__ok"><a class="bs-btn bs-btn--gold" href="https://storycraft-2026.github.io/course-tools/storymetrics/storymetrics-beat-sheet.pdf" target="_blank" rel="noopener">Download the PDF</a>' +
'<a class="bs-btn bs-btn--ghost" href="/novel-lab">See the Novel Lab</a></div>';
setTimeout(function () { go('#get-the-beat-sheet'); }, 300);
}
}
if (location.hash && document.getElementById(location.hash.slice(1))) setTimeout(function () { go(location.hash, true); }, 400);
})(SMX, SMXUI);
}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot()}();
