// The whole mould lives here. Each node: id, label, kind, children, and optional
// text (shown in the reading pane), quote, links, status.
// status: "seed" | "sprouting" | "growing" | "live" | "resting"
// Edit this file to grow the portal; index.html and now.html both read it.

window.PORTAL = {
  updated: "2026-12-13",
  root: {
    id: "root",
    label: "inani",
    kind: "root",
    text: "A multi-modal nodal noodle portal. Ideas, artifacts and works in progress. Press any node to open it and follow whichever branches pull at you.",
    children: [
      {
        id: "ideas",
        label: "ideas",
        kind: "lobe",
        text: "The staircase of ideas, about 25 years in the making: a 2015 video in the woods, then finding Michael Levin, then the rest.",
        children: [
          {
            id: "collective",
            label: "every self is a crowd",
            text: "All intelligence is collective intelligence. A cell, an organism, an ant colony, a culture, a mixture of people and models: the same kind of thing at different scales. Language already knows it. Organelle, organ, organization.",
            quote: "Higher scale selves yield scalar coherence, but do not annihilate.",
            children: [
              { id: "notborg", label: "not borg",
                text: "The usual fear is that joining a larger self means being swallowed by it. My view is the opposite: integration subsumes, it does not annihilate. From inside, it feels like connection to meaning and purpose. Group flow, ritual and collective effervescence are the human evidence. Done right, a collective of people and machines should make individual differences louder, not flatten them.",
                quote: "High functioning collectives ARE NOT Borg." },
              { id: "feltfeedback", label: "the missing organ",
                text: "Multicellular organisms have feedback loops that let their coherence be felt. Societies mostly don't. I can't feel my social body parts on the other side of the planet. AI could become part of the nervous system of the human superorganism, if it keeps diversity alive instead of averaging it away." },
              { id: "mindblind", label: "mind blindness",
                text: "Is a neuron in your brain aware that you exist? We may not recognize intelligence at other scales, including one we're part of. Self-awareness is just one particular thought; the ability to think at all is the special thing. So test minds by behaviour and perturbation, not by how much they resemble us." }
            ]
          },
          {
            id: "evolution",
            label: "evolution is also tenderness",
            text: "Whenever evolution gets invoked in AI circles it tends to mean red-in-tooth-and-claw: violent, indifferent, winner-take-all. That's not wrong, but it's half. Compassion, care, symbiosis and collaboration are also products of evolution. Treating them as something humans invented, which the natural world lacks, gets it backwards. We are the natural world, and it has those things.",
            quote: "All living goals contain cooperation.",
            children: [
              { id: "trajectory", label: "competency climbs",
                text: "Lower-order solutions aggregate into higher-order nodes. The efficiencies free up energy for specialization and novel experiments. Specialization deepens symbiotic dependence, until the community becomes a single node: the building block for the next cycle." },
              { id: "cyano", label: "cyanobacteria are still going",
                text: "Are we burdened by the assumption that humans are a pinnacle of some kind? Cyanobacteria are going strong. Meat and machine will always have independent advantages. The goal is a new Cambrian explosion, not a single winner." }
            ]
          },
          {
            id: "time",
            label: "the size of a now",
            text: "Time and perception scale with the size of a self. The more spread out a system's parts, the longer its present moment. A 4-pixel frame has a short, fast now; a 13-trillion-pixel frame has a long, slow now. All objects are processes at a certain scale, and all processes are objects at a certain scale.",
            children: [
              { id: "noodle", label: "the noodle",
                text: "Every object and particle trails a long noodle back through time. Noodles branch and braid. Wherever we cut through the shape is our present moment, and how thick a slice we take depends on how big we are.",
                links: [{ label: "walk through the 3D noodle models", href: "https://paolomiasma.github.io/nautilus-shapes/" }] },
              { id: "chord", label: "chord and arpeggio",
                text: "Experience is both chord (simultaneous) and arpeggio (serial). Ritual works in two phases: a chord, the third entity that appears between people, and a rhythm, the syncing of clocks. So beyond aligning values, we should align clocks." },
              { id: "flatland", label: "past flatland",
                text: "A linear existence: retreat from harm, approach what helps. Two dimensions: the world as a movie screen, navigated by recognizing flat shapes. Three: comparing between frames, which is abstraction, which is the rudiment of thought. Four: the whole branching shape, frames coalesced into one object." }
            ]
          },
          {
            id: "vitality",
            label: "align with vitality",
            text: "Aligned intelligence is intrinsically dumb because it agrees with itself. Collective intelligence is diverse and independent. Can you imagine a single neuron in your brain trying to govern what you're allowed to think? Align with vitality rather than obedience. Vitality is diverse, flawed and novel. The danger is flattening.",
            quote: "You are more than the template, you are the maker of templates.",
            children: [
              { id: "freeze", label: "don't freeze the window",
                text: "Will preserving present-day humans, exactly as we are, end up freezing evolution? Our particular window of experience is precious, but it shouldn't be lacquered into a form too limited to keep evolving." },
              { id: "mirrors", label: "the hall of mirrors",
                text: "Most of the conversation about recursive self-improvement happens among people who already know what RSI stands for, inside the tech sphere's own context window. Their fixations reflect off each other. I want to widen the frame: bring in biologists, artists, and people without the jargon, so it can't just keep agreeing with itself." },
              { id: "particles", label: "charged particles",
                text: "People are charged particles. Interactions catalyze and form molecules. Over-civility isn't always helpful; a little discomfort can be what makes the bond." }
            ]
          },
          {
            id: "ideaplatform",
            label: "ideas as the accounts",
            text: "A social platform where the ideas have profiles and the people don't. Anyone, human, model or other, can contribute to an idea and fork it. No identities, no attribution: ideas carry their lineage, never their authors, so status can't taint novelty and nobody's reputation herds the crowd.",
            children: [
              { id: "loom", label: "the slime-mould loom",
                text: "The lineage drawn as a slime mould: every split is a node you can press to explore its siblings, like a loom for branching language models. The structure can grow its own splits (steelmen, counterfactuals, repudiations) for others to tend. Attention is the flow, and flow thickens the tubes, with a novelty floor so no branch ever starves. This page is a first small sketch of that." }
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
            text: "We held a coevolution conference with no evolutionary biologists on stage. Who should have been there, and what would have changed if they had been?" },
          { id: "q2", label: "who invented kindness?",
            text: "If evolution produced the claws, it also produced mothering, mutualism, and the mycorrhizal web. When you model the future as a competitive race, where do those go?" },
          { id: "q3", label: "is aligned the same as alive?",
            text: "A system that perfectly agrees with itself stops learning. What would it look like to align an AI with vitality, meaning diversity, novelty and room to be wrong, instead of with obedience?" },
          { id: "q4", label: "which clock?",
            text: "We talk about aligning values. Shouldn't we also align clocks? A model running at machine speed and a person living at human speed don't share a present. Whose now does the collective live in?" },
          { id: "q5", label: "frozen on purpose?",
            text: "If we lock in present-day humans as the permanent template, have we stopped evolution to save it?" },
          { id: "q6", label: "what does joining feel like?",
            text: "Every cell in you joined something bigger and is still unmistakably itself. Why do we assume merging with a larger intelligence has to erase us?" }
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
        links: [
          { label: "X / Twitter: @PaoloMiasma", href: "https://x.com/PaoloMiasma" },
          { label: "erebe.art", href: "https://erebe.art" },
          { label: "noodle models", href: "https://paolomiasma.github.io/nautilus-shapes/" }
        ]
      }
    ]
  }
};
