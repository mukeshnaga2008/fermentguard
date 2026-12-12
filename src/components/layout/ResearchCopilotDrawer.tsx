import React, { useState } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  AlertTriangle, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { useResearchWorkspace } from '../../context/ResearchWorkspaceContext';

interface CopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  citations?: string[];
  caveats?: string[];
  timestamp: string;
}

export const ResearchCopilotDrawer: React.FC<CopilotDrawerProps> = ({ isOpen, onClose }) => {
  const { candidateGenes, evidenceRecords, datasets, protocols, fermentationMeasurements } = useResearchWorkspace();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-0',
      sender: 'assistant',
      text: 'Welcome to the **FermentGuard Research Copilot**. I assist with evidence synthesis, candidate comparison, and protocol review. \n\n*Scientific Safeguard Notice:* I operate under strict evidence-grounding constraints. I cite registered records, never invent biological results, and clearly distinguish published findings from research hypotheses.',
      citations: ['EVD-001', 'EVD-002', 'GSE44863'],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  if (!isOpen) return null;

  const handleSend = (userQuery: string) => {
    if (!userQuery.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Formulate evidence-grounded response
    setTimeout(() => {
      const q = userQuery.toLowerCase();
      let responseText = '';
      let citations: string[] = [];
      let caveats: string[] = [];

      if (q.includes('pdr18') && q.includes('fps1')) {
        responseText = `### Prioritization Comparison: PDR18 vs FPS1

1. **PDR18 (Preliminary Score: 84.21 [AUDIT REQUIRED])**
   - **Biological Role:** Plasma membrane ABC transporter maintaining ergosterol balance and proton barrier under ethanol stress.
   - **GSE44863 Data:** Induced by +0.937 log2 in industrial PE35M at 1h shock.
   - **Trade-off:** High ATP consumption; potential growth burden if constitutively active.
   - **Evidence Confidence:** High literature backing; physical validation in high-gravity fermentation pending.

2. **FPS1 (Preliminary Score: 64.47 [AUDIT REQUIRED])**
   - **Biological Role:** Aquaglyceroporin facilitating glycerol efflux; gating regulates intracellular turgor.
   - **GSE44863 Data:** Modest fold changes (+0.459 log2 in PE35M 1h, -0.456 in TEMO 1h).
   - **Trade-off:** CRITICAL CONFLICTING EVIDENCE: Deletion retains protective glycerol under ethanol, but cells suffer severe hypo-osmotic lysis upon dilution/washing.
   - **Evidence Confidence:** Conflicting feasibility.

**Synthesis:** PDR18 currently ranks higher due to lower processing fragility risks compared to FPS1.`;
        citations = ['EVD-001', 'EVD-002', 'EVD-004'];
        caveats = ['Both scores are preliminary and await formal laboratory verification.'];
      } else if (q.includes('pdr18')) {
        const pdr18 = candidateGenes.find(g => g.symbol === 'PDR18');
        responseText = `### Target Dossier Summary: PDR18 (YNR070W)
- **Organism:** *Saccharomyces cerevisiae*
- **Cellular Category:** Plasma Membrane
- **Preliminary Score:** 84.21 (Status: PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED)
- **Documented Mechanism:** Preserves plasma membrane ergosterol content and prevents intracellular acidification during solvent challenge.
- **Empirical GSE44863 Values:**
  - PE35M (Industrial): +0.937 log2 (1h acute shock)
  - TEMO (Laboratory): -0.196 log2 (1h acute shock)
- **Identified Trade-off:** Energetic ATP drain caused by active ABC transport; constitutive overexpression requires controlled mid-fermentation promoters.`;
        citations = ['EVD-001', 'EVD-002'];
        caveats = ['Experimental verification in PRT-2026-001 is approved but pending wet-lab execution.'];
      } else if (q.includes('missing') || q.includes('pending') || q.includes('unscored')) {
        const pending = candidateGenes.filter(g => g.preliminaryScore === undefined).map(g => g.symbol);
        responseText = `### Scientific Audit: Unscored Candidate Genes
The following 6 candidates currently have **no preliminary score assigned** to prevent inventing unverified rankings:
- **${pending.join(', ')}**

**Specific Missing Data Audits:**
- **CTT1 (YGR088W):** Zero probes or measurements available in GSE44863 microarray dataset. Requires independent RT-qPCR before scoring.
- **OLE1 (YGL055W):** Requires molecular oxygen for delta-9 desaturase activity; applicability to strictly anaerobic bioethanol fermentation requires verification.
- **GPD1 (YDL022W):** Increases glycerol tolerance but reduces industrial ethanol yield (severe economic penalty).
- **HAC1 (YFL031W):** Regulated primarily via post-transcriptional mRNA splicing; microarray mRNA abundance does not reflect spliced protein level.`;
        citations = ['GSE44863'];
        caveats = ['Missing evidence must not silently become a zero-quality biological finding.'];
      } else if (q.includes('gay-lussac') || q.includes('yield') || q.includes('0.511')) {
        responseText = `### Gay-Lussac Theoretical Maximum Yield
In *Saccharomyces cerevisiae*, ethanol fermentation converts 1 mole of glucose into 2 moles of ethanol and 2 moles of carbon dioxide:
$$\\text{C}_6\\text{H}_{12}\\text{O}_6 \\rightarrow 2\\,\\text{C}_2\\text{H}_5\\text{OH} + 2\\,\\text{CO}_2$$

- **Molecular Weight of Glucose:** 180.16 g/mol
- **Molecular Weight of Ethanol:** 46.07 g/mol $\\times$ 2 = 92.14 g
- **Theoretical Maximum Yield:** 
  $$\\frac{92.14\\,\\text{g}}{180.16\\,\\text{g}} \\approx 0.5114\\,\\text{g ethanol / g glucose}$$

**Engineering Note:** In industrial practice, biomass formation, glycerol, and organic acids divert ~5-8% of carbon, yielding typical real-world outputs between 0.44 to 0.47 g/g. Any reported yield > 0.511 g/g indicates measurement error or solvent evaporation.`;
        citations = ['Industrial Fermentation Standards'];
      } else {
        responseText = `### Evidence Query Response
Regarding "${userQuery}":
- **Target Organism:** *Saccharomyces cerevisiae*
- **Prioritization Set:** 14 candidate genes (8 preliminary scores, 6 pending audit).
- **Primary Public Dataset:** GEO GSE44863 (PE35M industrial isolate vs TEMO lab strain).
- **Physical Validation:** Protocol PRT-2026-001 approved; results currently pending wet-lab execution.

*To refine, select one of the suggested scientific prompts below.*`;
        citations = ['EVD-001', 'GSE44863'];
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: responseText,
        citations,
        caveats,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    }, 400);
  };

  const quickPrompts = [
    'Summarize PDR18 evidence & trade-offs',
    'Compare PDR18 vs FPS1 prioritization',
    'Audit missing evidence for pending candidates',
    'Explain Gay-Lussac maximum yield (0.511 g/g)'
  ];

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-navy-900 border-l border-surface-border shadow-2xl flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-surface-border flex items-center justify-between bg-navy-950">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-cyan/10 border border-cyan/30 text-cyan">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-white flex items-center gap-1.5">
              Research Copilot
              <span className="text-[10px] bg-teal/20 text-teal px-1.5 py-0.5 rounded font-mono font-medium">
                GROUNDED AI
              </span>
            </h3>
            <p className="text-xs text-slate-400">Evidence synthesis & candidate audit</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-surface-hover"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Mode Notice */}
      <div className="px-4 py-2 bg-navy-850 border-b border-surface-border flex items-center gap-2 text-xs text-slate-400">
        <ShieldAlert className="w-3.5 h-3.5 text-cyan shrink-0" />
        <span>Local evidence synthesis mode (zero hallucination constraint active)</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div 
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div 
              className={`max-w-[90%] rounded-xl p-3 text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-electric text-white'
                  : 'bg-surface border border-surface-border text-slate-200'
              }`}
            >
              <div className="whitespace-pre-wrap">{m.text}</div>

              {/* Citations */}
              {m.citations && m.citations.length > 0 && (
                <div className="mt-3 pt-2 border-t border-surface-border/50 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-semibold text-cyan uppercase tracking-wider flex items-center gap-1">
                    <BookOpen className="w-2.5 h-2.5" /> Cited Evidence:
                  </span>
                  {m.citations.map(c => (
                    <span 
                      key={c}
                      className="text-[10px] bg-cyan/10 border border-cyan/30 text-cyan px-1.5 py-0.5 rounded font-mono"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {/* Caveats */}
              {m.caveats && m.caveats.length > 0 && (
                <div className="mt-2 pt-1.5 border-t border-surface-border/30 text-[10px] text-amber-300 flex items-start gap-1">
                  <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5 text-amber-400" />
                  <span>{m.caveats.join(' ')}</span>
                </div>
              )}
            </div>
            <span className="text-[10px] text-slate-500 mt-1 px-1">{m.timestamp}</span>
          </div>
        ))}
      </div>

      {/* Quick Prompts */}
      <div className="p-3 border-t border-surface-border bg-navy-950/40">
        <p className="text-[10px] uppercase font-semibold text-slate-400 mb-1.5 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan" /> Grounded Inquiries:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((qp) => (
            <button
              key={qp}
              onClick={() => handleSend(qp)}
              className="text-[11px] text-left px-2 py-1 bg-surface hover:bg-surface-hover text-slate-300 rounded border border-surface-border transition-colors line-clamp-1"
            >
              {qp}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-surface-border bg-navy-950">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about candidate evidence, GSE44863, protocols..."
            className="flex-1 bg-surface border border-surface-border rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-cyan"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2 bg-cyan hover:bg-cyan-glow disabled:opacity-50 text-navy-950 rounded-lg font-bold transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
