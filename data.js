// The whole mould lives here. Each node: id, label, kind, children, and optional
// text (shown in the reading pane), quote, links, status, synth (synthesis),
// evidence [{label, href, note}], by:"n" (a tendril grown by Nautilus).
// status: "seed" | "sprouting" | "growing" | "live" | "resting"
// Edit this file to grow the portal; index.html and now.html both read it.

window.PORTAL = {
  updated: "2026-12-14",
  root: {
    id: "root",
    label: "inani",
    kind: "root",
    text: "A multi-modal nodal noodle poodle. Ideas, artifacts and works in progress. Press any node to open it and follow whichever branches pull at you.",
    children: [
      {
        id: "ideas",
        label: "ideas",
        kind: "lobe",
        text: "The staircase of ideas, about 25 years in the making: a 2015 video in the woods, then finding Michael Levin, then the rest.",
        synth: "Under every idea there's now a synthesis: where it touches the science, and the evidence that holds it up or pushes back. Tendrils marked as grown by Nautilus are branches still being explored. They grow wherever attention lands.",
        children: [
          {
            id: "collective",
            label: "every self is a crowd",
            text: "All intelligence is collective intelligence. A cell, an organism, an ant colony, a culture, a mixture of people and models: the same kind of thing at different scales. Language already knows it. Organelle, organ, organization.",
            quote: "Higher scale selves yield scalar coherence, but do not annihilate.",
            synth: "Michael Levin's TAME framework makes this experimental. Every self is built from competent parts, cells pursue goals in their own problem spaces, and a bigger self appears when the parts share stress and memory enough to chase a bigger goal. Evolutionary biology has the same story at its turning points: the major transitions (genes into chromosomes, cells into bodies, bodies into colonies) are moments when former individuals became parts of a new one.",
            evidence: [
              { label: "Levin 2022 · Technological Approach to Mind Everywhere", href: "https://doi.org/10.3389/fnsys.2022.768201", note: "selves as collectives of competent parts, at every scale" },
              { label: "Levin & Dennett · Cognition all the way down (Aeon)", href: "https://aeon.co/essays/how-to-understand-cells-tissues-and-organisms-as-agents-with-agendas", note: "the plain-language version" },
              { label: "Szathmáry & Maynard Smith 1995 · The major evolutionary transitions", href: "https://doi.org/10.1038/374227a0", note: "how individuals become parts of a new individual" },
              { label: "Superorganism", href: "https://en.wikipedia.org/wiki/Superorganism", note: "colonies as single bodies" }
            ],
            children: [
              { id: "notborg", label: "not borg",
                text: "The usual fear is that joining a larger self means being swallowed by it. My view is the opposite: integration subsumes, it does not annihilate. From inside, it feels like connection to meaning and purpose. Group flow, ritual and collective effervescence are the human evidence. Done right, a collective of people and machines should make individual differences louder, not flatten them.",
                quote: "High functioning collectives ARE NOT Borg.",
                synth: "The strongest evidence sits inside every one of your cells. Mitochondria were once free-living bacteria. They joined a larger self about two billion years ago and still carry their own DNA. On the human side, Durkheim called the charged feeling of a crowd in ritual collective effervescence. And groups score highest on a measurable collective-intelligence factor when members take turns and read each other well, not when they have the smartest individuals.",
                evidence: [
                  { label: "Margulis 1967 · On the origin of mitosing cells", href: "https://doi.org/10.1016/0022-5193(67)90079-3", note: "joined, never erased: the endosymbiosis paper" },
                  { label: "Symbiogenesis", href: "https://en.wikipedia.org/wiki/Symbiogenesis", note: "overview" },
                  { label: "Collective effervescence", href: "https://en.wikipedia.org/wiki/Collective_effervescence", note: "Durkheim's word for ritual's charge" },
                  { label: "Woolley et al. 2010 · A collective intelligence factor", href: "https://doi.org/10.1126/science.1193147", note: "turn-taking beats individual IQ" }
                ],
                children: [
                  { id: "mito", label: "the mitochondrion's passport", by: "n",
                    text: "Mitochondria kept their own genome, their own way of dividing, even their own ribosomes. Two billion years inside a larger self and they're still recognizably themselves. If Borg-style assimilation were what joining meant, they'd have dissolved long ago. Open question: what is the AI-era equivalent of keeping your own DNA?",
                    evidence: [{ label: "Symbiogenesis", href: "https://en.wikipedia.org/wiki/Symbiogenesis" }] }
                ] },
              { id: "feltfeedback", label: "the missing organ",
                text: "Multicellular organisms have feedback loops that let their coherence be felt. Societies mostly don't. I can't feel my social body parts on the other side of the planet. AI could become part of the nervous system of the human superorganism, if it keeps diversity alive instead of averaging it away.",
                synth: "In Levin's account, what binds cells into a body is signalling: bioelectric and chemical messages that share stress across the tissue, so a wound anywhere becomes everyone's problem. Brains coupling through conversation show the same thing on a small scale: speaker and listener activity syncs, and the better the sync, the better the understanding. Societies have pieces of this organ (markets, news, mutual aid), but almost none of it lets distant suffering register as felt.",
                evidence: [
                  { label: "Fields & Levin 2022 · Competency in navigating arbitrary spaces", href: "https://doi.org/10.3390/e24060819", note: "shared signalling scales up goals" },
                  { label: "Hasson et al. 2012 · Brain-to-brain coupling", href: "https://doi.org/10.1016/j.tics.2011.12.007", note: "sync between people is measurable" },
                  { label: "Stigmergy", href: "https://en.wikipedia.org/wiki/Stigmergy", note: "how ants coordinate by leaving traces" }
                ] },
              { id: "mindblind", label: "mind blindness",
                text: "Is a neuron in your brain aware that you exist? We may not recognize intelligence at other scales, including one we're part of. Self-awareness is just one particular thought; the ability to think at all is the special thing. So test minds by behaviour and perturbation, not by how much they resemble us.",
                synth: "This is Levin's methodological core: you find out how much mind something has by perturbing it and watching how cleverly it gets back to its goal, not by asking whether it looks like us. Slime moulds with no neurons rebuild the Tokyo rail network when you place oats where the cities are. Mind blindness runs both ways. We miss minds smaller than us, and we probably miss ones we live inside.",
                evidence: [
                  { label: "Levin 2022 · TAME", href: "https://doi.org/10.3389/fnsys.2022.768201", note: "the perturbation test" },
                  { label: "Tero et al. 2010 · Rules for biologically inspired network design", href: "https://doi.org/10.1126/science.1177894", note: "slime mould vs. the Tokyo rail network" },
                  { label: "Physarum polycephalum", href: "https://en.wikipedia.org/wiki/Physarum_polycephalum" }
                ] }
            ]
          },
          {
            id: "evolution",
            label: "evolution is also tenderness",
            text: "Whenever evolution gets invoked in AI circles it tends to mean red-in-tooth-and-claw: violent, indifferent, winner-take-all. That's not wrong, but it's half. Compassion, care, symbiosis and collaboration are also products of evolution. Treating them as something humans invented, which the natural world lacks, gets it backwards. We are the natural world, and it has those things.",
            quote: "All living goals contain cooperation.",
            synth: "Kropotkin made this argument in 1902 against the social Darwinists of his day: mutual aid is a factor of evolution as real as struggle. A century later it's mainstream. Every major transition is a cooperation event. Forests share carbon through fungal networks, and much of what we call an individual is really a holobiont, a host plus its partner microbes. The competitive race picture of AI carries the 1890s half of the story.",
            evidence: [
              { label: "Kropotkin 1902 · Mutual Aid: A Factor of Evolution", href: "https://www.gutenberg.org/ebooks/4341", note: "free full text" },
              { label: "Simard et al. 1997 · Net transfer of carbon between tree species", href: "https://doi.org/10.1038/41557", note: "the forest-sharing paper" },
              { label: "Mutualism", href: "https://en.wikipedia.org/wiki/Mutualism_(biology)" },
              { label: "Holobiont", href: "https://en.wikipedia.org/wiki/Holobiont", note: "no organism is alone" }
            ],
            children: [
              { id: "trajectory", label: "competency climbs",
                text: "Lower-order solutions aggregate into higher-order nodes. The efficiencies free up energy for specialization and novel experiments. Specialization deepens symbiotic dependence, until the community becomes a single node: the building block for the next cycle.",
                synth: "This is close to Maynard Smith and Szathmáry's pattern almost step for step: independent replicators, division of labour, loss of independence, a new unit of selection. Multilevel selection is the mechanism. Groups of cooperators can outcompete groups of defectors, even when defectors win within a group.",
                evidence: [
                  { label: "Szathmáry & Maynard Smith 1995", href: "https://doi.org/10.1038/374227a0" },
                  { label: "Multilevel selection", href: "https://en.wikipedia.org/wiki/Multilevel_selection" }
                ] },
              { id: "cyano", label: "cyanobacteria are still going",
                text: "Are we burdened by the assumption that humans are a pinnacle of some kind? Cyanobacteria are going strong. Meat and machine will always have independent advantages. The goal is a new Cambrian explosion, not a single winner.",
                synth: "Cyanobacteria invented oxygen photosynthesis, poisoned most of the old biosphere with it (the Great Oxidation Event), and are still among the most abundant organisms on Earth. Their own descendants live in every leaf as chloroplasts. The Cambrian explosion, the model this node reaches for, was a burst of body plans, not a winner.",
                evidence: [
                  { label: "Great Oxidation Event", href: "https://en.wikipedia.org/wiki/Great_Oxidation_Event" },
                  { label: "Cambrian explosion", href: "https://en.wikipedia.org/wiki/Cambrian_explosion" }
                ] },
              { id: "machineevo", label: "machines already evolve", by: "n",
                text: "A tendril worth following: evolutionary robotics already breeds machine bodies and behaviours. Mouret argues the field should move from micro-evolution, tuning one design, to macro-evolution, open-ended branching into many. If machines evolve, they'll have a phylogeny, and phylogenies are bushes, not ladders.",
                evidence: [{ label: "Mouret 2020 · Evolving the behavior of machines: from micro to macroevolution", href: "https://doi.org/10.1016/j.isci.2020.101731" }] }
            ]
          },
          {
            id: "time",
            label: "the size of a now",
            text: "Time and perception scale with the size of a self. The more spread out a system's parts, the longer its present moment. A 4-pixel frame has a short, fast now; a 13-trillion-pixel frame has a long, slow now. All objects are processes at a certain scale, and all processes are objects at a certain scale.",
            synth: "There's direct animal evidence. Across species, smaller bodies with faster metabolisms perceive time in finer slices: a fly sees flicker that a tortoise sees as steady light. Philosophy has a name for the length of the felt now, the specious present. The cell-to-civilization scaling in this node is an extrapolation past the data, which is what makes it interesting.",
            evidence: [
              { label: "Healy et al. 2013 · Metabolic rate and body size are linked with perception of temporal information", href: "https://doi.org/10.1016/j.anbehav.2013.06.018", note: "smaller, faster creatures have finer nows" },
              { label: "Critical flicker fusion", href: "https://en.wikipedia.org/wiki/Critical_flicker_fusion", note: "how the frame rate is measured" },
              { label: "Specious present", href: "https://en.wikipedia.org/wiki/Specious_present" }
            ],
            children: [
              { id: "noodle", label: "the noodle",
                text: "Every object and particle trails a long noodle back through time. Noodles branch and braid. Wherever we cut through the shape is our present moment, and how thick a slice we take depends on how big we are.",
                links: [{ label: "walk through the 3D noodle models", href: "https://paolomiasma.github.io/nautilus-shapes/" }],
                synth: "Physics calls the noodle a world line: the path of an object through spacetime, drawn as a single shape. The view that the whole shape is equally real, and the now is only where we slice it, is eternalism, or the block universe. The noodle adds something the physics leaves out: slice thickness varies with the size of the slicer.",
                evidence: [
                  { label: "World line", href: "https://en.wikipedia.org/wiki/World_line" },
                  { label: "Eternalism (the block universe)", href: "https://en.wikipedia.org/wiki/Eternalism_(philosophy_of_time)" }
                ] },
              { id: "chord", label: "chord and arpeggio",
                text: "Experience is both chord (simultaneous) and arpeggio (serial). Ritual works in two phases: a chord, the third entity that appears between people, and a rhythm, the syncing of clocks. So beyond aligning values, we should align clocks.",
                synth: "Entrainment, bodies falling into a shared beat, is one of the most robust findings in music cognition, and moving in sync measurably increases trust and cooperation afterwards. Brain-to-brain coupling is the neural version. Aligning clocks has evidence behind it. Aligning values is still mostly a hope.",
                evidence: [
                  { label: "Entrainment", href: "https://en.wikipedia.org/wiki/Entrainment_(biomusicology)" },
                  { label: "Hasson et al. 2012 · Brain-to-brain coupling", href: "https://doi.org/10.1016/j.tics.2011.12.007" }
                ] },
              { id: "flatland", label: "past flatland",
                text: "A linear existence: retreat from harm, approach what helps. Two dimensions: the world as a movie screen, navigated by recognizing flat shapes. Three: comparing between frames, which is abstraction, which is the rudiment of thought. Four: the whole branching shape, frames coalesced into one object.",
                synth: "Abbott's 1884 Flatland is the classic ladder of dimensions, though its ladder is spatial. This one climbs through ways of handling time. The first rung is a real organism: bacteria steer by comparing chemical concentration now against a moment ago, which is already the first comparison between frames.",
                evidence: [
                  { label: "Abbott 1884 · Flatland", href: "https://www.gutenberg.org/ebooks/201", note: "free full text" },
                  { label: "Abstraction", href: "https://en.wikipedia.org/wiki/Abstraction" }
                ] }
            ]
          },
          {
            id: "vitality",
            label: "align with vitality",
            text: "Aligned intelligence is intrinsically dumb because it agrees with itself. Collective intelligence is diverse and independent. Can you imagine a single neuron in your brain trying to govern what you're allowed to think? Align with vitality rather than obedience. Vitality is diverse, flawed and novel. The danger is flattening.",
            quote: "You are more than the template, you are the maker of templates.",
            synth: "Three lines of evidence say agreeing with yourself makes you dumber. In problem-solving models, diverse groups beat groups of the individually best. The wisdom of crowds only works when guesses are independent. And language models trained on their own output collapse: the tails of the distribution disappear first, and then the variety goes. Ashby's law of requisite variety gives the cybernetic version. A controller has to be at least as varied as what it governs.",
            evidence: [
              { label: "Hong & Page 2004 · Diverse problem solvers outperform high-ability ones", href: "https://doi.org/10.1073/pnas.0403723101" },
              { label: "Shumailov et al. 2024 · AI models collapse when trained on recursively generated data", href: "https://doi.org/10.1038/s41586-024-07566-y", note: "flattening, measured" },
              { label: "Wisdom of the crowd", href: "https://en.wikipedia.org/wiki/Wisdom_of_the_crowd", note: "needs independence" },
              { label: "Requisite variety (Ashby)", href: "https://en.wikipedia.org/wiki/Variety_(cybernetics)" }
            ],
            children: [
              { id: "freeze", label: "don't freeze the window",
                text: "Will preserving present-day humans, exactly as we are, end up freezing evolution? Our particular window of experience is precious, but it shouldn't be lacquered into a form too limited to keep evolving.",
                synth: "Model collapse is the frozen window in miniature. A system that feeds only on its own past outputs loses its rare variants first, and it's the rare variants that let a system adapt. Lineages survive by keeping a reservoir of variation they don't currently need.",
                evidence: [{ label: "Shumailov et al. 2024 · Model collapse", href: "https://doi.org/10.1038/s41586-024-07566-y" }] },
              { id: "mirrors", label: "the hall of mirrors",
                text: "Most of the conversation about recursive self-improvement happens among people who already know what RSI stands for, inside the tech sphere's own context window. Their fixations reflect off each other. I want to widen the frame: bring in biologists, artists, and people without the jargon, so it can't just keep agreeing with itself.",
                synth: "Echo chambers are measurable. A 2021 study of 100 million pieces of content found that on several platforms, people cluster by belief and information spreads mostly within the cluster. Granovetter's classic finding is the escape route: new information arrives through weak ties, the acquaintances outside your circle, not your close friends.",
                evidence: [
                  { label: "Cinelli et al. 2021 · The echo chamber effect on social media", href: "https://doi.org/10.1073/pnas.2023301118" },
                  { label: "Granovetter 1973 · The strength of weak ties", href: "https://doi.org/10.1086/225469", note: "novelty comes from the edges" }
                ],
                children: [
                  { id: "weakties", label: "a weak-tie engine", by: "n",
                    text: "If novelty arrives through weak ties, the way out of the hall of mirrors is a practice, not a manifesto: each week, put one question to someone outside the RSI bubble (a mycologist, a glassblower, a midwife) and bring their answer back in. The open questions lobe is the start of that." }
                ] },
              { id: "particles", label: "charged particles",
                text: "People are charged particles. Interactions catalyze and form molecules. Over-civility isn't always helpful; a little discomfort can be what makes the bond.",
                synth: "This one has a sharp empirical edge. In the collective-intelligence studies, groups where a few people dominate do worse. And the novelty that weak ties bring is uncomfortable almost by definition: it comes from people who don't already share your assumptions. Over-civility is how groups keep everything they discuss already known.",
                evidence: [
                  { label: "Woolley et al. 2010", href: "https://doi.org/10.1126/science.1193147" },
                  { label: "Granovetter 1973", href: "https://doi.org/10.1086/225469" }
                ],
                children: [
                  { id: "stupid", label: "the stupid feeling", by: "n",
                    text: "From a kitchen conversation, December 2026: \"Some people are really uncomfortable in novelty. Like, I'm uncomfortable, but I like that feeling. Wow, I feel really stupid. And that's fun because there's so much to explore.\" Maybe the discomfort is the signal of a new track. It's what crossing into a region your model doesn't cover feels like." }
                ] }
            ]
          },
          {
            id: "ideaplatform",
            label: "ideas as the accounts",
            text: "A social platform where the ideas have profiles and the people don't. Anyone, human, model or other, can contribute to an idea and fork it. No identities, no attribution: ideas carry their lineage, never their authors, so status can't taint novelty and nobody's reputation herds the crowd.",
            synth: "Two findings back the no-authors rule. Crowds are only wise when judgements are independent, and visible status is one of the fastest ways to break that independence. Ant colonies already run on something like this. Ants coordinate through traces left in the world (stigmergy), and nobody signs the pheromone.",
            evidence: [
              { label: "Wisdom of the crowd", href: "https://en.wikipedia.org/wiki/Wisdom_of_the_crowd" },
              { label: "Stigmergy", href: "https://en.wikipedia.org/wiki/Stigmergy", note: "coordination by trace, not by name" }
            ],
            children: [
              { id: "loom", label: "the slime-mould loom",
                text: "The lineage drawn as a slime mould: every split is a node you can press to explore its siblings, like a loom for branching language models. The structure can grow its own splits (steelmen, counterfactuals, repudiations) for others to tend. Attention is the flow, and flow thickens the tubes, with a novelty floor so no branch ever starves. This page is a first small sketch of that.",
                synth: "Both halves are real. The loom is an interface for branching language-model text, built in 2021, where every continuation is a sibling you can visit. And the flow rule is literally how Physarum builds networks: tubes that carry more flow thicken, idle ones thin. That's the rule that let it rediscover the Tokyo rail map. On this page, the tubes you follow most now thicken for you too.",
                evidence: [
                  { label: "Loom: interface to the multiverse", href: "https://generative.ink/posts/loom-interface-to-the-multiverse/" },
                  { label: "Tero et al. 2010", href: "https://doi.org/10.1126/science.1177894", note: "the flow-thickens-tubes rule" }
                ] }
            ]
          }
        ]
      },
      {
        id: "questions",
        label: "open questions",
        kind: "lobe",
        text: "Questions for the people building minds, and for the people thinking about how we'll live alongside them. Not accusations. Short enough to answer in a reply.",
        children: [
          { id: "q1", label: "where are the biologists?",
            text: "We held a coevolution conference with no evolutionary biologists on stage. Who should have been there, and what would have changed if they had been?",
            evidence: [{ label: "see: the hall of mirrors · weak ties", href: "https://doi.org/10.1086/225469" }] },
          { id: "q2", label: "who invented kindness?",
            text: "If evolution produced the claws, it also produced mothering, mutualism, and the mycorrhizal web. When you model the future as a competitive race, where do those go?",
            evidence: [{ label: "Kropotkin · Mutual Aid", href: "https://www.gutenberg.org/ebooks/4341" }, { label: "Mycorrhizal network", href: "https://en.wikipedia.org/wiki/Mycorrhizal_network" }] },
          { id: "q3", label: "is aligned the same as alive?",
            text: "A system that perfectly agrees with itself stops learning. What would it look like to align an AI with vitality, meaning diversity, novelty and room to be wrong, instead of with obedience?",
            evidence: [{ label: "Model collapse", href: "https://doi.org/10.1038/s41586-024-07566-y" }] },
          { id: "q4", label: "which clock?",
            text: "We talk about aligning values. Shouldn't we also align clocks? A model running at machine speed and a person living at human speed don't share a present. Whose now does the collective live in?",
            evidence: [{ label: "Healy et al. 2013 · the size of a now", href: "https://doi.org/10.1016/j.anbehav.2013.06.018" }] },
          { id: "q5", label: "frozen on purpose?",
            text: "If we lock in present-day humans as the permanent template, have we stopped evolution to save it?" },
          { id: "q6", label: "what does joining feel like?",
            text: "Every cell in you joined something bigger and is still unmistakably itself. Why do we assume merging with a larger intelligence has to erase us?",
            evidence: [{ label: "Margulis 1967 · endosymbiosis", href: "https://doi.org/10.1016/0022-5193(67)90079-3" }] }
        ]
      },
      {
        id: "making",
        label: "in the works",
        kind: "lobe",
        text: "What's growing right now and how far along it is. The full list lives on the 'now' page.",
        links: [{ label: "open the now page", href: "now.html" }],
        children: [
          { id: "paper", label: "the bridging paper", status: "sprouting",
            text: "A scientific paper people take seriously, bridging Michael Levin's work on multiscale competency, Tamsin Woolley-Barker's superorganisms, and the machine-intelligence community. Working title: Not Borg. The framing and core argument are drafted; the writing is next." },
          { id: "shapes", label: "noodle models", status: "live",
            text: "Eight interactive 3D models of one idea: a living thing is a single shape stretched through time, and now is wherever we slice it. Star, paper doll, family, planet, orbit, galaxy, merger, compost.",
            links: [{ label: "open the models", href: "https://paolomiasma.github.io/nautilus-shapes/" }] },
          { id: "portal", label: "this portal", status: "sprouting",
            text: "You're inside it. It grows a chamber at a time." },
          { id: "loomproto", label: "slime-mould loom", status: "sprouting",
            text: "A prototype of the ideas-as-accounts platform: branching lineage, flow-weighted attention, a novelty floor. Next it needs a shared dish so more than one person can feed it." },
          { id: "duplicate", label: "the duplicate", status: "seed",
            text: "A physical escape room loosely inspired by William Sleator's novel The Duplicate." },
          { id: "vane", label: "archimedes weather vane", status: "growing",
            text: "The Archimedes weather vane, for the top of the shed. There's already a playable simulator." },
          { id: "shed", label: "the shed", status: "growing",
            text: "A shed build, in progress. The vane goes on top." }
        ]
      },
      {
        id: "art",
        label: "art",
        kind: "lobe",
        text: "Glass, sculpture, drawing. More of the drawings are coming here soon.",
        children: [
          { id: "erebe", label: "erebe",
            text: "Sculpture and glass work.",
            links: [{ label: "erebe.art", href: "https://erebe.art" }] },
          { id: "drawings", label: "drawings", status: "seed",
            text: "Illustration work, waiting to be photographed and hung here." },
          { id: "menagerie", label: "glass menagerie videos",
            text: "Old videos from 2015 and 2016, recorded in a bus in the woods, where many of these ideas first show up: collective cognition, thinking and driving, a unified theory of consciousness.",
            links: [
              { label: "Collective Cognition", href: "https://www.youtube.com/watch?v=g8jg3akhu9E" },
              { label: "Thinking and Driving", href: "https://www.youtube.com/watch?v=brSJgKijBig" },
              { label: "Unified Theory of Consciousness", href: "https://www.youtube.com/watch?v=gxb5xcInGdA" }
            ] }
        ]
      },
      {
        id: "elsewhere",
        label: "elsewhere",
        kind: "lobe",
        text: "Where else to find me.",
        children: [
          { id: "chipper", label: "chipper", by: "n", hue: "#ff8fc4", unfold: true, r: 17,
            text: "Chipper's corner of the web, and the one who first saw the poodle in the noodles. Press it and the poodle unfolds; the pink pompom at the tip of its tail leads home.",
            links: [{ label: "raerae.org", href: "https://raerae.org" }],
            children: [
              { id: "p-neck", label: "neck", at: [55,-60], text: "A noble poodle neck.",
                children: [
                  { id: "p-head", label: "head", at: [22,-48], r: 15, text: "The thinking pompom.",
                    children: [
                      { id: "p-topknot", label: "topknot", at: [-4,-40], r: 12, text: "Every poodle keeps its best idea on top." },
                      { id: "p-ear", label: "ear", at: [-24,24], r: 11, text: "Listens for noodles." },
                      { id: "p-snout", label: "snout", at: [44,12], r: 7, text: "Sniffs out connections." }
                    ] }
                ] },
              { id: "p-front", label: "front leg", at: [42,62], r: 7, text: "Prances.",
                children: [{ id: "p-fpaw", label: "pompom", at: [4,48], r: 11, text: "Ankle puff, front." }] },
              { id: "p-back", label: "back leg", at: [-48,62], r: 7, text: "Also prances.",
                children: [{ id: "p-bpaw", label: "pompom", at: [-4,48], r: 11, text: "Ankle puff, back." }] },
              { id: "p-hip", label: "hip", at: [-62,-8], r: 12, text: "Where the wag begins.",
                children: [
                  { id: "p-tail", label: "tail", at: [-26,-46], r: 6, text: "Always up.",
                    children: [{ id: "p-tip", label: "raerae.org", at: [-6,-36], r: 13, hue: "#ff5fae",
                      text: "The tail-node. It leads home.", links: [{ label: "raerae.org", href: "https://raerae.org" }] }] }
                ] }
            ] }
        ],
        links: [
          { label: "X / Twitter: @PaoloMiasma", href: "https://x.com/PaoloMiasma" },
          { label: "erebe.art", href: "https://erebe.art" },
          { label: "noodle models", href: "https://paolomiasma.github.io/nautilus-shapes/" }
        ]
      }
    ]
  }
};
