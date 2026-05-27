/**
 * Gene Expression Visualizer - Biological Mock Datasets
 * 
 * Biologically accurate datasets designed to mimic high-throughput RNA-Seq results.
 * Each dataset includes realistic gene symbols, full names, log2 Fold Changes,
 * p-values, expression profile values across 6 samples, pathway associations,
 * UniProt IDs, and detailed biological descriptions.
 */

const BIOLOGICAL_DATASETS = {
  breast_cancer: {
    id: "breast_cancer",
    title: "Breast Cancer RNA-Seq",
    subtitle: "Healthy Breast Tissue vs. Triple-Negative Breast Cancer (TNBC)",
    description: "Triple-Negative Breast Cancer is defined by the lack of Estrogen Receptor (ESR1), Progesterone Receptor (PGR), and HER2 (ERBB2) expression. This dataset highlights the molecular profiling of TNBC showing rapid cell division, epithelial-mesenchymal transition (EMT), and chromosome instability.",
    xAxisLabel: "Healthy Controls",
    yAxisLabel: "TNBC Tumors",
    sampleGroups: {
      controls: ["Ctrl_1", "Ctrl_2", "Ctrl_3"],
      treatments: ["TNBC_1", "TNBC_2", "TNBC_3"]
    },
    genes: [
      {
        symbol: "MKI67",
        name: "Marker of Proliferation Ki-67",
        log2FC: 3.84,
        pValue: 1.2e-8,
        samples: { "Ctrl_1": 14.2, "Ctrl_2": 15.1, "Ctrl_3": 13.8, "TNBC_1": 218.4, "TNBC_2": 198.2, "TNBC_3": 235.1 },
        description: "A nuclear protein that is necessary for cellular proliferation. It is a gold-standard diagnostic marker used to determine the growth fraction of breast tumors.",
        pathways: ["Cell Cycle Progression", "Mitotic Division"],
        uniprot: "P46013"
      },
      {
        symbol: "ESR1",
        name: "Estrogen Receptor 1",
        log2FC: -4.12,
        pValue: 3.4e-9,
        samples: { "Ctrl_1": 185.3, "Ctrl_2": 210.9, "Ctrl_3": 192.4, "TNBC_1": 8.4, "TNBC_2": 5.1, "TNBC_3": 6.7 },
        description: "A ligand-activated transcription factor crucial for mammary gland development. Its loss is a hallmark characteristic of Triple-Negative Breast Cancer, making hormone therapy ineffective.",
        pathways: ["Estrogen Signaling", "Transcription Regulation"],
        uniprot: "P03372"
      },
      {
        symbol: "PGR",
        name: "Progesterone Receptor",
        log2FC: -3.89,
        pValue: 5.1e-7,
        samples: { "Ctrl_1": 124.6, "Ctrl_2": 142.1, "Ctrl_3": 131.5, "TNBC_1": 6.2, "TNBC_2": 4.1, "TNBC_3": 5.0 },
        description: "Steroid receptor activated by progesterone. Together with ESR1, its absence confirms the hormone-receptor-negative phenotype in TNBC.",
        pathways: ["Endocrine Signaling", "Mammary Gland Development"],
        uniprot: "P06401"
      },
      {
        symbol: "ERBB2",
        name: "Erb-B2 Receptor Tyrosine Kinase 2 (HER2)",
        log2FC: -2.95,
        pValue: 1.8e-5,
        samples: { "Ctrl_1": 95.2, "Ctrl_2": 88.6, "Ctrl_3": 101.4, "TNBC_1": 14.8, "TNBC_2": 11.2, "TNBC_3": 13.5 },
        description: "A member of the epidermal growth factor receptor family. Under-expressed or unamplified in TNBC, confirming HER2-negative classification.",
        pathways: ["MAPK Signaling", "PI3K-Akt Pathway"],
        uniprot: "P04626"
      },
      {
        symbol: "BIRC5",
        name: "Baculoviral IAP Repeat Containing 5 (Survivin)",
        log2FC: 3.15,
        pValue: 8.9e-7,
        samples: { "Ctrl_1": 12.1, "Ctrl_2": 10.5, "Ctrl_3": 11.9, "TNBC_1": 104.2, "TNBC_2": 92.5, "TNBC_3": 112.8 },
        description: "Multitasking protein that prevents cell death (apoptosis) and regulates cell division. Highly upregulated in many aggressive cancers, aiding tumor cell survival.",
        pathways: ["Apoptosis Inhibition", "Mitotic Spindle Assembly"],
        uniprot: "O15392"
      },
      {
        symbol: "CDH1",
        name: "Cadherin 1 (E-Cadherin)",
        log2FC: -2.64,
        pValue: 4.2e-5,
        samples: { "Ctrl_1": 148.5, "Ctrl_2": 161.2, "Ctrl_3": 154.9, "TNBC_1": 28.4, "TNBC_2": 32.1, "TNBC_3": 25.6 },
        description: "A calcium-dependent cell adhesion glycoprotein. Its downregulation or loss is a key event in Epithelial-Mesenchymal Transition (EMT), enabling tumor cells to detach and invade surrounding tissues.",
        pathways: ["Cell-Cell Adhesion", "Adherens Junctions"],
        uniprot: "P12830"
      },
      {
        symbol: "VIM",
        name: "Vimentin",
        log2FC: 3.34,
        pValue: 2.1e-6,
        samples: { "Ctrl_1": 22.4, "Ctrl_2": 26.1, "Ctrl_3": 19.8, "TNBC_1": 178.6, "TNBC_2": 194.2, "TNBC_3": 162.5 },
        description: "Type III intermediate filament protein highly expressed in mesenchymal cells. Its upregulation is a major marker of EMT in epithelial cancers, indicating metastatic potential.",
        pathways: ["EMT Program", "Cytoskeletal Organization"],
        uniprot: "P08670"
      },
      {
        symbol: "CDH2",
        name: "Cadherin 2 (N-Cadherin)",
        log2FC: 2.81,
        pValue: 1.1e-4,
        samples: { "Ctrl_1": 8.5, "Ctrl_2": 6.9, "Ctrl_3": 9.2, "TNBC_1": 56.4, "TNBC_2": 61.2, "TNBC_3": 49.8 },
        description: "Calcium-dependent adhesion molecule associated with mesenchymal cells. Replacing E-cadherin with N-cadherin ('Cadherin Switch') promotes migration and invasion.",
        pathways: ["Cell Migration", "EMT Program"],
        uniprot: "P19022"
      },
      {
        symbol: "TP53",
        name: "Tumor Protein p53",
        log2FC: -0.15,
        pValue: 0.78,
        samples: { "Ctrl_1": 45.2, "Ctrl_2": 42.1, "Ctrl_3": 48.9, "TNBC_1": 43.5, "TNBC_2": 41.2, "TNBC_3": 46.1 },
        description: "The 'guardian of the genome.' Although frequently mutated and dysfunctional in >80% of TNBC tumors, its overall transcription level remains relatively unchanged compared to healthy tissues.",
        pathways: ["DNA Damage Response", "Tumor Suppression"],
        uniprot: "P04637"
      },
      {
        symbol: "EGFR",
        name: "Epidermal Growth Factor Receptor",
        log2FC: 2.12,
        pValue: 9.3e-4,
        samples: { "Ctrl_1": 34.6, "Ctrl_2": 31.8, "Ctrl_3": 38.2, "TNBC_1": 132.5, "TNBC_2": 118.9, "TNBC_3": 145.4 },
        description: "Receptor tyrosine kinase. Upregulated in TNBC, driving proliferation pathways and compensating for the lack of hormone receptors.",
        pathways: ["MAPK Signaling", "PI3K-Akt Pathway"],
        uniprot: "P00533"
      },
      {
        symbol: "MYC",
        name: "MYC Proto-Oncogene",
        log2FC: 2.76,
        pValue: 4.8e-5,
        samples: { "Ctrl_1": 18.5, "Ctrl_2": 15.2, "Ctrl_3": 21.4, "TNBC_1": 118.2, "TNBC_2": 96.5, "TNBC_3": 131.0 },
        description: "A potent transcription factor that promotes ribosome biogenesis, protein synthesis, and metabolic reprogramming to fuel rapid cancer cell growth.",
        pathways: ["Cell Growth Promotion", "Metabolic Reprogramming"],
        uniprot: "P01106"
      },
      {
        symbol: "PTEN",
        name: "Phosphatase and Tensin Homolog",
        log2FC: -1.82,
        pValue: 0.0024,
        samples: { "Ctrl_1": 65.4, "Ctrl_2": 72.1, "Ctrl_3": 68.3, "TNBC_1": 18.2, "TNBC_2": 24.5, "TNBC_3": 21.1 },
        description: "A major tumor suppressor that acts as a negative regulator of the PI3K-Akt pathway. Its downregulation leads to hyper-activation of survival and growth signaling.",
        pathways: ["Akt Signaling Inhibition", "Cell Cycle Regulation"],
        uniprot: "P60484"
      },
      {
        symbol: "CCND1",
        name: "Cyclin D1",
        log2FC: 1.95,
        pValue: 0.0011,
        samples: { "Ctrl_1": 28.6, "Ctrl_2": 32.4, "Ctrl_3": 25.1, "TNBC_1": 102.5, "TNBC_2": 95.8, "TNBC_3": 114.2 },
        description: "Regulatory subunit of cyclin-dependent kinases (CDK4/6) essential for transition from G1 to S phase of the cell cycle. Often amplified in breast cancer.",
        pathways: ["G1/S Transition", "Wnt Signaling Pathway"],
        uniprot: "P24385"
      },
      {
        symbol: "AKT1",
        name: "AKT Serine/Threonine Kinase 1",
        log2FC: 1.45,
        pValue: 0.0085,
        samples: { "Ctrl_1": 42.1, "Ctrl_2": 39.5, "Ctrl_3": 45.8, "TNBC_1": 92.4, "TNBC_2": 85.1, "TNBC_3": 98.7 },
        description: "Key node in the PI3K/Akt/mTOR pathway that promotes cellular survival and inhibits apoptosis by phosphorylating target proteins like BAD and Caspase-9.",
        pathways: ["PI3K-Akt Pathway", "Apoptosis Inhibition"],
        uniprot: "P31749"
      },
      {
        symbol: "SNAI1",
        name: "Snail Family Transcriptional Repressor 1",
        log2FC: 2.45,
        pValue: 0.00031,
        samples: { "Ctrl_1": 5.2, "Ctrl_2": 4.1, "Ctrl_3": 6.3, "TNBC_1": 28.5, "TNBC_2": 32.1, "TNBC_3": 24.9 },
        description: "Transcription factor that directly binds to the E-Cadherin promoter and represses its transcription, acting as an essential initiator of EMT.",
        pathways: ["EMT Transcriptional Program", "Wnt Signaling Pathway"],
        uniprot: "O95863"
      },
      {
        symbol: "BRCA1",
        name: "BRCA1 DNA Repair Associated",
        log2FC: -1.35,
        pValue: 0.018,
        samples: { "Ctrl_1": 34.2, "Ctrl_2": 38.5, "Ctrl_3": 31.9, "TNBC_1": 15.4, "TNBC_2": 19.8, "TNBC_3": 12.1 },
        description: "Responsible for double-strand DNA break repair via homologous recombination. Its downregulation or mutation predisposes cells to genetic instability and breast cancer.",
        pathways: ["Homologous Recombination", "Cell Cycle Checkpoint Control"],
        uniprot: "P38398"
      },
      {
        symbol: "PLAU",
        name: "Plasminogen Activator, Urokinase",
        log2FC: 2.68,
        pValue: 8.2e-5,
        samples: { "Ctrl_1": 11.2, "Ctrl_2": 9.4, "Ctrl_3": 13.5, "TNBC_1": 68.4, "TNBC_2": 78.1, "TNBC_3": 61.2 },
        description: "Secreted protease that degrades the extracellular matrix. Elevated levels are strongly correlated with metastasis and poor prognosis in TNBC.",
        pathways: ["Matrix Degradation", "Plasminogen Activation Cascade"],
        uniprot: "P00749"
      },
      {
        symbol: "MMP9",
        name: "Matrix Metallopeptidase 9",
        log2FC: 3.01,
        pValue: 1.5e-6,
        samples: { "Ctrl_1": 4.5, "Ctrl_2": 3.8, "Ctrl_3": 5.2, "TNBC_1": 42.1, "TNBC_2": 49.5, "TNBC_3": 37.8 },
        description: "An enzyme that breaks down extracellular collagen. Its high expression helps cancer cells digest basement membranes to migrate into blood vessels.",
        pathways: ["Tissue Remodeling", "Extracellular Matrix Disassembly"],
        uniprot: "P14780"
      },
      {
        symbol: "CD44",
        name: "CD44 Molecule",
        log2FC: 1.88,
        pValue: 0.0015,
        samples: { "Ctrl_1": 52.4, "Ctrl_2": 48.1, "Ctrl_3": 55.6, "TNBC_1": 145.2, "TNBC_2": 138.9, "TNBC_3": 152.4 },
        description: "Cell surface glycoprotein involved in cell-cell interactions. Often used as a marker for Breast Cancer Stem Cells, correlating with chemotherapy resistance.",
        pathways: ["Cell-Cell Adhesion", "Stemness Pathways"],
        uniprot: "P16070"
      },
      {
        symbol: "CD24",
        name: "CD24 Molecule",
        log2FC: -1.74,
        pValue: 0.0035,
        samples: { "Ctrl_1": 89.6, "Ctrl_2": 96.4, "Ctrl_3": 91.2, "TNBC_1": 32.5, "TNBC_2": 26.4, "TNBC_3": 29.8 },
        description: "Cell adhesion molecule. In TNBC stem cells, a CD44(high)/CD24(low) signature represents highly aggressive, tumorigenic subpopulations.",
        pathways: ["Cell Adhesion", "Inflammatory Responses"],
        uniprot: "P25025"
      },
      {
        symbol: "GAPDH",
        name: "Glyceraldehyde-3-Phosphate Dehydrogenase",
        log2FC: 0.02,
        pValue: 0.94,
        samples: { "Ctrl_1": 312.4, "Ctrl_2": 305.8, "Ctrl_3": 318.1, "TNBC_1": 315.6, "TNBC_2": 311.9, "TNBC_3": 319.4 },
        description: "Classic housekeeping gene involved in glycolysis. It is highly and stably expressed, making it an excellent internal loading control for molecular biology assays.",
        pathways: ["Glycolysis", "Housekeeping Baseline"],
        uniprot: "P04406"
      },
      {
        symbol: "ACTB",
        name: "Actin Beta",
        log2FC: -0.04,
        pValue: 0.89,
        samples: { "Ctrl_1": 420.5, "Ctrl_2": 435.1, "Ctrl_3": 412.8, "TNBC_1": 418.9, "TNBC_2": 422.4, "TNBC_3": 415.6 },
        description: "A major cytoskeletal protein, vital for cell structure and motility. Because of its constant high expression levels, it is used as a qPCR/Western blot baseline control.",
        pathways: ["Cytoskeletal Integrity", "Housekeeping Baseline"],
        uniprot: "P60709"
      }
    ]
  },
  plant_drought: {
    id: "plant_drought",
    title: "Plant Drought Stress",
    subtitle: "Arabidopsis thaliana: Wild Type (WT) vs. Drought-Resilient Mutant (DRE-M)",
    description: "This dataset profiles model plant Arabidopsis thaliana exposed to progressive drought conditions. The Drought-Resilient Mutant (DRE-M) shows enhanced transcriptomic activation of abscisic acid (ABA)-dependent and independent pathways, protecting cellular structures.",
    xAxisLabel: "Wild Type (WT)",
    yAxisLabel: "Drought Mutant (DRE-M)",
    sampleGroups: {
      controls: ["WT_Ctrl1", "WT_Ctrl2", "WT_Ctrl3"],
      treatments: ["DREM_Str1", "DREM_Str2", "DREM_Str3"]
    },
    genes: [
      {
        symbol: "RD29A",
        name: "Responsive to Desiccation 29A",
        log2FC: 4.82,
        pValue: 2.1e-9,
        samples: { "WT_Ctrl1": 8.4, "WT_Ctrl2": 6.2, "WT_Ctrl3": 9.5, "DREM_Str1": 218.4, "DREM_Str2": 242.5, "DREM_Str3": 198.1 },
        description: "Classic stress-inducible gene containing DRE (Drought Responsive Element) in its promoter. Heavily transcribed during severe cold, salt, and dehydration stresses.",
        pathways: ["Drought Response", "Abscisic Acid (ABA) Signaling"],
        uniprot: "Q06013"
      },
      {
        symbol: "DREB2A",
        name: "Dehydration-Responsive Element-Binding Protein 2A",
        log2FC: 3.95,
        pValue: 1.1e-7,
        samples: { "WT_Ctrl1": 4.2, "WT_Ctrl2": 3.1, "WT_Ctrl3": 5.0, "DREM_Str1": 78.4, "DREM_Str2": 69.5, "DREM_Str3": 85.2 },
        description: "An essential transcription factor that regulates the expression of downstream genes involved in drought, heat, and high-salinity stress tolerance.",
        pathways: ["Transcriptional Regulation", "ABA-Independent Stress Response"],
        uniprot: "O82132"
      },
      {
        symbol: "NCED3",
        name: "Nine-cis-epoxycarotenoid Dioxygenase 3",
        log2FC: 3.54,
        pValue: 8.9e-7,
        samples: { "WT_Ctrl1": 6.8, "WT_Ctrl2": 5.9, "WT_Ctrl3": 7.4, "DREM_Str1": 92.5, "DREM_Str2": 84.1, "DREM_Str3": 101.4 },
        description: "The rate-limiting enzyme in abscisic acid (ABA) biosynthesis. Its dramatic upregulation triggers stomatal closure to minimize leaf transpiration during drought.",
        pathways: ["ABA Biosynthesis", "Stomatal Movement Regulation"],
        uniprot: "Q9ZUA1"
      },
      {
        symbol: "ABA1",
        name: "Abscisic Acid Deficient 1",
        log2FC: 2.18,
        pValue: 0.00045,
        samples: { "WT_Ctrl1": 15.2, "WT_Ctrl2": 12.8, "WT_Ctrl3": 17.5, "DREM_Str1": 78.6, "DREM_Str2": 71.2, "DREM_Str3": 82.4 },
        description: "Encodes zeaxanthin epoxidase, which catalyzes the early steps of ABA synthesis. Crucial for seed dormancy and stomatal control under water deficit.",
        pathways: ["Carotenoid Metabolism", "ABA Biosynthesis"],
        uniprot: "Q39101"
      },
      {
        symbol: "LEA14",
        name: "Late Embryogenesis Abundant Protein 14",
        log2FC: 4.12,
        pValue: 3.1e-8,
        samples: { "WT_Ctrl1": 12.4, "WT_Ctrl2": 10.1, "WT_Ctrl3": 14.8, "DREM_Str1": 198.5, "DREM_Str2": 215.4, "DREM_Str3": 182.6 },
        description: "Hydrophilic chaperone-like protein. Accumulates massively under severe cell dehydration, acting to protect intracellular proteins and membranes from denaturing.",
        pathways: ["Cellular Structure Protection", "Desiccation Tolerance"],
        uniprot: "Q96324"
      },
      {
        symbol: "PIP2;1",
        name: "Plasma Membrane Intrinsic Protein 2;1 (Aquaporin)",
        log2FC: -2.85,
        pValue: 3.2e-5,
        samples: { "WT_Ctrl1": 154.2, "WT_Ctrl2": 168.9, "WT_Ctrl3": 147.5, "DREM_Str1": 22.4, "DREM_Str2": 28.5, "DREM_Str3": 19.1 },
        description: "A water channel protein that facilitates movement of water across cell membranes. Downregulated during drought to restrict trans-cellular water flow and preserve root moisture.",
        pathways: ["Water Transport", "Cellular Turgor Maintenance"],
        uniprot: "P25818"
      },
      {
        symbol: "APX1",
        name: "Ascorbate Peroxidase 1",
        log2FC: 2.64,
        pValue: 0.00012,
        samples: { "WT_Ctrl1": 24.5, "WT_Ctrl2": 21.8, "WT_Ctrl3": 26.9, "DREM_Str1": 132.4, "DREM_Str2": 118.5, "DREM_Str3": 144.1 },
        description: "Cytosolic enzyme that scavenges toxic hydrogen peroxide (H2O2). Elevated during stress to protect cells from reactive oxygen species (ROS) induced oxidative damage.",
        pathways: ["ROS Detoxification", "Oxidative Stress Response"],
        uniprot: "Q05431"
      },
      {
        symbol: "CAT2",
        name: "Catalase 2",
        log2FC: 1.84,
        pValue: 0.0019,
        samples: { "WT_Ctrl1": 68.4, "WT_Ctrl2": 72.5, "WT_Ctrl3": 65.1, "DREM_Str1": 185.4, "DREM_Str2": 196.2, "DREM_Str3": 172.8 },
        description: "Primary peroxisomal enzyme that degrades hydrogen peroxide into water and oxygen, combating oxidative damage during drought-induced stomatal closure.",
        pathways: ["Antioxidant Defense", "Photorespiration"],
        uniprot: "Q96528"
      },
      {
        symbol: "ABI5",
        name: "ABA Insensitive 5",
        log2FC: 2.91,
        pValue: 5.4e-5,
        samples: { "WT_Ctrl1": 8.2, "WT_Ctrl2": 6.4, "WT_Ctrl3": 9.8, "DREM_Str1": 68.4, "DREM_Str2": 74.2, "DREM_Str3": 59.8 },
        description: "Basic leucine zipper (bZIP) transcription factor that coordinates seed germination arrest and seedling stress response in an ABA-dependent manner.",
        pathways: ["ABA Signaling Cascade", "Stress Transcriptional Regulation"],
        uniprot: "Q9SJB2"
      },
      {
        symbol: "P5CS1",
        name: "Delta-1-pyrroline-5-carboxylate Synthase 1",
        log2FC: 3.42,
        pValue: 2.1e-6,
        samples: { "WT_Ctrl1": 14.5, "WT_Ctrl2": 11.2, "WT_Ctrl3": 16.8, "DREM_Str1": 128.4, "DREM_Str2": 142.1, "DREM_Str3": 115.6 },
        description: "Catalyzes the rate-limiting step in proline biosynthesis. Accumulation of proline acts as a critical osmoprotectant, helping retain cellular water levels.",
        pathways: ["Proline Biosynthesis", "Osmotic Adjustment"],
        uniprot: "Q96522"
      },
      {
        symbol: "TIP2;1",
        name: "Tonoplast Intrinsic Protein 2;1 (Aquaporin)",
        log2FC: -2.31,
        pValue: 0.00028,
        samples: { "WT_Ctrl1": 118.4, "WT_Ctrl2": 126.5, "WT_Ctrl3": 112.1, "DREM_Str1": 24.5, "DREM_Str2": 29.8, "DREM_Str3": 21.2 },
        description: "Vacuolar membrane aquaporin. Reduced expression prevents water loss from the vacuole to the dehydrating cytosol during severe moisture stress.",
        pathways: ["Water Transport", "Intracellular Osmoregulation"],
        uniprot: "P25816"
      },
      {
        symbol: "ACT2",
        name: "Actin 2",
        log2FC: -0.02,
        pValue: 0.96,
        samples: { "WT_Ctrl1": 248.5, "WT_Ctrl2": 241.2, "WT_Ctrl3": 254.9, "DREM_Str1": 246.4, "DREM_Str2": 251.1, "DREM_Str3": 242.8 },
        description: "A major plant actin isoform. Since it is highly and constantly expressed across vegetative tissues, it acts as a reliable internal control for plant expression analysis.",
        pathways: ["Cytoskeletal Organization", "Housekeeping Baseline"],
        uniprot: "P93738"
      },
      {
        symbol: "TUB4",
        name: "Beta Tubulin 4",
        log2FC: 0.05,
        pValue: 0.91,
        samples: { "WT_Ctrl1": 182.4, "WT_Ctrl2": 189.5, "WT_Ctrl3": 178.6, "DREM_Str1": 184.2, "DREM_Str2": 181.9, "DREM_Str3": 186.5 },
        description: "Microtubule structural protein. Stably expressed and widely used as an internal control for plant molecular research and qRT-PCR validation.",
        pathways: ["Microtubule Assembly", "Housekeeping Baseline"],
        uniprot: "P29515"
      }
    ]
  },
  covid_response: {
    id: "covid_response",
    title: "COVID-19 Immune Response",
    subtitle: "PBMCs: Healthy Controls vs. Severe COVID-19 Patients",
    description: "Peripheral Blood Mononuclear Cells (PBMCs) from healthy subjects vs. patients in the ICU with severe COVID-19. This dataset illustrates the massive hyper-inflammatory cytokine storm and interferon-stimulated gene (ISG) response characteristic of dysregulated severe disease.",
    xAxisLabel: "Healthy PBMCs",
    yAxisLabel: "Severe COVID PBMCs",
    sampleGroups: {
      controls: ["Healthy_1", "Healthy_2", "Healthy_3"],
      treatments: ["Severe_1", "Severe_2", "Severe_3"]
    },
    genes: [
      {
        symbol: "IL6",
        name: "Interleukin 6",
        log2FC: 4.54,
        pValue: 4.8e-8,
        samples: { "Healthy_1": 4.2, "Healthy_2": 3.8, "Healthy_3": 5.1, "Severe_1": 128.4, "Severe_2": 142.5, "Severe_3": 119.8 },
        description: "A key pleiotropic pro-inflammatory cytokine. Upregulation drives systemic inflammation, hyper-ferritinemia, and lung injury in acute respiratory distress syndrome (ARDS).",
        pathways: ["Cytokine Storm Pathway", "JAK-STAT Signaling"],
        uniprot: "P05231"
      },
      {
        symbol: "TNF",
        name: "Tumor Necrosis Factor",
        log2FC: 3.12,
        pValue: 8.9e-6,
        samples: { "Healthy_1": 8.5, "Healthy_2": 6.9, "Healthy_3": 9.4, "Severe_1": 84.5, "Severe_2": 72.1, "Severe_3": 91.8 },
        description: "A potent inflammatory cytokine secreted by macrophages. A chief architect of systemic hyper-inflammation and cellular apoptosis in severe COVID-19.",
        pathways: ["TNF signaling", "NF-KappaB Pathway Activation"],
        uniprot: "P01375"
      },
      {
        symbol: "CXCL10",
        name: "C-X-C Motif Chemokine Ligand 10 (IP-10)",
        log2FC: 4.18,
        pValue: 1.5e-7,
        samples: { "Healthy_1": 12.4, "Healthy_2": 10.5, "Healthy_3": 14.2, "Severe_1": 242.5, "Severe_2": 218.4, "Severe_3": 268.1 },
        description: "A chemokine induced by interferon-gamma. Acts as a molecular beacon to recruit T-cells and monocytes into hyper-inflamed lung tissues.",
        pathways: ["Chemokine Signaling", "T-Cell Recruitment"],
        uniprot: "P02778"
      },
      {
        symbol: "ISG15",
        name: "ISG15 Ubiquitin-Like Modifier",
        log2FC: 3.82,
        pValue: 2.1e-7,
        samples: { "Healthy_1": 18.5, "Healthy_2": 15.4, "Healthy_3": 21.2, "Severe_1": 218.4, "Severe_2": 198.5, "Severe_3": 235.1 },
        description: "An interferon-stimulated protein that acts as an intracellular antiviral modifier and extracellular cytokine to boost immune response.",
        pathways: ["Type-I Interferon Pathway", "Antiviral Defense"],
        uniprot: "P05161"
      },
      {
        symbol: "MX1",
        name: "MX Dynamin-Like GTPase 1",
        log2FC: 3.65,
        pValue: 4.2e-7,
        samples: { "Healthy_1": 14.2, "Healthy_2": 12.1, "Healthy_3": 16.5, "Severe_1": 148.5, "Severe_2": 162.4, "Severe_3": 139.1 },
        description: "Interferon-induced GTPase that inhibits viral replication by trapping viral nucleocapsids, representing active innate defense machinery.",
        pathways: ["Innate Antiviral Immunity", "Interferon Signaling"],
        uniprot: "P20874"
      },
      {
        symbol: "IFNG",
        name: "Interferon Gamma",
        log2FC: 2.85,
        pValue: 0.00012,
        samples: { "Healthy_1": 6.8, "Healthy_2": 5.9, "Healthy_3": 7.4, "Severe_1": 48.9, "Severe_2": 54.2, "Severe_3": 42.1 },
        description: "Type II interferon produced by T-cells and NK cells. Activates macrophages, enhances antigen presentation, and coordinates adaptive immune responses.",
        pathways: ["Type-II Interferon Pathway", "Macrophage Activation"],
        uniprot: "P01579"
      },
      {
        symbol: "IL1B",
        name: "Interleukin 1 Beta",
        log2FC: 3.42,
        pValue: 1.8e-6,
        samples: { "Healthy_1": 5.2, "Healthy_2": 4.1, "Healthy_3": 6.3, "Severe_1": 52.4, "Severe_2": 59.8, "Severe_3": 48.1 },
        description: "Pro-inflammatory cytokine produced by the activation of the NLRP3 inflammasome. Drives systemic fever and endothelial cell activation.",
        pathways: ["Inflammasome Activation", "Cytokine Storm Pathway"],
        uniprot: "P01584"
      },
      {
        symbol: "IL10",
        name: "Interleukin 10",
        log2FC: 2.34,
        pValue: 0.00045,
        samples: { "Healthy_1": 8.4, "Healthy_2": 6.9, "Healthy_3": 9.2, "Severe_1": 42.1, "Severe_2": 38.6, "Severe_3": 45.4 },
        description: "An anti-inflammatory cytokine. Upregulated compensatory hormone trying to temper down the storm, though frequently ineffective in severe cases.",
        pathways: ["Immunomodulation", "Inflammatory Resolution"],
        uniprot: "P22301"
      },
      {
        symbol: "CD8A",
        name: "CD8a Molecule",
        log2FC: -1.95,
        pValue: 0.00095,
        samples: { "Healthy_1": 132.4, "Healthy_2": 145.8, "Healthy_3": 126.1, "Severe_1": 34.5, "Severe_2": 28.9, "Severe_3": 41.2 },
        description: "Marker for Cytotoxic T-Lymphocytes. Downregulated in peripheral blood due to lymphopenia (severe T-cell depletion) and tissue sequestration in COVID-19 lungs.",
        pathways: ["Cellular Immunity", "T-Cell Lymphopenia Indicator"],
        uniprot: "P01732"
      },
      {
        symbol: "CD4",
        name: "CD4 Molecule",
        log2FC: -1.68,
        pValue: 0.0018,
        samples: { "Healthy_1": 185.4, "Healthy_2": 196.2, "Healthy_3": 174.5, "Severe_1": 56.4, "Severe_2": 62.1, "Severe_3": 51.8 },
        description: "Marker for Helper T-Lymphocytes. Similar to CD8A, shows severe reduction in PBMC count, signaling systemic immune exhaustion and peripheral lymphopenia.",
        pathways: ["Helper T-Cell Activity", "Adaptive Immunity Response"],
        uniprot: "P01730"
      },
      {
        symbol: "ACTB",
        name: "Actin Beta",
        log2FC: 0.01,
        pValue: 0.97,
        samples: { "Healthy_1": 352.4, "Healthy_2": 361.8, "Healthy_3": 348.9, "Severe_1": 354.2, "Severe_2": 350.5, "Severe_3": 357.9 },
        description: "Housekeeping structural gene. Provides baseline verification that general cell transcription and loading remain identical between healthy and diseased conditions.",
        pathways: ["Cytoskeletal Baseline", "Housekeeping Control"],
        uniprot: "P60709"
      }
    ]
  }
};
