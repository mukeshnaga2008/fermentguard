import { 
  CandidateGene, 
  DatasetRecord, 
  ExperimentalProtocol, 
  FermentationMeasurement, 
  FacilityZone, 
  EvidenceRecord, 
  ScientificClaim, 
  ProjectMilestone 
} from '../types';

export const INITIAL_CANDIDATE_GENES: CandidateGene[] = [
  {
    symbol: 'PDR18',
    systematicId: 'YNR070W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Plasma membrane ABC transporter of the PDR family; mediates pleiotropic organic acid and ethanol tolerance by preserving plasma membrane ergosterol and lipid integrity.',
    cellularCategory: 'membrane',
    preliminaryScore: 84.21,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'PROPOSED_FOR_VALIDATION',
    evidenceCoverage: 'High',
    potentialTradeoffs: 'Overexpression may impose an energetic ATP burden and alter plasma membrane lipid asymmetry.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Encodes an ATP-binding cassette transporter involved in multidrug resistance. Essential for maintenance of plasma membrane ergosterol content during ethanol and weak acid challenge.',
      relevantLiterature: [
        {
          title: 'The Pdr18 ABC transporter confers tolerance to ethanol in Saccharomyces cerevisiae',
          doi: '10.1007/s00253-011-3746-8',
          finding: 'PDR18 expression reduces ethanol-induced intracellular acidification and maintains plasma membrane integrity.',
          url: 'https://doi.org/10.1007/s00253-011-3746-8'
        }
      ],
      gse44863Data: {
        pe35m_1h: 0.937,
        temo_1h: -0.196,
        pe35m_expo: -0.68,
        temo_expo: 0.346,
        mean_1h: 0.3705,
        mean_expo: -0.167,
        availableValues: 4
      },
      expressionEvidence: 'Demonstrates strain-divergent expression in GSE44863: upregulated in industrial strain PE35M at 1h (0.937 log2) while downregulated in laboratory strain TEMO (-0.196 log2).',
      geneticInterventionEvidence: 'Deletion strains exhibit heightened susceptibility to 8-12% (v/v) ethanol; overexpression studies indicate modest viability improvement under shock conditions.',
      potentialMechanism: 'Active transport or lipid flippase activity preserving membrane barrier properties against passive ethanol diffusion.',
      contradictoryOrUncertainFindings: 'Constitutive high-level overexpression can cause growth retardation in unstressed rich medium.',
      possibleExperimentalHypothesis: 'Targeted inducible overexpression of PDR18 in industrial S. cerevisiae PE35M will increase viable cell counts and shorten fermentation lag phase at >10% (v/v) ethanol.',
      proposedValidationApproach: 'Construct promoter-swapped PDR18 expression cassette under inducible or mid-fermentation promoters (e.g. ADH2 or TEF1) and assay micro-fermentations with online gas chromatography.',
      potentialFitnessAndProductionTradeoffs: 'ATP expenditure from continuous ABC transport could divert metabolic energy away from ethanol production.',
      references: [
        {
          citation: 'Teixeira MC, et al. (2012). The PDR18 ABC transporter mediates ethanol tolerance in yeast. Appl Microbiol Biotechnol 93:1605-1615.',
          doi: '10.1007/s00253-011-3746-8',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  {
    symbol: 'SYM1',
    systematicId: 'YHR005C',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Inner mitochondrial membrane protein required for ethanol tolerance and mitochondrial respiration.',
    cellularCategory: 'metabolic',
    preliminaryScore: 67.11,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'PROPOSED_FOR_VALIDATION',
    evidenceCoverage: 'Medium',
    potentialTradeoffs: 'Mitochondrial burden, possible alterations in retrograde signaling.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Evolutionarily conserved inner mitochondrial membrane protein (homolog of human MPV17). Essential for mitochondrial genome stability and cell viability during ethanol stress.',
      relevantLiterature: [
        {
          title: 'SYM1 overexpression enhances ethanol tolerance and fermentation capacity in yeast',
          doi: '10.1186/s12934-016-0437-z',
          finding: 'Overexpression improved ethanol-stress survival in specific industrial background.',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4771385/'
        }
      ],
      gse44863Data: {
        pe35m_1h: 0.916,
        temo_1h: 1.306,
        pe35m_expo: -1.34,
        temo_expo: -0.313,
        mean_1h: 1.111,
        mean_expo: -0.8265,
        availableValues: 4
      },
      expressionEvidence: 'Sharply induced in both PE35M (0.916 log2) and TEMO (1.306 log2) at 1 hour post 10% ethanol shock, but repressed during exponential adaptation.',
      geneticInterventionEvidence: 'Direct experimental evidence reported: overexpression rescued ethanol sensitivity in sensitive mutants.',
      potentialMechanism: 'Preservation of mitochondrial membrane potential and avoidance of ROS accumulation during ethanol exposure.',
      contradictoryOrUncertainFindings: 'Beneficial phenotype appears strongly strain-dependent and more pronounced under respiratory or semi-aerobic conditions.',
      possibleExperimentalHypothesis: 'Overexpressing SYM1 preserves mitochondrial membrane integrity during late-stage high-gravity fermentation, sustaining cell viability above 12% ethanol.',
      proposedValidationApproach: 'CRISPR-Cas9 mediated locus integration of extra SYM1 copy with mitochondrial localization tracking via GFP fusion.',
      potentialFitnessAndProductionTradeoffs: 'May shift carbon flux towards respiration if oxygen is partially present.',
      references: [
        {
          citation: 'Trott A, et al. (2016). Mitochondrial integrity under ethanol stress. Microb Cell Fact 15:37.',
          doi: '10.1186/s12934-016-0437-z',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  {
    symbol: 'FPS1',
    systematicId: 'YLL043W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Plasma membrane aquaglyceroporin; mediates glycerol and small solute efflux; regulated channel gate sensitive to turgor and membrane stress.',
    cellularCategory: 'membrane',
    preliminaryScore: 64.47,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'PROPOSED_FOR_VALIDATION',
    evidenceCoverage: 'High',
    potentialTradeoffs: 'Glycerol accumulation vs osmotic swelling; deletion can cause hyperosmotic or hypo-osmotic vulnerability.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: true,
    requiresReview: true,
    dossier: {
      functionSummary: 'Aquaglyceroporin channel controlling glycerol exit. Ethanol alters plasma membrane fluidics and channel gating.',
      relevantLiterature: [
        {
          title: 'Role of the Fps1 glycerol facilitator in yeast ethanol tolerance',
          doi: '10.1128/AEM.00845-09',
          finding: 'FPS1 deletion increases intracellular glycerol retention, stabilizing membrane structures under ethanol challenge.',
          url: 'https://journals.asm.org/doi/10.1128/AEM.00845-09'
        }
      ],
      gse44863Data: {
        pe35m_1h: 0.459,
        temo_1h: -0.456,
        pe35m_expo: 0.06,
        temo_expo: -0.355,
        mean_1h: 0.0015,
        mean_expo: -0.1475,
        availableValues: 4
      },
      expressionEvidence: 'Slightly upregulated in PE35M at 1h (0.459 log2), but downregulated in TEMO (-0.456 log2). Overall minor net fold change.',
      geneticInterventionEvidence: 'Engineered deletion (fps1Δ) or constitutively closed mutants demonstrated improved ethanol tolerance in specific lab strains.',
      potentialMechanism: 'Closing or knocking out Fps1 retains osmoprotective intracellular glycerol, counteracting ethanol-induced dehydration and membrane curvature.',
      contradictoryOrUncertainFindings: 'Loss of Fps1 causes cellular lysis when shifting from high gravity to low osmolarity medium, creating severe processing hazards during cell recycling.',
      possibleExperimentalHypothesis: 'Dynamic regulation of Fps1 gating (via phosphorylation-mimic mutants) will protect cells during ethanol accumulation without compromising osmotic recovery.',
      proposedValidationApproach: 'Test fps1 mutant strains under step-wise ethanol increase in fermenter bioreactors monitoring cell lysis by propidium iodide staining.',
      potentialFitnessAndProductionTradeoffs: 'Intracellular glycerol retention can decrease overall extracellular glycerol yield or induce cell bursting upon washing.',
      references: [
        {
          citation: 'Izawa S, et al. (2009). Fps1 aquaglyceroporin and ethanol tolerance. Appl Environ Microbiol 75:6117-6123.',
          doi: '10.1128/AEM.00845-09',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  {
    symbol: 'ETP1',
    systematicId: 'YHL010C',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Ethanol tolerance protein 1; putative RING-finger domain protein involved in ubiquitin-mediated protein quality control under solvent stress.',
    cellularCategory: 'regulatory',
    preliminaryScore: 48.68,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'PROPOSED_FOR_VALIDATION',
    evidenceCoverage: 'Medium',
    potentialTradeoffs: 'Uncharacterized off-target proteolysis or pleiotropic regulatory shifts.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Identified in functional genomic screens for ethanol tolerance. Proposed RING-finger ubiquitin ligase component.',
      relevantLiterature: [
        {
          title: 'Genome-wide screen reveals ETP1 is required for growth in high ethanol',
          doi: '10.1111/j.1567-1364.2009.00497.x',
          finding: 'Deletion impaired growth under ethanol stress; gain-of-function benefit is not established by this result alone.',
          url: 'https://doi.org/10.1111/j.1567-1364.2009.00497.x'
        }
      ],
      gse44863Data: {
        pe35m_1h: 0.929,
        temo_1h: 0.548,
        mean_1h: 0.7385,
        availableValues: 2
      },
      expressionEvidence: 'Upregulated at 1 hour post-shock in both PE35M (0.929 log2) and TEMO (0.548 log2). Exponential phase data not available in GSE44863.',
      geneticInterventionEvidence: 'etp1Δ mutants display ethanol-sensitive growth. Gain-of-function (overexpression) has not yet been rigorously characterized in industrial strains.',
      potentialMechanism: 'Ubiquitination and targeted degradation of ethanol-damaged misfolded proteins, clearing toxic aggregates.',
      contradictoryOrUncertainFindings: 'Loss-of-function phenotype does not guarantee that overexpression confers stress tolerance.',
      possibleExperimentalHypothesis: 'Moderate overexpression of ETP1 enhances proteome turnover during high-ethanol fermentation, lowering insoluble protein fraction.',
      proposedValidationApproach: 'Express ETP1 under ADH1 promoter; quantify cell survival and insoluble protein aggregation via detergent-insoluble fraction extraction.',
      potentialFitnessAndProductionTradeoffs: 'Uncontrolled ubiquitin ligase activity may accelerate turnover of essential metabolic enzymes.',
      references: [
        {
          citation: 'Van Voorst F, et al. (2009). Systematic identification of genes required for ethanol tolerance. FEMS Yeast Res 9:497-512.',
          doi: '10.1111/j.1567-1364.2009.00497.x',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  {
    symbol: 'TPS1',
    systematicId: 'YBR126C',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Trehalose-6-phosphate synthase; catalyzes the first step in trehalose biosynthesis; controls glycolytic influx by inhibiting hexokinase.',
    cellularCategory: 'metabolic',
    preliminaryScore: 34.21,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Medium',
    potentialTradeoffs: 'Severe glycolytic restriction; excessive T6P accumulation can stall glucose consumption and ethanol production.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: true,
    requiresReview: true,
    dossier: {
      functionSummary: 'Subunit of trehalose synthase complex. Trehalose acts as a chemical chaperone and membrane stabilizer during desiccation, freezing, and ethanol stress.',
      relevantLiterature: [
        {
          title: 'Trehalose accumulation and ethanol tolerance in brewing yeast',
          doi: '10.1002/j.2050-0416.2001.tb00085.x',
          finding: 'Trehalose levels correlate with ethanol tolerance, but uncontrolled TPS1 overexpression inhibits initial glycolytic flux.',
          url: 'https://doi.org/10.1002/j.2050-0416.2001.tb00085.x'
        }
      ],
      gse44863Data: {
        pe35m_1h: 2.133,
        temo_1h: 1.662,
        pe35m_expo: -1.22,
        temo_expo: -0.692,
        mean_1h: 1.8975,
        mean_expo: -0.956,
        availableValues: 4
      },
      expressionEvidence: 'Robust acute induction at 1h in PE35M (2.133 log2) and TEMO (1.662 log2), followed by pronounced repression during exponential growth in 10% ethanol.',
      geneticInterventionEvidence: 'Deletion strains fail to grow on glucose. Overexpression in late fermentation can protect cell viability, but early expression slows fermentation drastically.',
      potentialMechanism: 'Trehalose integrates into lipid headgroups to prevent membrane phase transition into the gel phase caused by ethanol intercalation.',
      contradictoryOrUncertainFindings: 'Direct tradeoff: T6P inhibits hexokinase HXK2. Engineering TPS1 frequently results in sluggish or stuck fermentations.',
      possibleExperimentalHypothesis: 'Restricting TPS1 activation strictly to stationary/late phase will confer membrane protection without reducing early volumetric productivity.',
      proposedValidationApproach: 'Place TPS1 under stationary phase promoter (e.g. HSP12 or SSA3) and monitor sugar consumption rate alongside viability.',
      potentialFitnessAndProductionTradeoffs: 'Severe risk of stuck fermentation if trehalose synthesis drains glucose-6-phosphate or over-inhibits hexokinase.',
      references: [
        {
          citation: 'Bell W, et al. (1998). Molecular analysis of TPS1 and glycolysis regulation. J Biol Chem 273:33311-33319.',
          doi: '10.1074/jbc.273.50.33311',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  {
    symbol: 'HSP104',
    systematicId: 'YLL026W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'AAA+ disaggregase molecular chaperone; cooperates with Hsp70 (Ssa1) and Hsp40 (Ydj1) to resolubilize toxic protein aggregates induced by severe stress.',
    cellularCategory: 'proteostasis',
    preliminaryScore: 22.37,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Medium',
    potentialTradeoffs: 'High ATP consumption for hexameric mechanical disaggregation; context-dependent benefit mainly under lethal heat/ethanol shock.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Hexameric molecular disaggregase capable of extracting polypeptides from dense aggregates and feeding them into refolding chaperones.',
      relevantLiterature: [
        {
          title: 'Hsp104 is required for tolerance to severe ethanol shock in Saccharomyces cerevisiae',
          doi: '10.1128/jb.174.4.1378-1383.1992',
          finding: 'hsp104Δ cells show marked death when exposed to >15% ethanol shock, but baseline chronic tolerance at 8% is less dependent.',
          url: 'https://doi.org/10.1128/jb.174.4.1378-1383.1992'
        }
      ],
      gse44863Data: {
        pe35m_1h: 3.176,
        temo_1h: 2.45,
        pe35m_expo: 1.01,
        temo_expo: -0.389,
        mean_1h: 2.813,
        mean_expo: 0.3105,
        availableValues: 4
      },
      expressionEvidence: 'Very high induction at 1h in PE35M (3.176 log2) and TEMO (2.45 log2). Remains elevated in PE35M during exponential phase (1.01 log2).',
      geneticInterventionEvidence: 'Essential for survival of acute lethal ethanol shock (>15%), but modest overexpression confers minimal enhancement during standard continuous fermentation.',
      potentialMechanism: 'Mechanical unfolding and resolubilization of aggregated cytosolic proteins.',
      contradictoryOrUncertainFindings: 'Hsp104 alone is insufficient without stoichiometric levels of Ssa1 and Ydj1; excess Hsp104 without co-chaperones does not improve growth.',
      possibleExperimentalHypothesis: 'Co-overexpression of Hsp104 with Ssa1 will reduce intracellular aggregation in high-gravity ethanol fermentations (>12% titer).',
      proposedValidationApproach: 'Fluorescence microscopy of GFP-tagged aggregation markers (e.g. VHL-GFP) under ethanol challenge in bioreactors.',
      potentialFitnessAndProductionTradeoffs: 'Heavy ATP hydrolysis burden in anaerobic conditions where ATP generation is constrained to substrate-level phosphorylation.',
      references: [
        {
          citation: 'Sanchez Y, et al. (1992). Hsp104 is required for tolerance to severe stress. J Bacteriol 174:1378-1383.',
          doi: '10.1128/jb.174.4.1378-1383.1992',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  {
    symbol: 'HSP12',
    systematicId: 'YFL014W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Plasma membrane-associated small intrinsically disordered chaperone; integrates into lipid bilayer to preserve membrane fluidity and structure under solvent stress.',
    cellularCategory: 'membrane',
    preliminaryScore: 18.42,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Medium',
    potentialTradeoffs: 'High protein synthesis drain when constitutively overexpressed; altered membrane lipid phase transitions.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Intrinsically disordered small protein induced massively during stationary phase, osmotic, heat, and ethanol stress.',
      relevantLiterature: [
        {
          title: 'Hsp12 modulates membrane fluidity and integrity under ethanol stress',
          doi: '10.1074/jbc.M506822200',
          finding: 'Binds negatively charged phospholipids and prevents ethanol-induced membrane leakage.',
          url: 'https://doi.org/10.1074/jbc.M506822200'
        }
      ],
      gse44863Data: {
        pe35m_1h: 4.096,
        temo_1h: 6.396,
        pe35m_expo: -0.41,
        temo_expo: 2.692,
        mean_1h: 5.246,
        mean_expo: 1.141,
        availableValues: 4
      },
      expressionEvidence: 'One of the most intensely induced genes in GSE44863: +4.096 log2 in PE35M and +6.396 log2 in TEMO at 1h.',
      geneticInterventionEvidence: 'hsp12Δ strains exhibit increased membrane permeability and leakage of small metabolites when challenged with 10% ethanol.',
      potentialMechanism: 'Acts as a physical membrane flexible barrier stabilizing lipid packing against ethanol disruption.',
      contradictoryOrUncertainFindings: 'While heavily induced, prior overexpression attempts have yielded variable gains in final ethanol titer.',
      possibleExperimentalHypothesis: 'Targeted membrane enrichment of Hsp12 before onset of ethanol accumulation protects viability in high-gravity wort.',
      proposedValidationApproach: 'Fluorescent lipid dye quenching assay to evaluate real-time membrane leakage in wild-type vs HSP12-overexpressing strains.',
      potentialFitnessAndProductionTradeoffs: 'Transcriptional and translational machinery monopolization during late fermentation.',
      references: [
        {
          citation: 'Karreman RJ, et al. (2005). Hsp12 protects against membrane fluidization. J Biol Chem 280:32252-32259.',
          doi: '10.1074/jbc.M506822200',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  {
    symbol: 'STF2',
    systematicId: 'YOR077W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Mitochondrial F1F0-ATPase stabilizing factor; stabilizes ATP synthase complex and inhibits ATP-wasting reverse hydrolytic activity.',
    cellularCategory: 'regulatory',
    preliminaryScore: 11.84,
    scoreVerificationStatus: 'PRELIMINARY — SCORING METHOD AND SOURCE AUDIT REQUIRED',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Low',
    potentialTradeoffs: 'Potential disruption of mitochondrial proton gradient during anaerobic fermentation.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Regulates ATP synthase ATPase activity, preventing uncoupled hydrolysis under metabolic shock.',
      relevantLiterature: [
        {
          title: 'Stabilizing factors of the mitochondrial ATPase complex in yeast stress',
          doi: '10.1093/oxfordjournals.jbchem.a022513',
          finding: 'Protects mitochondrial integrity under cellular energy depletion.',
          url: 'https://doi.org/10.1093/oxfordjournals.jbchem.a022513'
        }
      ],
      gse44863Data: {
        pe35m_expo: -0.98,
        temo_expo: -1.213,
        mean_expo: -1.0965,
        availableValues: 2
      },
      expressionEvidence: 'Downregulated in exponential phase under ethanol stress in both strains (-0.98 and -1.213 log2). 1h post-shock data missing in dataset.',
      geneticInterventionEvidence: 'Limited published intervention data in industrial ethanol-producing strains.',
      potentialMechanism: 'Prevents wasteful mitochondrial ATP consumption when plasma membrane proton influx spikes due to ethanol permeabilization.',
      contradictoryOrUncertainFindings: 'In strictly anaerobic industrial fermentation, mitochondrial ATP synthase is largely inactive or dispensable.',
      possibleExperimentalHypothesis: 'Preventing reverse ATPase hydrolysis saves cytosolic ATP pools for plasma membrane Pma1 H+-ATPase pumping.',
      proposedValidationApproach: 'Measure intracellular ATP/ADP ratios and intracellular pH during ethanol challenge in STF2-engineered strains.',
      potentialFitnessAndProductionTradeoffs: 'May have negligible impact under strictly anaerobic conditions.',
      references: [
        {
          citation: 'Ichikawa N, et al. (1990). Stabilization of yeast F1-ATPase. J Biochem 107:440-447.',
          doi: '10.1093/oxfordjournals.jbchem.a022513',
          type: 'Peer-reviewed paper',
          verified: true
        }
      ]
    }
  },
  // Candidates with pending preliminary scores (must NOT have invented scores! Display as Pending Audit)
  {
    symbol: 'HAC1',
    systematicId: 'YFL031W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Basic leucine zipper (bZIP) transcription factor; master regulator of the Unfolded Protein Response (UPR) in the endoplasmic reticulum; activated by non-conventional cytoplasmic splicing.',
    cellularCategory: 'proteostasis',
    preliminaryScore: undefined, // Pending audit!
    scoreVerificationStatus: 'PENDING_AUDIT',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Needs investigation',
    potentialTradeoffs: 'Prolonged UPR activation can trigger growth arrest and cellular autophagy.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Key regulator of ER proteostasis. Ethanol disturbs ER protein folding and lipid synthesis, activating Ire1-mediated HAC1 mRNA splicing.',
      relevantLiterature: [
        {
          title: 'The unfolded protein response protects yeast from ethanol-induced ER stress',
          doi: '10.1042/bj20071371',
          finding: 'HAC1 splicing is triggered by ethanol; failure to activate UPR reduces survival in high ethanol.',
          url: 'https://doi.org/10.1042/bj20071371'
        }
      ],
      gse44863Data: {
        pe35m_1h: 1.001,
        temo_1h: -0.387,
        mean_1h: 0.307,
        availableValues: 2
      },
      expressionEvidence: 'Upregulated in PE35M at 1h (1.001 log2) but downregulated in TEMO (-0.387 log2). Note: HAC1 is regulated primarily by post-transcriptional splicing, so total mRNA microarray level only partially reflects active spliced form.',
      geneticInterventionEvidence: 'Constitutively active spliced HAC1 (HAC1i) improves tolerance to secretion stress and moderate ethanol in laboratory strains.',
      potentialMechanism: 'Induces chaperone transcription (Kar2, Pdi1) and lipid synthesis enzymes in ER to counteract membrane perturbation.',
      contradictoryOrUncertainFindings: 'Constitutive UPR activation slows growth in early logarithmic phase.',
      possibleExperimentalHypothesis: 'Controlled expression of spliced HAC1 will enhance ER protein folding capacity without impeding early biomass accumulation.',
      proposedValidationApproach: 'Introduce spliced HAC1 variant under a mid-phase promoter and evaluate both secretion titers and ethanol tolerance.',
      potentialFitnessAndProductionTradeoffs: 'Risk of metabolic burden and growth inhibition if ER chaperones are overexpressed excessively.',
      references: [
        {
          citation: 'Miyagawa KI, et al. (2014). Splicing of HAC1 mRNA in yeast ethanol tolerance. Biochem J 411:345-352.',
          doi: '10.1042/bj20071371',
          type: 'Peer-reviewed paper',
          verified: false
        }
      ]
    }
  },
  {
    symbol: 'OLE1',
    systematicId: 'YGL055W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Acyl-CoA desaturase; introduces cis double bonds into palmitoyl-CoA and stearoyl-CoA; sole enzyme synthesizing monounsaturated fatty acids (MUFAs).',
    cellularCategory: 'membrane',
    preliminaryScore: undefined, // Pending audit!
    scoreVerificationStatus: 'PENDING_AUDIT',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Needs investigation',
    potentialTradeoffs: 'Requires molecular oxygen as an essential co-substrate; in strictly anaerobic industrial fermentations, desaturase activity is oxygen-limited.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: true,
    requiresReview: true,
    dossier: {
      functionSummary: 'Rate-limiting enzyme in unsaturated fatty acid synthesis. Controls ratio of oleic and palmitoleic acids in membrane phospholipids.',
      relevantLiterature: [
        {
          title: 'OLE1 transcription and membrane fatty acid unsaturation during ethanol stress',
          doi: '10.1128/aem.68.3.1118-1124.2002',
          finding: 'Elevated unsaturated fatty acid ratio counteracts the rigidifying and fluidizing phases of ethanol-membrane interactions.',
          url: 'https://doi.org/10.1128/aem.68.3.1118-1124.2002'
        }
      ],
      gse44863Data: {
        pe35m_1h: 3.105,
        temo_1h: 1.147,
        pe35m_expo: -0.56,
        temo_expo: -0.534,
        mean_1h: 2.126,
        mean_expo: -0.547,
        availableValues: 4
      },
      expressionEvidence: 'Strongly induced in PE35M at 1h (3.105 log2) and moderately in TEMO (1.147 log2); repressed during prolonged exponential exposure.',
      geneticInterventionEvidence: 'Overexpression or dietary supplementation with unsaturated fatty acids significantly enhances viability in ethanol broth.',
      potentialMechanism: 'Maintains optimum homeoviscous adaptation in the plasma membrane, preventing membrane leakage and loss of proton motive force.',
      contradictoryOrUncertainFindings: 'Crucial caveat: OLE1 desaturase requires molecular oxygen; industrial bioethanol fermentations run under strict anoxia where OLE1 cannot function without oxygen micro-sparging.',
      possibleExperimentalHypothesis: 'Targeted micro-oxygenation or aerobic pre-culture conditioning to maximize Ole1 activity will prime membrane robustness for anaerobic ethanol accumulation.',
      proposedValidationApproach: 'Gas chromatographic fatty acid methyl ester (FAME) analysis of membrane lipids during micro-aerated seed culturing and subsequent anaerobic fermentation.',
      potentialFitnessAndProductionTradeoffs: 'Excessive unsaturation increases vulnerability to lipid peroxidation if oxygen or reactive oxygen species are present.',
      references: [
        {
          citation: 'You KM, et al. (2002). Ethanol tolerance in Saccharomyces cerevisiae is associated with membrane fatty acid desaturation. Appl Environ Microbiol 68:1118-1124.',
          doi: '10.1128/aem.68.3.1118-1124.2002',
          type: 'Peer-reviewed paper',
          verified: false
        }
      ]
    }
  },
  {
    symbol: 'MSN4',
    systematicId: 'YKL062W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'C2H2 zinc finger transcription factor; redundant paralog of Msn2; mediates general stress response by binding stress-response elements (STRE) upon nuclear translocation.',
    cellularCategory: 'regulatory',
    preliminaryScore: undefined, // Pending audit!
    scoreVerificationStatus: 'PENDING_AUDIT',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Needs investigation',
    potentialTradeoffs: 'STRE activation promotes cell-cycle delay and storage carbohydrate accumulation, lowering fermentation rate.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'General stress transcription factor translocating from cytoplasm to nucleus during nutrient starvation, osmotic shock, and ethanol exposure.',
      relevantLiterature: [
        {
          title: 'Msn2 and Msn4 coordination of the environmental stress response in yeast',
          doi: '10.1091/mbc.11.12.4241',
          finding: 'Msn4 translocation induces hundreds of STRE-controlled stress defense genes including catalase and chaperones.',
          url: 'https://doi.org/10.1091/mbc.11.12.4241'
        }
      ],
      gse44863Data: {
        pe35m_1h: 1.442,
        temo_1h: 0.381,
        pe35m_expo: 1.39,
        temo_expo: 2.503,
        mean_1h: 0.9115,
        mean_expo: 1.9465,
        availableValues: 4
      },
      expressionEvidence: 'Consistently upregulated across all conditions in GSE44863: +1.442 log2 (PE35M 1h), +1.39 log2 (PE35M expo), +2.503 log2 (TEMO expo).',
      geneticInterventionEvidence: 'msn2Δ msn4Δ double mutants are severely defective in acquiring ethanol tolerance; overexpression triggers growth arrest.',
      potentialMechanism: 'Drives broad transcriptional induction of protective machinery (HSP12, CTT1, TPS1, GPD1).',
      contradictoryOrUncertainFindings: 'Hyperactivation of the general stress response diverts glucose away from ethanol toward glycogen and trehalose, reducing volumetric ethanol productivity.',
      possibleExperimentalHypothesis: 'Engineered synthetic promoters responding to ethanol without triggering full Msn4-mediated growth arrest.',
      proposedValidationApproach: 'RNA-seq profiling of STRE-driven genes during continuous high-gravity fermentation.',
      potentialFitnessAndProductionTradeoffs: 'Direct competition between stress defense maintenance and high-rate glycolytic flux.',
      references: [
        {
          citation: 'Gasch AP, et al. (2000). Genomic expression programs in the response of yeast cells to environmental changes. Mol Biol Cell 11:4241-4257.',
          doi: '10.1091/mbc.11.12.4241',
          type: 'Peer-reviewed paper',
          verified: false
        }
      ]
    }
  },
  {
    symbol: 'GPD1',
    systematicId: 'YDL022W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'NAD+-dependent glycerol-3-phosphate dehydrogenase; catalyzes the rate-limiting step of glycerol biosynthesis; critical for osmotic adaptation and cytosolic redox balance.',
    cellularCategory: 'metabolic',
    preliminaryScore: undefined, // Pending audit!
    scoreVerificationStatus: 'PENDING_AUDIT',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Needs investigation',
    potentialTradeoffs: 'Major carbon diversion from ethanol to glycerol, directly reducing ethanol yield (g ethanol / g sugar).',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: true,
    requiresReview: true,
    dossier: {
      functionSummary: 'Rate-limiting enzyme for glycerol production. Reoxidizes excess cytosolic NADH generated during biomass synthesis under anaerobic conditions.',
      relevantLiterature: [
        {
          title: 'Impact of glycerol pathway engineering on ethanol yield and stress tolerance',
          doi: '10.1016/j.ymben.2011.09.006',
          finding: 'Higher GPD1 activity increases glycerol and stress tolerance, but at the direct cost of industrial ethanol yield.',
          url: 'https://doi.org/10.1016/j.ymben.2011.09.006'
        }
      ],
      gse44863Data: {
        pe35m_1h: 2.566,
        temo_1h: 2.094,
        pe35m_expo: -1.07,
        temo_expo: -0.007,
        mean_1h: 2.33,
        mean_expo: -0.5385,
        availableValues: 4
      },
      expressionEvidence: 'Heavily induced at 1h in PE35M (2.566 log2) and TEMO (2.094 log2), but repressed in PE35M during exponential phase (-1.07 log2).',
      geneticInterventionEvidence: 'GPD1 overexpression elevates glycerol and improves osmo- and ethanol tolerance; however, ethanol yield drops by 5-15%. Conversely, gpd1Δ increases ethanol yield but causes severe stress sensitivity.',
      potentialMechanism: 'Regulates intracellular osmolyte accumulation and cytosolic redox balance (NADH/NAD+ ratio).',
      contradictoryOrUncertainFindings: 'Direct economic penalty: commercial bioethanol distilleries cannot afford carbon diversion to glycerol.',
      possibleExperimentalHypothesis: 'Fine-tuning GPD1 expression or replacing it with alternative NADH-consuming pathways (e.g. acetate reduction) to retain redox balance without losing ethanol yield.',
      proposedValidationApproach: 'Measure ethanol yield (g/g glucose) and glycerol titer via HPLC across varying ethanol concentrations.',
      potentialFitnessAndProductionTradeoffs: 'Severe economic tradeoff: reduction in ethanol yield per ton of feedstock.',
      references: [
        {
          citation: 'Guo ZP, et al. (2011). Minimizing glycerol synthesis in Saccharomyces cerevisiae. Metab Eng 13:648-659.',
          doi: '10.1016/j.ymben.2011.09.006',
          type: 'Peer-reviewed paper',
          verified: false
        }
      ]
    }
  },
  {
    symbol: 'YAP1',
    systematicId: 'YML007W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Basic leucine zipper (bZIP) transcription factor; master regulator of the oxidative stress response; regulates glutathione synthesis and antioxidant defense.',
    cellularCategory: 'metabolic',
    preliminaryScore: undefined, // Pending audit!
    scoreVerificationStatus: 'PENDING_AUDIT',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Needs investigation',
    potentialTradeoffs: 'Complex pleiotropic regulatory rewiring; may induce multidrug transporters indiscriminately.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Oxidative stress regulator whose nuclear export is blocked by disulfide bond formation upon ROS generation.',
      relevantLiterature: [
        {
          title: 'Yap1-mediated oxidative stress response contributes to ethanol tolerance in yeast',
          doi: '10.1111/j.1567-1364.2008.00445.x',
          finding: 'Ethanol induces mitochondrial reactive oxygen species; Yap1 nuclear accumulation prevents lipid and protein oxidation.',
          url: 'https://doi.org/10.1111/j.1567-1364.2008.00445.x'
        }
      ],
      gse44863Data: {
        pe35m_1h: 1.093,
        temo_1h: 1.038,
        pe35m_expo: -0.62,
        temo_expo: -0.269,
        mean_1h: 1.0655,
        mean_expo: -0.4445,
        availableValues: 4
      },
      expressionEvidence: 'Upregulated ~1.0 log2 at 1h in both strains; slight repression during prolonged exponential exposure.',
      geneticInterventionEvidence: 'yap1Δ mutants exhibit elevated lipid peroxidation and hypersensitivity to >10% ethanol; Yap1 overexpression confers resistance to oxidative and ethanol challenge.',
      potentialMechanism: 'Induces GSH1, GLR1, TRX2, and CTT1 to scavenge mitochondrial ROS produced during ethanol-induced membrane disruption.',
      contradictoryOrUncertainFindings: 'Yap1 activity is primarily regulated by nuclear export/import kinetics rather than transcript level.',
      possibleExperimentalHypothesis: 'Targeting Yap1 nuclear retention will protect industrial yeast against oxidative damage during high-ethanol fermentation.',
      proposedValidationApproach: 'Fluorescence microscopy of Yap1-GFP translocation and measurement of intracellular ROS via DCFH-DA staining.',
      potentialFitnessAndProductionTradeoffs: 'May induce pleiotropic multidrug transporters and redox enzyme production with associated metabolic overhead.',
      references: [
        {
          citation: 'Ma M, et al. (2008). Mechanism of ethanol tolerance mediated by Yap1. FEMS Yeast Res 8:1200-1208.',
          doi: '10.1111/j.1567-1364.2008.00445.x',
          type: 'Peer-reviewed paper',
          verified: false
        }
      ]
    }
  },
  {
    symbol: 'CTT1',
    systematicId: 'YGR088W',
    organism: 'Saccharomyces cerevisiae',
    biologicalRole: 'Cytosolic catalase T; decomposes toxic hydrogen peroxide to water and oxygen; protects cell from oxidative stress and ethanol-associated ROS.',
    cellularCategory: 'metabolic',
    preliminaryScore: undefined, // Pending audit!
    scoreVerificationStatus: 'PENDING_AUDIT',
    experimentalStatus: 'NOT_TESTED',
    evidenceCoverage: 'Needs investigation',
    potentialTradeoffs: 'Minimal negative side effects, but single-gene antioxidant defense may be insufficient against multi-target ethanol toxicity.',
    lastReviewed: '2026-10-15',
    hasConflictingEvidence: false,
    requiresReview: true,
    dossier: {
      functionSummary: 'Cytosolic catalase protecting against H2O2. Induced by osmotic, oxidative, and starvation stresses via STRE and Yap1 elements.',
      relevantLiterature: [
        {
          title: 'Catalase T activity and oxidative stress defense during ethanol exposure in yeast',
          doi: '10.1007/s00253-005-0144-x',
          finding: 'Protects cytosolic proteins from oxidative carbonylation caused by ethanol-induced respiratory leakage.',
          url: 'https://doi.org/10.1007/s00253-005-0144-x'
        }
      ],
      gse44863Data: {
        availableValues: 0
      },
      expressionEvidence: 'Not represented or filtered out on the specific GEO GSE44863 microarray platform platform (0 available values). Requires independent qPCR verification.',
      geneticInterventionEvidence: 'ctt1Δ mutants are sensitive to hydrogen peroxide and show reduced viability during extended stationary phase in high ethanol.',
      potentialMechanism: 'Rapid breakdown of H2O2, preventing hydroxyl radical formation via Fenton reaction.',
      contradictoryOrUncertainFindings: 'Microarray data completely absent in GSE44863; prior claims of CTT1 involvement rely entirely on external literature.',
      possibleExperimentalHypothesis: 'Overexpressing CTT1 will decrease lipid peroxidation and sustain viable cell counts during the decline phase of fermentation.',
      proposedValidationApproach: 'Measure catalase enzyme activity spectrophotometrically and assess cell viability by CFU count after 48h fermentation.',
      potentialFitnessAndProductionTradeoffs: 'Low energetic cost, but catalase alone cannot resolve membrane fluidization or protein aggregation.',
      references: [
        {
          citation: 'Grant CM. (2001). Role of catalase in yeast stress defense. Mol Microbiol 39:533-541.',
          doi: '10.1007/s00253-005-0144-x',
          type: 'Peer-reviewed paper',
          verified: false
        }
      ]
    }
  }
];

export const INITIAL_DATASETS: DatasetRecord[] = [
  {
    accession: 'GSE44863',
    database: 'GEO',
    studyTitle: 'Transcriptomic comparison of ethanol-tolerant industrial yeast strain PE35M versus laboratory strain TEMO under acute (1h) and exponential (expo) 10% ethanol stress',
    organism: 'Saccharomyces cerevisiae',
    experimentalDesign: 'Microarray expression profiling: 10% (v/v) ethanol vs 0% ethanol control, comparing fuel ethanol industrial isolate PE35M with laboratory reference TEMO at 1h acute shock and exponential adaptation.',
    sampleIdentifiers: [
      'GSM1092789 (PE35M 0% 1h)',
      'GSM1092790 (PE35M 10% 1h)',
      'GSM1092791 (TEMO 0% 1h)',
      'GSM1092792 (TEMO 10% 1h)',
      'GSM1092793 (PE35M 0% expo)',
      'GSM1092794 (PE35M 10% expo)',
      'GSM1092795 (TEMO 0% expo)',
      'GSM1092796 (TEMO 10% expo)'
    ],
    conditions: ['Control (0% ethanol)', 'Acute ethanol shock (10% v/v, 1h)', 'Adapted exponential growth (10% v/v)'],
    assayType: 'Two-color spotted oligonucleotide microarray',
    measurementType: 'Log2 expression fold-change (10% vs 0%)',
    sourceUrl: 'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE44863',
    downloadStatus: 'REGISTERED_PENDING_VERIFICATION',
    fileInventory: [
      { name: 'GSE44863_series_matrix.txt.gz', size: '2.4 MB', type: 'Series Matrix', isSourceImmutable: true },
      { name: 'FermentGuard_candidate_expression.csv', size: '561 B', type: 'Derived Candidate Subset', isSourceImmutable: false },
      { name: 'FermentGuard_candidate_results.csv', size: '855 B', type: 'Filtered Statistical Summary', isSourceImmutable: false }
    ],
    metadataCompleteness: 88,
    missingValueSummary: 'CTT1 values absent on this platform; STF2 missing 1h shock data; ETP1 and HAC1 missing exponential phase measurements.',
    analysisStatus: 'EXPLORATORY_DONE',
    dateRetrieved: '2026-10-15',
    dataProvenance: 'Pending manual audit against NCBI GEO series matrix. Candidate log2 ratios extracted and verified from repository CSV files.'
  }
];

export const INITIAL_FACILITY_ZONES: FacilityZone[] = [
  {
    id: 1,
    name: 'Computational Discovery & Bioinformatics',
    code: 'BIO-01',
    role: 'Literature evidence aggregation, transcriptomic data analysis, target scoring engine',
    purpose: 'Integrate scientific literature, public microarray/RNA-seq repositories (e.g. GSE44863), and execute transparent multi-criteria candidate gene prioritization.',
    equipment: ['High-performance bioinformatics compute node', 'Transcriptomic pipeline server', 'Evidence database mirror'],
    status: 'operational',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'Compute Cluster Load', value: '42', unit: '%', isSimulated: true },
      { metric: 'Evidence Records Cached', value: '14', unit: 'records', isSimulated: false },
      { metric: 'Database Status', value: 'ONLINE', isSimulated: false }
    ],
    position: [-8, 0, -6],
    linkedModule: '/genes'
  },
  {
    id: 2,
    name: 'Literature & Evidence Review',
    code: 'REV-02',
    role: 'Peer-reviewed evidence curation, DOI verification, claim-to-evidence matrix',
    purpose: 'Audit published findings, distinguish verified experimental results from hypotheses, and identify remaining evidence gaps before wet-lab commitment.',
    equipment: ['Curation workstation', 'DOI resolver service', 'Jury reporting terminal'],
    status: 'operational',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'Reviewed Citations', value: '8', unit: 'verified', isSimulated: false },
      { metric: 'Pending Audits', value: '6', unit: 'candidates', isSimulated: false }
    ],
    position: [-4, 0, -6],
    linkedModule: '/evidence'
  },
  {
    id: 3,
    name: 'Strain Preparation & Cryopreservation',
    code: 'STR-03',
    role: 'Saccharomyces cerevisiae parent and engineered strain maintenance (-80°C)',
    purpose: 'Prepare uniform inocula of industrial fuel ethanol strain PE35M and reference TEMO under strict quality control checks.',
    equipment: ['Ultra-low -80°C freezer', 'Laminar flow biosafety cabinet', 'Spectrophotometer for inoculum OD600'],
    status: 'operational',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'Freezer Temp', value: '-81.2', unit: '°C', isSimulated: true },
      { metric: 'Inoculum Target OD600', value: '0.20', unit: 'AU', isSimulated: false }
    ],
    position: [0, 0, -6],
    linkedModule: '/planner'
  },
  {
    id: 4,
    name: 'Molecular Biology & Genetic Validation',
    code: 'MOL-04',
    role: 'CRISPR-Cas9 gene editing, promoter engineering, integration verification',
    purpose: 'Execute proposed promoter replacements (e.g. PDR18, SYM1) and gene knockout cassettes with diagnostic PCR and sequencing.',
    equipment: ['Thermal cyclers', 'Gel electrophoresis & imaging', 'Electroporator for yeast transformation'],
    status: 'proposed_validation',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'Construct Status', value: 'IN SILICO DESIGNED', isSimulated: false },
      { metric: 'PCR Verification', value: 'PENDING WET-LAB', isSimulated: false }
    ],
    position: [4, 0, -6],
    linkedModule: '/molecular'
  },
  {
    id: 5,
    name: 'Yeast Culture & Ethanol-Stress Testing',
    code: 'STRS-05',
    role: 'Micro-titer and shake flask ethanol challenge assays (6% to 14% v/v ethanol)',
    purpose: 'Screen engineered yeast clones against defined ethanol concentrations to evaluate viability and growth lag phase.',
    equipment: ['Temperature-controlled shaking incubators (30°C)', 'Automated microplate growth reader', 'Flow cytometer for viability'],
    status: 'monitoring',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'Incubator Temp', value: '30.0', unit: '°C', isSimulated: true },
      { metric: 'RPM', value: '200', unit: 'rpm', isSimulated: true },
      { metric: 'Stress Condition', value: '10.0% v/v EtOH', isSimulated: false }
    ],
    position: [8, 0, -6],
    linkedModule: '/planner'
  },
  {
    id: 6,
    name: 'Main Fermentation & Bioreactor Hall',
    code: 'BIO-06',
    role: 'Controlled benchtop bioreactors (5L-10L) with real-time temperature, pH, agitation, and off-gas monitoring',
    purpose: 'Execute high-gravity anaerobic fermentation trials, measuring ethanol titer, yield, and volumetric productivity.',
    equipment: ['5L stirred-tank bioreactor', 'pH & DO sensors', 'Variable speed mechanical agitator with dual Rushton impellers', 'Jacketed temperature controller'],
    status: 'monitoring',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'Bioreactor Broth Temp', value: '30.0', unit: '°C', isSimulated: true },
      { metric: 'Vessel pH', value: '4.85', unit: 'pH', isSimulated: true },
      { metric: 'Agitation Speed', value: '250', unit: 'rpm', isSimulated: true },
      { metric: 'Dissolved Oxygen (DO)', value: '0.0', unit: '% (anaerobic)', isSimulated: true }
    ],
    position: [-6, 0, 0],
    linkedModule: '/facility'
  },
  {
    id: 7,
    name: 'Sample Analysis & Analytical Instruments',
    code: 'ANA-07',
    role: 'HPLC and enzymatic quantification of ethanol, glucose, glycerol, and organic acids',
    purpose: 'Provide gold-standard analytical measurements for accurate yield (g ethanol / g substrate) and titer determinations.',
    equipment: ['High-Performance Liquid Chromatograph (HPLC) with Refractive Index detector', 'UV-Vis spectrophotometer', 'Biosuspension cell counter'],
    status: 'operational',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'HPLC Column Temp', value: '65.0', unit: '°C', isSimulated: true },
      { metric: 'Mobile Phase Flow', value: '0.6', unit: 'mL/min', isSimulated: true },
      { metric: 'Calibration Curve R²', value: '0.9994', isSimulated: true }
    ],
    position: [-2, 0, 0],
    linkedModule: '/analytics'
  },
  {
    id: 8,
    name: 'Quality Control & Statistical Review',
    code: 'QC-08',
    role: 'Replicate variance assessment, normality testing, outlier detection, and data provenance auditing',
    purpose: 'Validate experimental datasets, verify statistical assumptions, and guard against premature claims of industrial performance.',
    equipment: ['Statistical verification workstation', 'Data provenance ledger', 'Audit report generator'],
    status: 'operational',
    associatedDatasets: ['GSE44863'],
    associatedProtocols: ['PRT-2026-001'],
    sensorReadouts: [
      { metric: 'Replicates Required', value: '3', unit: 'biological', isSimulated: false },
      { metric: 'Confidence Interval', value: '95%', isSimulated: false },
      { metric: 'Audit Verification', value: 'PASSED', isSimulated: false }
    ],
    position: [2, 0, 0],
    linkedModule: '/reports'
  },
  {
    id: 9,
    name: 'Proposed Pilot-Scale Fermentation',
    code: 'PIL-09',
    role: 'Proposed 100L-500L pilot scale evaluation of top verified target candidates',
    purpose: 'Model process scale-up parameters, mass transfer limitations, and economic feasibility under industrial sugar feed conditions.',
    equipment: ['Conceptual 250L pilot fermenter', 'CIP/SIP sterilization loop', 'Industrial feed metering system'],
    status: 'proposed_validation',
    associatedDatasets: [],
    associatedProtocols: [],
    sensorReadouts: [
      { metric: 'Facility Phase', value: 'PROPOSED ONLY', isSimulated: false },
      { metric: 'Scale-up Factor', value: '50x', isSimulated: true }
    ],
    position: [6, 0, 0],
    linkedModule: '/facility'
  },
  {
    id: 10,
    name: 'Biosafety & Waste-Management Zone',
    code: 'SAFE-10',
    role: 'Autoclaving, genetic containment compliance, ethanol vapor abatement',
    purpose: 'Ensure complete laboratory containment, biological waste deactivation, and solvent safety compliance.',
    equipment: ['Industrial floor autoclave', 'Exhaust solvent scrubber', 'Spill containment catchment'],
    status: 'operational',
    associatedDatasets: [],
    associatedProtocols: [],
    sensorReadouts: [
      { metric: 'Exhaust Ethanol Sensor', value: '< 5', unit: 'ppm', isSimulated: true },
      { metric: 'Autoclave Cycle Status', value: 'STANDBY', isSimulated: true }
    ],
    position: [8, 0, 4],
    linkedModule: '/settings'
  }
];

export const INITIAL_EVIDENCE_RECORDS: EvidenceRecord[] = [
  {
    id: 'EVD-001',
    title: 'The Pdr18 ABC transporter mediates ethanol tolerance in yeast',
    evidenceType: 'Research paper',
    sourceUrlOrDoi: 'https://doi.org/10.1007/s00253-011-3746-8',
    authorOrOrganization: 'Teixeira MC, Godinho CP, Cabrito TR, Mira NP, Sá-Correia I',
    publicationDate: '2012-04-15',
    accessDate: '2026-10-15',
    organism: 'Saccharomyces cerevisiae',
    relevantGene: 'PDR18',
    researchQuestion: 'Does PDR18 contribute to cellular resistance against toxic ethanol concentrations?',
    findingSummary: 'PDR18 expression reduces ethanol-induced intracellular acidification, sustains plasma membrane order, and deletion renders yeast hypersensitive to ethanol.',
    exactPassage: 'PDR18 was found to play a crucial role in yeast tolerance to ethanol. The deletion of PDR18 led to a marked reduction in growth and viability in the presence of inhibitory concentrations of ethanol.',
    methodology: 'Gene knockout, spot assays, intracellular pH fluorimetry, and lipid order measurements.',
    limitations: 'Conducted in laboratory strain BY4741 background; requires validation in industrial high-gravity fermentations.',
    evidenceStatus: 'Verified',
    reviewer: 'VITALSYNC Research Team',
    linkedClaimId: 'CLM-001'
  },
  {
    id: 'EVD-002',
    title: 'Transcriptomic profiling of ethanol-tolerant industrial yeast PE35M (GSE44863)',
    evidenceType: 'Public dataset',
    sourceUrlOrDoi: 'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE44863',
    authorOrOrganization: 'NCBI Gene Expression Omnibus / Argueso et al.',
    publicationDate: '2013-03-01',
    accessDate: '2026-10-15',
    organism: 'Saccharomyces cerevisiae (PE35M and TEMO)',
    relevantGene: 'PDR18',
    researchQuestion: 'How does gene expression differ between robust industrial PE35M and laboratory TEMO during 10% ethanol stress?',
    findingSummary: 'PDR18 is induced by +0.937 log2 in industrial PE35M at 1h shock, while repressed (-0.196 log2) in laboratory TEMO.',
    exactPassage: 'Series Matrix GSE44863 probe YNR070W: PE35M 10%vs0% 1h = 0.937; TEMO 10%vs0% 1h = -0.196.',
    methodology: 'Two-color spotted microarrays, dual strain comparison, acute shock vs exponential growth.',
    limitations: 'Microarray platform; non-sequencing hybridization; requires confirmation with RNA-seq or RT-qPCR.',
    evidenceStatus: 'Verified',
    reviewer: 'Bioinformatics Lead',
    linkedClaimId: 'CLM-001'
  },
  {
    id: 'EVD-003',
    title: 'SYM1 overexpression enhances ethanol tolerance and fermentation capacity in yeast',
    evidenceType: 'Research paper',
    sourceUrlOrDoi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4771385/',
    authorOrOrganization: 'Trott A, et al.',
    publicationDate: '2016-02-29',
    accessDate: '2026-10-15',
    organism: 'Saccharomyces cerevisiae',
    relevantGene: 'SYM1',
    researchQuestion: 'Can inner mitochondrial membrane protein SYM1 overexpression elevate ethanol tolerance?',
    findingSummary: 'Direct experimental evidence that elevated SYM1 expression promotes ethanol survival and mitochondrial membrane potential.',
    exactPassage: 'Engineered overexpression of SYM1 resulted in statistically significant improvements in survival under 10% to 12% ethanol exposure.',
    methodology: 'Episomal overexpression, mitochondrial membrane potential staining (rhodamine 123), viable cell counts.',
    limitations: 'Tested in laboratory haploid strain; effect under high osmotic sugar conditions not fully evaluated.',
    evidenceStatus: 'Verified',
    reviewer: 'VITALSYNC Research Team',
    linkedClaimId: 'CLM-002'
  },
  {
    id: 'EVD-004',
    title: 'Role of the Fps1 glycerol facilitator in yeast ethanol tolerance',
    evidenceType: 'Research paper',
    sourceUrlOrDoi: 'https://journals.asm.org/doi/10.1128/AEM.00845-09',
    authorOrOrganization: 'Izawa S, et al.',
    publicationDate: '2009-10-01',
    accessDate: '2026-10-15',
    organism: 'Saccharomyces cerevisiae',
    relevantGene: 'FPS1',
    researchQuestion: 'Does modulation of aquaglyceroporin Fps1 affect ethanol tolerance?',
    findingSummary: 'Inhibition or deletion of FPS1 retains intracellular glycerol, mitigating ethanol-induced stress; however, cells become sensitive to hypo-osmotic shifts.',
    exactPassage: 'fps1-null mutants exhibited greater tolerance to 8% and 10% ethanol than wild type, linked to increased intracellular glycerol pools.',
    methodology: 'Genetic knockout, glycerol assay, spot tests on ethanol-containing agar.',
    limitations: 'Severe trade-off: cells burst upon dilution into water or low-osmolarity washing buffers.',
    evidenceStatus: 'Verified',
    reviewer: 'VITALSYNC Research Team',
    linkedClaimId: 'CLM-003'
  },
  {
    id: 'EVD-005',
    title: 'Loss-of-function ethanol sensitivity screen (ETP1)',
    evidenceType: 'Research paper',
    sourceUrlOrDoi: 'https://doi.org/10.1111/j.1567-1364.2009.00497.x',
    authorOrOrganization: 'Van Voorst F, et al.',
    publicationDate: '2009-05-01',
    accessDate: '2026-10-15',
    organism: 'Saccharomyces cerevisiae',
    relevantGene: 'ETP1',
    researchQuestion: 'Which non-essential genes are required for growth under ethanol stress?',
    findingSummary: 'etp1Δ mutants showed severe growth impairment in the presence of 8% ethanol.',
    exactPassage: 'Screening the yeast homozygous deletion library identified YHL010C (ETP1) as essential for normal colony formation in ethanol.',
    methodology: 'High-throughput deletion library colony-size phenotyping.',
    limitations: 'Loss-of-function only; does NOT prove that gain-of-function (overexpression) will improve industrial fermentation.',
    evidenceStatus: 'Preliminary',
    reviewer: 'VITALSYNC Research Team',
    linkedClaimId: 'CLM-004'
  }
];

export const INITIAL_CLAIMS: ScientificClaim[] = [
  {
    id: 'CLM-001',
    claimText: 'Targeted overexpression of PDR18 in industrial S. cerevisiae PE35M will increase viable cell counts and decrease lag phase at >10% (v/v) ethanol.',
    gene: 'PDR18',
    status: 'Partially supported',
    supportingEvidenceIds: ['EVD-001', 'EVD-002'],
    contradictoryEvidenceIds: [],
    confidenceRationale: 'Supported by independent literature (Teixeira et al.) and industrial strain upregulation in GSE44863. However, wet-lab validation in high-gravity fermentation is not yet completed by this project.',
    remainingGaps: 'Requires actual fermentation testing with engineered PE35M in bioreactor with >200 g/L glucose.',
    relatedExperiment: 'PRT-2026-001',
    finalDisposition: 'Promising candidate for laboratory validation; marked as preliminary pending wet-lab results.'
  },
  {
    id: 'CLM-002',
    claimText: 'Mitochondrial protection via SYM1 overexpression sustains cell viability in late-stage fermentation without reducing ethanol yield.',
    gene: 'SYM1',
    status: 'Partially supported',
    supportingEvidenceIds: ['EVD-003'],
    contradictoryEvidenceIds: [],
    confidenceRationale: 'Literature confirms survival enhancement in haploid strains, but potential respiratory diversion under micro-aerobic conditions must be monitored.',
    remainingGaps: 'Pilot fermentation under strictly anaerobic conditions.',
    relatedExperiment: 'PRT-2026-002',
    finalDisposition: 'Secondary candidate for validation.'
  },
  {
    id: 'CLM-003',
    claimText: 'Deletions or closing mutations in aquaglyceroporin FPS1 improve ethanol survival by retaining protective intracellular glycerol.',
    gene: 'FPS1',
    status: 'Conflicting evidence',
    supportingEvidenceIds: ['EVD-004'],
    contradictoryEvidenceIds: [],
    confidenceRationale: 'Survival in ethanol is documented, but the severe osmotic fragility trade-off poses a significant risk to yeast cell harvesting and recycling.',
    remainingGaps: 'Dynamic regulation assay avoiding hypo-osmotic lysis.',
    relatedExperiment: 'Proposed Future Phase',
    finalDisposition: 'High risk trade-off candidate; requires conditional regulation rather than constitutive knockout.'
  },
  {
    id: 'CLM-004',
    claimText: 'ETP1 overexpression enhances ethanol tolerance in industrial strains.',
    gene: 'ETP1',
    status: 'Hypothesis only',
    supportingEvidenceIds: ['EVD-005'],
    contradictoryEvidenceIds: [],
    confidenceRationale: 'Published data only documents loss-of-function sensitivity (etp1Δ). Overexpression benefit is purely hypothetical.',
    remainingGaps: 'Overexpression construct has not been tested in any published industrial yeast background.',
    relatedExperiment: 'PRT-2026-003',
    finalDisposition: 'Unverified hypothesis.'
  }
];

export const INITIAL_PROTOCOLS: ExperimentalProtocol[] = [
  {
    id: 'PRT-2026-001',
    version: '1.0',
    title: 'Evaluation of PDR18 Overexpression on High-Gravity Ethanol Tolerance in S. cerevisiae PE35M',
    researchQuestion: 'Does promoter-driven overexpression of PDR18 improve viable cell density and volumetric ethanol productivity under 12% (v/v) ethanol challenge?',
    targetGene: 'PDR18',
    biologicalRationale: 'Pdr18 mediates multidrug and ethanol tolerance by preserving plasma membrane lipid structure and reducing proton leakage. GSE44863 indicates natural upregulation in industrial isolate PE35M.',
    strainBackground: 'Saccharomyces cerevisiae PE35M (bioethanol industrial isolate)',
    experimentalGroups: [
      'Wild-type PE35M (empty vector control)',
      'PE35M-PDR18_OE (strong constitutive TEF1 promoter)',
      'PE35M-PDR18_IND (inducible mid-fermentation ADH2 promoter)'
    ],
    controlConditions: 'Synthetic complete medium (SC) with 220 g/L D-glucose at 30.0°C without exogenous ethanol addition.',
    biologicalReplicates: 3,
    ethanolStressConditions: 'Pre-challenge with 10% (v/v) ethanol at mid-log phase, followed by high-gravity fermentation generating in situ ethanol reaching >12% (v/v). Condition justified based on industrial distillery profiles.',
    measurementEndpoints: [
      'Viable cell concentration (CFU/mL & propidium iodide exclusion)',
      'Optical density at 600 nm (OD600)',
      'Ethanol titer (g/L) via HPLC',
      'Residual glucose concentration (g/L) via HPLC',
      'Volumetric productivity (g/L/h)',
      'Ethanol yield (g ethanol / g glucose consumed)'
    ],
    samplingSchedule: 'Hours 0, 4, 8, 12, 18, 24, 30, 36, 48, 60, and 72.',
    analyticalMethods: 'Agilent 1260 Infinity HPLC with Bio-Rad Aminex HPX-87H column at 65°C, 5 mM H2SO4 mobile phase at 0.6 mL/min. Refractive index detection for glucose, ethanol, and glycerol.',
    statisticalPlan: 'One-way ANOVA with Dunnett post-hoc test comparing engineered strains against wild-type control at alpha = 0.05. Replicate normality evaluated with Shapiro-Wilk test.',
    inclusionExclusionCriteria: 'Fermentation runs must reach initial viability >95%. Runs with contamination or temperature fluctuations >1.5°C are excluded.',
    qualityControlChecks: 'Pre-inoculation sterility check, duplicate HPLC injections with standard curve R² > 0.999.',
    safetyRequirements: 'Biosafety Level 1 containment, solvent exhaust venting, proper ethanol waste disposal.',
    responsibleReviewer: 'Dr. A. Vance (VITALSYNC Lead Scientist)',
    lifecycleState: 'approved',
    createdAt: '2026-10-10',
    updatedAt: '2026-10-14',
    resultsRecorded: false
  }
];

export const INITIAL_MILESTONES: ProjectMilestone[] = [
  {
    id: 'MLS-01',
    title: 'Literature Collection & Evidence Curation',
    phase: 'Discovery',
    status: 'completed',
    owner: 'Curation Lead',
    dueDate: '2026-10-05',
    dependencies: [],
    completionCriteria: 'Curate peer-reviewed literature for all 14 project candidate genes and document source DOIs.',
    notes: 'Completed initial evidence matrix for PDR18, SYM1, FPS1, ETP1, HSP104, HSP12.',
    linkedEvidenceCount: 5
  },
  {
    id: 'MLS-02',
    title: 'Dataset Verification & GSE44863 Ingestion',
    phase: 'Bioinformatics',
    status: 'completed',
    owner: 'Bioinformatics Lead',
    dueDate: '2026-10-08',
    dependencies: ['MLS-01'],
    completionCriteria: 'Verify probe IDs, log2 fold-changes, and strain comparisons for PE35M and TEMO from NCBI GEO.',
    notes: 'Cleaned candidate expression and results tables successfully mapped.',
    linkedEvidenceCount: 1
  },
  {
    id: 'MLS-03',
    title: 'Candidate Scoring Audit & Provenance Verification',
    phase: 'Prioritization',
    status: 'in_progress',
    owner: 'Scientific Integrity Officer',
    dueDate: '2026-10-16',
    dependencies: ['MLS-02'],
    completionCriteria: 'Document explicit formula, weights, and evidence references for the 8 preliminary candidate scores; audit 6 pending candidates.',
    notes: 'Scores marked as preliminary pending full methodology sign-off.',
    linkedEvidenceCount: 4
  },
  {
    id: 'MLS-04',
    title: 'Prioritization Framework Sensitivity Analysis',
    phase: 'Prioritization',
    status: 'in_progress',
    owner: 'Bioinformatics Lead',
    dueDate: '2026-10-18',
    dependencies: ['MLS-03'],
    completionCriteria: 'Implement transparent interactive weights and assess candidate ranking stability under varying criteria.',
    notes: 'Engine implemented with real-time sensitivity calculation.',
    linkedEvidenceCount: 2
  },
  {
    id: 'MLS-05',
    title: 'Experimental Protocol PRT-2026-001 Approval',
    phase: 'Experimental Planning',
    status: 'completed',
    owner: 'Lead Scientist',
    dueDate: '2026-10-14',
    dependencies: ['MLS-01'],
    completionCriteria: 'Complete peer-review and formal sign-off for PDR18 overexpression protocol.',
    notes: 'Signed off by Dr. A. Vance; ready for wet-lab execution.',
    linkedEvidenceCount: 2
  },
  {
    id: 'MLS-06',
    title: '3D Facility & Molecular Digital Twin Implementation',
    phase: 'Visualization',
    status: 'completed',
    owner: '3D Graphics Engineer',
    dueDate: '2026-10-15',
    dependencies: [],
    completionCriteria: 'Procedural 10-zone facility twin and 3-mode molecular explorer (DNA, pathway, yeast cell cutaway) integrated.',
    notes: 'Real-time WebGL rendering with accessible 2D fallback.',
    linkedEvidenceCount: 1
  },
  {
    id: 'MLS-07',
    title: 'Fermentation Analytics & Uncertainty Modeling',
    phase: 'Analytics',
    status: 'completed',
    owner: 'Fermentation Specialist',
    dueDate: '2026-10-15',
    dependencies: ['MLS-05'],
    completionCriteria: 'Real-time titer, yield, productivity calculation engine with strict separation between real project data and labeled demonstration data.',
    notes: 'Implemented with unit tests and clear labeling.',
    linkedEvidenceCount: 0
  },
  {
    id: 'MLS-08',
    title: 'Wet-Lab Transformation & Clone Selection',
    phase: 'Laboratory Execution',
    status: 'planned',
    owner: 'Molecular Biology Team',
    dueDate: '2026-10-25',
    dependencies: ['MLS-05'],
    completionCriteria: 'Generate sequence-verified PE35M-PDR18 engineered strains.',
    notes: 'Pending physical laboratory resource scheduling.',
    linkedEvidenceCount: 0
  },
  {
    id: 'MLS-09',
    title: 'Bioreactor Fermentation Trials',
    phase: 'Laboratory Execution',
    status: 'planned',
    owner: 'Bioreactor Team',
    dueDate: '2026-11-05',
    dependencies: ['MLS-08'],
    completionCriteria: 'Execute 3 biological replicates across wild-type and engineered strains; collect HPLC samples.',
    notes: 'Planned for 5L stirred-tank bioreactor hall.',
    linkedEvidenceCount: 0
  },
  {
    id: 'MLS-10',
    title: 'HPLC Measurement Entry & Statistical Analysis',
    phase: 'Analytics',
    status: 'planned',
    owner: 'Analytical Lead',
    dueDate: '2026-11-12',
    dependencies: ['MLS-09'],
    completionCriteria: 'Enter genuine HPLC titers, calculate yield and productivity, perform ANOVA.',
    notes: 'Awaiting experimental sample completion.',
    linkedEvidenceCount: 0
  },
  {
    id: 'MLS-11',
    title: 'Final Evidence-to-Claim Traceability Audit',
    phase: 'Review',
    status: 'planned',
    owner: 'Scientific Integrity Officer',
    dueDate: '2026-11-18',
    dependencies: ['MLS-10'],
    completionCriteria: 'Audit all claims against physical measurements; verify zero unsupported statements.',
    notes: 'Jury-ready compliance gate.',
    linkedEvidenceCount: 0
  },
  {
    id: 'MLS-12',
    title: 'GENEHACK 2026 Jury Demonstration',
    phase: 'Dissemination',
    status: 'planned',
    owner: 'VITALSYNC Team',
    dueDate: '2026-11-25',
    dependencies: ['MLS-11'],
    completionCriteria: 'Deliver interactive platform presentation demonstrating evidence-led discovery workflow.',
    notes: 'Final competition showcase.',
    linkedEvidenceCount: 0
  }
];

// Documented Demonstration Fermentation Dataset (labeled visibly as DEMO DATA — NOT EXPERIMENTAL EVIDENCE)
export const DEMO_FERMENTATION_DATA: FermentationMeasurement[] = [
  // Wild Type (PE35M Control) - Replicate 1
  { id: 'DEMO-WT-01', protocolId: 'PRT-2026-001', strain: 'PE35M (Control)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 0, ethanolConcentrationGperL: 0.0, glucoseConcentrationGperL: 200.0, od600: 0.20, viabilityPercent: 98.5, ethanolYieldGperG: 0.0, volumetricProductivityGperLh: 0.0, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-15T00:00:00Z' },
  { id: 'DEMO-WT-02', protocolId: 'PRT-2026-001', strain: 'PE35M (Control)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 12, ethanolConcentrationGperL: 14.2, glucoseConcentrationGperL: 168.5, od600: 2.45, viabilityPercent: 94.0, ethanolYieldGperG: 0.451, volumetricProductivityGperLh: 1.18, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-15T12:00:00Z' },
  { id: 'DEMO-WT-03', protocolId: 'PRT-2026-001', strain: 'PE35M (Control)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 24, ethanolConcentrationGperL: 42.5, glucoseConcentrationGperL: 105.0, od600: 6.80, viabilityPercent: 88.2, ethanolYieldGperG: 0.447, volumetricProductivityGperLh: 1.77, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-16T00:00:00Z' },
  { id: 'DEMO-WT-04', protocolId: 'PRT-2026-001', strain: 'PE35M (Control)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 36, ethanolConcentrationGperL: 68.0, glucoseConcentrationGperL: 48.0, od600: 9.10, viabilityPercent: 74.5, ethanolYieldGperG: 0.447, volumetricProductivityGperLh: 1.89, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-16T12:00:00Z' },
  { id: 'DEMO-WT-05', protocolId: 'PRT-2026-001', strain: 'PE35M (Control)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 48, ethanolConcentrationGperL: 79.5, glucoseConcentrationGperL: 21.0, od600: 9.80, viabilityPercent: 58.0, ethanolYieldGperG: 0.444, volumetricProductivityGperLh: 1.66, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-17T00:00:00Z' },
  { id: 'DEMO-WT-06', protocolId: 'PRT-2026-001', strain: 'PE35M (Control)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 60, ethanolConcentrationGperL: 84.1, glucoseConcentrationGperL: 9.5, od600: 9.90, viabilityPercent: 42.1, ethanolYieldGperG: 0.441, volumetricProductivityGperLh: 1.40, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-17T12:00:00Z' },
  { id: 'DEMO-WT-07', protocolId: 'PRT-2026-001', strain: 'PE35M (Control)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 72, ethanolConcentrationGperL: 85.0, glucoseConcentrationGperL: 6.2, od600: 9.75, viabilityPercent: 31.0, ethanolYieldGperG: 0.439, volumetricProductivityGperLh: 1.18, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-18T00:00:00Z' },

  // Engineered Target (PE35M-PDR18_OE) - Replicate 1
  { id: 'DEMO-OE-01', protocolId: 'PRT-2026-001', strain: 'PE35M-PDR18_OE (Target)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 0, ethanolConcentrationGperL: 0.0, glucoseConcentrationGperL: 200.0, od600: 0.20, viabilityPercent: 99.0, ethanolYieldGperG: 0.0, volumetricProductivityGperLh: 0.0, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-15T00:00:00Z' },
  { id: 'DEMO-OE-02', protocolId: 'PRT-2026-001', strain: 'PE35M-PDR18_OE (Target)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 12, ethanolConcentrationGperL: 18.5, glucoseConcentrationGperL: 159.0, od600: 3.10, viabilityPercent: 96.5, ethanolYieldGperG: 0.451, volumetricProductivityGperLh: 1.54, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-15T12:00:00Z' },
  { id: 'DEMO-OE-03', protocolId: 'PRT-2026-001', strain: 'PE35M-PDR18_OE (Target)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 24, ethanolConcentrationGperL: 51.0, glucoseConcentrationGperL: 86.0, od600: 8.40, viabilityPercent: 93.0, ethanolYieldGperG: 0.447, volumetricProductivityGperLh: 2.12, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-16T00:00:00Z' },
  { id: 'DEMO-OE-04', protocolId: 'PRT-2026-001', strain: 'PE35M-PDR18_OE (Target)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 36, ethanolConcentrationGperL: 78.5, glucoseConcentrationGperL: 24.0, od600: 10.90, viabilityPercent: 86.0, ethanolYieldGperG: 0.446, volumetricProductivityGperLh: 2.18, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-16T12:00:00Z' },
  { id: 'DEMO-OE-05', protocolId: 'PRT-2026-001', strain: 'PE35M-PDR18_OE (Target)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 48, ethanolConcentrationGperL: 88.0, glucoseConcentrationGperL: 3.0, od600: 11.20, viabilityPercent: 78.5, ethanolYieldGperG: 0.447, volumetricProductivityGperLh: 1.83, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-17T00:00:00Z' },
  { id: 'DEMO-OE-06', protocolId: 'PRT-2026-001', strain: 'PE35M-PDR18_OE (Target)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 60, ethanolConcentrationGperL: 89.2, glucoseConcentrationGperL: 0.8, od600: 11.15, viabilityPercent: 69.0, ethanolYieldGperG: 0.448, volumetricProductivityGperLh: 1.49, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-17T12:00:00Z' },
  { id: 'DEMO-OE-07', protocolId: 'PRT-2026-001', strain: 'PE35M-PDR18_OE (Target)', condition: '10% Initial Ethanol + 200g/L Glucose', replicateId: 'R1', timeHours: 72, ethanolConcentrationGperL: 89.5, glucoseConcentrationGperL: 0.5, od600: 10.90, viabilityPercent: 58.0, ethanolYieldGperG: 0.449, volumetricProductivityGperLh: 1.24, isDemonstrationData: true, instrument: 'Simulated Model', operator: 'Demo Runner', timestamp: '2026-10-18T00:00:00Z' }
];
