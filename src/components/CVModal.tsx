"use client";

import React, { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import {
  X,
  Printer,
  Copy,
  Check,
  Download,
  Mail,
  MapPin,
  GraduationCap,
  Microscope,
  Dna,
  CheckCircle2,
  FileText,
  Send,
  ExternalLink,
  Award,
  Globe,
  BookOpen,
} from "lucide-react";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "resume" | "cover-letter";
}

export default function CVModal({
  isOpen,
  onClose,
  defaultTab = "resume",
}: CVModalProps) {
  const [activeTab, setActiveTab] = useState<"resume" | "cover-letter">(defaultTab);
  const [copied, setCopied] = useState(false);

  // Sync default tab if it changes when opening
  useEffect(() => {
    if (isOpen) {
      setActiveTab(defaultTab);
    }
  }, [isOpen, defaultTab]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  // Plaintext versions for copying and downloading
  const resumeText = `NIKITA SINGHAL
B.Sc. (Hons.) Biotechnology Undergraduate Scholar
Department of Biotechnology, JECRC University, Jaipur, Rajasthan, India
Email: Nikita.26bbin0189@jecrcu.edu.in
GitHub: https://github.com/nikitasinghal2512
Portfolio: https://nikitasinghal2512.github.io/Nikita-Portfolio/

============================================================
ACADEMIC PROFILE & OBJECTIVE
============================================================
Highly motivated undergraduate scholar pursuing a Bachelor of Science (Honours) in Biotechnology at JECRC University, Jaipur. Combining rigorous theoretical training in molecular genetics, cell biology, and biochemistry with hands-on wet-lab execution in nucleic acid isolation, aseptic microbiology, and spectrophotometry. Actively seeking undergraduate research traineeships and laboratory internships to contribute disciplined laboratory execution, bioinformatic database literacy, and genuine scientific curiosity.

============================================================
EDUCATION
============================================================
Bachelor of Science (Honours) in Biotechnology
Department of Biotechnology, Faculty of Life Sciences
JECRC University, Jaipur, Rajasthan, India (2026 – Present)
Curriculum: Molecular Biology, Recombinant DNA Technology, Biochemistry, Cell Biology, Classical & Molecular Genetics, General & Applied Microbiology, Plant Biotechnology, Bioanalytical Instrumentation, Biostatistics & Bioinformatics.

============================================================
LABORATORY & TECHNICAL COMPETENCIES
============================================================
• Molecular Biology: Agarose Gel Electrophoresis, Genomic DNA Isolation & Extraction, Alcohol Precipitation, Buffer Formulation (TAE/TBE), Primer Annealing & PCR Principles, Nucleic Acid Absorbance & Purity Assessment (A260/A280).
• Microbiology & Sterility: Laminar Airflow (LAF) Operation, Aseptic Streak Plating (Quadrant Streaking), Serial Dilutions, Microbial Media Preparation, Autoclave Operation, Differential Gram Staining, Brightfield Microscopy & 1000x Oil Immersion.
• Biochemistry & Instrumentation: UV-Vis Spectrophotometry, Protein Quantification (Beer-Lambert Standard Curves), Centrifugation, Precision Analytical Weighing, pH Metry, Stoichiometric Reagent Formulation.
• Plant Biotechnology: Plant Tissue Culture, Explant Surface Sterilization, Murashige & Skoog (MS) Basal Media Formulation, Phytohormone Regulation (Auxin/Cytokinin), Aseptic In Vitro Regeneration.
• Bioinformatics & In Silico: NCBI GenBank, BLAST (blastn/blastp), UniProt Sequence Retrieval, PubMed Scientific Literature Mining, Experimental Data Plotting (Excel/Origin).

============================================================
LABORATORY PRACTICAL MODULES COMPLETED
============================================================
1. Genomic DNA Isolation & Electrophoretic Resolution:
   Extracted cellular genomic DNA using protocol-guided lysis and alcohol precipitation; resolved and confirmed intact macromolecular bands on 0.8% agarose gel under UV transillumination.
2. Differential Gram Staining & Cytological Profiling:
   Prepared heat-fixed bacterial smears; executed primary crystal violet, iodine mordant, decolorization, and safranin counterstain to characterize cell wall structures under 1000x oil immersion.
3. Spectrophotometric Biomolecule Calibration & Estimation:
   Formulated standard calibration dilutions of reference proteins; verified optical absorbance linearity according to the Beer-Lambert law to interpolate unknown sample concentrations.
4. Plant Tissue Culture Media Formulation & Explant Culture:
   Prepared autoclaved MS media with designated growth regulators; performed strict surface sterilization of botanical explants under laminar airflow to observe cellular totipotency.

============================================================
WORKSHOPS, CERTIFICATIONS & ACADEMIC PARTICIPATION
============================================================
• Hands-on Workshop: Molecular Biology Protocols & PCR Fundamentals — JECRC University
• Good Laboratory Practice (GLP) & Chemical Safety Orientation — Department of Biotechnology
• Participant: National Science Day Academic Symposium — Faculty of Life Sciences
• Academic Commendation for Coursework Excellence in Biotechnology Foundations
`;

  const coverLetterText = `NIKITA SINGHAL
Department of Biotechnology, JECRC University
Jaipur, Rajasthan, India
Email: Nikita.26bbin0189@jecrcu.edu.in
GitHub: https://github.com/nikitasinghal2512
Portfolio: https://nikitasinghal2512.github.io/Nikita-Portfolio/

Date: November 2026

To:
The Principal Investigator / Selection Committee / Laboratory Director
Department of Biotechnology & Life Sciences
Research Traineeship & Laboratory Internship Program

Subject: Application for Undergraduate Research Traineeship / Laboratory Assistantship in Biotechnology & Molecular Life Sciences

Dear Principal Investigator / Selection Committee Members,

I am writing to express my enthusiastic interest in joining your laboratory as an Undergraduate Research Trainee / Biotechnology Intern. Currently pursuing my Bachelor of Science (Honours) in Biotechnology at JECRC University, Jaipur, I have focused my academic studies on understanding the molecular mechanisms that govern living systems, with a dedicated interest in recombinant DNA technology, microbial genetics, and bioanalytical sciences. Having followed your laboratory’s research initiatives, I am deeply motivated to contribute my disciplined wet-lab execution and genuine scientific curiosity to your ongoing investigations.

Throughout my undergraduate coursework, I have coupled conceptual knowledge with diligent hands-on wet-lab practicals. Within our university laboratories, I have developed verified competencies across foundational molecular and microbiological protocols, including genomic DNA extraction, agarose gel electrophoresis, UV-Vis spectrophotometric biomolecule quantification, and aseptic microbial streak isolation under laminar airflow. Furthermore, my laboratory practicals in plant tissue culture—encompassing Murashige & Skoog (MS) media formulation and botanical explant sterilization—have instilled in me an uncompromising commitment to sterile technique, Good Laboratory Practice (GLP), and meticulous lab documentation.

In addition to bench experimentation, I actively engage with computational life-science resources. I routinely navigate in silico biological databases including NCBI GenBank, BLAST (blastn/blastp), UniProt, and PubMed to contextualize experimental findings within current literature. I approach laboratory inquiries with analytical curiosity, patience, and a strong sense of responsibility. Whether preparing complex stoichiometric buffers, calibrating precision analytical instruments, or analyzing optical densities, I bring reliability, high respect for lab safety, and adaptability.

An opportunity to train under your mentorship would offer an exceptional environment to deepen my investigative skills while actively assisting with your laboratory's objectives. I am prepared to dedicate the focused effort, curiosity, and attention to detail necessary to be an asset to your research team.

Thank you very much for your time, consideration, and leadership in life sciences research. I welcome the opportunity to discuss my academic background and how I can support your laboratory's current and future projects.

Sincerely,

Nikita Singhal
B.Sc. (Hons.) Biotechnology Student
Department of Biotechnology, JECRC University, Jaipur
Email: Nikita.26bbin0189@jecrcu.edu.in
`;

  const handleCopy = () => {
    const textToCopy = activeTab === "resume" ? resumeText : coverLetterText;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownload = () => {
    const textToDownload = activeTab === "resume" ? resumeText : coverLetterText;
    const filename =
      activeTab === "resume"
        ? "Nikita_Singhal_Academic_Resume.txt"
        : "Nikita_Singhal_Cover_Letter.txt";
    const blob = new Blob([textToDownload], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn print-only-modal">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-2xl text-[var(--text-primary)] overflow-hidden print-document">
        
        {/* Top Control Bar — Hidden in Print */}
        <div className="no-print p-4 sm:p-6 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md shrink-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Document Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
            <button
              onClick={() => setActiveTab("resume")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all duration-200 ${
                activeTab === "resume"
                  ? "bg-[var(--bg-surface)] text-[var(--gold-hover)] shadow-sm font-semibold border border-[var(--border-subtle)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Academic Resume / CV</span>
            </button>

            <button
              onClick={() => setActiveTab("cover-letter")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all duration-200 ${
                activeTab === "cover-letter"
                  ? "bg-[var(--bg-surface)] text-[var(--gold-hover)] shadow-sm font-semibold border border-[var(--border-subtle)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Cover Letter</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center flex-wrap gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              iconPosition="left"
              title="Copy plain text to clipboard"
            >
              {copied ? "Copied!" : "Copy Text"}
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleDownload}
              icon={<Download className="w-3.5 h-3.5" />}
              iconPosition="left"
              title="Download text document"
            >
              Download .TXT
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={handlePrint}
              icon={<Printer className="w-3.5 h-3.5" />}
              iconPosition="left"
              title="Print or save as PDF"
            >
              Print / Save PDF
            </Button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors ml-1"
              aria-label="Close Modal"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Content Viewport */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 select-text">
          
          {/* ============================================================== */}
          {/* TAB 1: ACADEMIC RESUME / CURRICULUM VITAE                     */}
          {/* ============================================================== */}
          {activeTab === "resume" && (
            <div className="space-y-8 text-left text-sm leading-relaxed max-w-3xl mx-auto">
              
              {/* Header / Identity */}
              <div className="pb-6 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h1 className="font-editorial text-3xl sm:text-4xl font-normal text-[var(--text-primary)] tracking-tight">
                    Nikita Singhal
                  </h1>
                  <p className="text-sm font-mono text-[var(--gold-hover)] font-medium mt-1">
                    B.Sc. (Hons.) Biotechnology Undergraduate Scholar
                  </p>
                  <p className="text-xs font-sans text-[var(--text-muted)] mt-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0" />
                    <span>Department of Biotechnology • JECRC University, Jaipur, Rajasthan, India</span>
                  </p>
                </div>

                <div className="text-xs font-mono space-y-1.5 text-[var(--text-secondary)] bg-[var(--bg-subtle)] p-3.5 rounded-xl border border-[var(--border-subtle)] shrink-0">
                  <p className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0" />
                    <span className="select-all font-medium text-[var(--text-primary)]">Nikita.26bbin0189@jecrcu.edu.in</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0" />
                    <a
                      href="https://nikitasinghal2512.github.io/Nikita-Portfolio/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-[var(--text-secondary)]"
                    >
                      nikitasinghal2512.github.io
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0" />
                    <a
                      href="https://github.com/nikitasinghal2512"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-[var(--text-secondary)]"
                    >
                      github.com/nikitasinghal2512
                    </a>
                  </p>
                </div>
              </div>

              {/* Profile & Academic Objective */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--gold-hover)] font-semibold mb-2.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold-hover)]" />
                  <span>Academic Profile & Research Objective</span>
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-light bg-[var(--bg-subtle)]/60 p-4 rounded-xl border border-[var(--border-subtle)]">
                  Dedicated undergraduate scholar pursuing a Bachelor of Science (Honours) in Biotechnology at JECRC University, Jaipur. Combining rigorous theoretical training in molecular genetics, cell biology, and biochemistry with hands-on wet-lab execution in nucleic acid isolation, aseptic microbiology, and spectrophotometry. Actively seeking undergraduate research traineeships and laboratory internships to contribute disciplined laboratory execution, bioinformatic database literacy, and genuine scientific curiosity.
                </p>
              </div>

              {/* Higher Education */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--gold-hover)] font-semibold mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[var(--gold-hover)]" />
                  <span>Higher Education</span>
                </h2>

                <div className="p-4 sm:p-5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      Bachelor of Science (Honours) in Biotechnology
                    </h3>
                    <span className="text-xs font-mono text-[var(--gold-hover)] font-medium">
                      2026 – Present • Ongoing
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Department of Biotechnology, Faculty of Life Sciences • JECRC University, Jaipur, Rajasthan, India
                  </p>
                  <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed pt-1">
                    <strong className="text-[var(--text-primary)] font-medium">Curricular Focus:</strong> Molecular Biology, Recombinant DNA Technology, Biochemistry, Cell Biology, Classical & Molecular Genetics, General & Applied Microbiology, Plant Biotechnology, Bioanalytical Instrumentation, Biostatistics & Bioinformatics.
                  </p>
                </div>
              </div>

              {/* Technical Laboratory Competencies */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--gold-hover)] font-semibold mb-3 flex items-center gap-2">
                  <Dna className="w-4 h-4 text-[var(--gold-hover)]" />
                  <span>Technical & Laboratory Competencies</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 space-y-1.5">
                    <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                      <Microscope className="w-3.5 h-3.5 text-[var(--gold-hover)]" />
                      Molecular Biology
                    </span>
                    <p className="text-[var(--text-secondary)] font-light leading-relaxed">
                      Agarose Gel Electrophoresis, Genomic DNA Isolation protocols, Alcohol Precipitation, Buffer Formulation (TAE/TBE), Primer Annealing & PCR Principles, Spectrophotometric Nucleic Acid Purity Estimation (A260/A280).
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 space-y-1.5">
                    <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--gold-hover)]" />
                      Microbiology & Sterility
                    </span>
                    <p className="text-[var(--text-secondary)] font-light leading-relaxed">
                      Laminar Airflow (LAF) Operation, Aseptic Quadrant Streak Plating, Serial Dilutions, Microbial Media Preparation, Autoclave Sterilization, Differential Gram Staining, Brightfield Microscopy (1000x Oil Immersion).
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 space-y-1.5">
                    <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--gold-hover)]" />
                      Biochemistry & Instrumentation
                    </span>
                    <p className="text-[var(--text-secondary)] font-light leading-relaxed">
                      UV-Vis Spectrophotometry, Protein Concentration Determination (Beer-Lambert Standard Curves), Benchtop Centrifugation, pH Metry, Analytical Chemical Weighing, Stoichiometric Solutions.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 space-y-1.5">
                    <span className="font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-[var(--gold-hover)]" />
                      Bioinformatics & In Silico Tools
                    </span>
                    <p className="text-[var(--text-secondary)] font-light leading-relaxed">
                      NCBI GenBank, BLAST (blastn/blastp), UniProt Sequence Retrieval, PubMed Literature Curation, Excel Bio-statistical Analysis, Plant Tissue Culture (MS media formulation & explant sterilization).
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Laboratory Practicals */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--gold-hover)] font-semibold mb-3 flex items-center gap-2">
                  <Microscope className="w-4 h-4 text-[var(--gold-hover)]" />
                  <span>Academic Laboratory Practicals Completed</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/30">
                    <p className="font-semibold text-[var(--text-primary)]">Genomic DNA Isolation & Agarose Electrophoresis</p>
                    <p className="text-[var(--text-secondary)] mt-1 font-light leading-relaxed">
                      Extracted cellular genomic DNA using protocol-guided lysis and alcohol precipitation; resolved and confirmed intact macromolecular bands on 0.8% agarose gel under UV transillumination.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/30">
                    <p className="font-semibold text-[var(--text-primary)]">Differential Gram Staining & Cytological Profiling</p>
                    <p className="text-[var(--text-secondary)] mt-1 font-light leading-relaxed">
                      Prepared heat-fixed bacterial smears; executed primary crystal violet, iodine mordant, decolorization, and safranin counterstain to characterize cell wall structures under 1000x oil immersion.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/30">
                    <p className="font-semibold text-[var(--text-primary)]">Spectrophotometric Biomolecule Calibration</p>
                    <p className="text-[var(--text-secondary)] mt-1 font-light leading-relaxed">
                      Formulated standard calibration dilutions of reference proteins; verified optical absorbance linearity according to the Beer-Lambert law to interpolate unknown sample concentrations.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/30">
                    <p className="font-semibold text-[var(--text-primary)]">Plant Tissue Culture Media Formulation</p>
                    <p className="text-[var(--text-secondary)] mt-1 font-light leading-relaxed">
                      Prepared autoclaved MS media with designated growth regulators; performed strict surface sterilization of botanical explants under laminar airflow to observe cellular totipotency.
                    </p>
                  </div>
                </div>
              </div>

              {/* Workshops & Academic Honors */}
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--gold-hover)] font-semibold mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[var(--gold-hover)]" />
                  <span>Workshops & Academic Participation</span>
                </h2>

                <ul className="space-y-2 text-xs text-[var(--text-secondary)] font-light">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0 mt-0.5" />
                    <span><strong>Hands-on Workshop:</strong> Molecular Biology Protocols & PCR Fundamentals — JECRC University.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0 mt-0.5" />
                    <span><strong>Good Laboratory Practice (GLP):</strong> Comprehensive chemical safety, autoclave handling, and biological waste disposal orientation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--gold-hover)] shrink-0 mt-0.5" />
                    <span><strong>Academic Symposium:</strong> Participant in National Science Day Academic Exhibition — Faculty of Life Sciences.</span>
                  </li>
                </ul>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: ACADEMIC & RESEARCH COVER LETTER                       */}
          {/* ============================================================== */}
          {activeTab === "cover-letter" && (
            <div className="space-y-6 text-left text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto font-sans font-light text-[var(--text-secondary)]">
              
              {/* Formal Letterhead */}
              <div className="pb-6 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h1 className="font-editorial text-2xl sm:text-3xl font-normal text-[var(--text-primary)] tracking-tight">
                    Nikita Singhal
                  </h1>
                  <p className="text-xs font-mono text-[var(--gold-hover)] font-medium mt-1">
                    B.Sc. (Hons.) Biotechnology Undergraduate
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Department of Biotechnology, JECRC University, Jaipur, Rajasthan, India
                  </p>
                </div>

                <div className="text-xs font-mono space-y-1 text-[var(--text-muted)] bg-[var(--bg-subtle)] p-3 rounded-xl border border-[var(--border-subtle)] shrink-0">
                  <p className="text-[var(--text-primary)] font-medium">Nikita.26bbin0189@jecrcu.edu.in</p>
                  <p>https://nikitasinghal2512.github.io/Nikita-Portfolio/</p>
                  <p className="text-[var(--gold-hover)]">Academic Year 2026–2027</p>
                </div>
              </div>

              {/* Recipient Block */}
              <div className="space-y-1 text-xs font-mono text-[var(--text-muted)] bg-[var(--bg-subtle)]/40 p-4 rounded-xl border border-[var(--border-subtle)]">
                <p className="text-[var(--text-primary)] font-medium">To: The Selection Committee / Principal Investigator / Research Laboratory Director</p>
                <p>Department of Biotechnology & Life Sciences Research</p>
                <p>Academic & Industrial Research Traineeship Program</p>
                <p className="pt-2 text-[var(--gold-hover)] font-medium">
                  Subject: Application for Undergraduate Research Traineeship / Laboratory Internship in Biotechnology & Molecular Life Sciences
                </p>
              </div>

              {/* Salutation */}
              <div className="pt-2">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Dear Principal Investigator / Selection Committee Members,
                </p>
              </div>

              {/* Paragraph 1: Introduction */}
              <p>
                I am writing to express my enthusiastic interest in joining your laboratory as an Undergraduate Research Trainee / Biotechnology Intern. Currently pursuing my Bachelor of Science (Honours) in Biotechnology at JECRC University, Jaipur, I have focused my academic studies on understanding the molecular mechanisms that govern living systems, with a dedicated interest in recombinant DNA technology, microbial genetics, and bioanalytical sciences. Having followed your laboratory’s research initiatives, I am deeply motivated to contribute my disciplined wet-lab execution and genuine scientific curiosity to your ongoing investigations.
              </p>

              {/* Paragraph 2: Wet-lab competencies */}
              <p>
                Throughout my undergraduate coursework, I have coupled conceptual knowledge with diligent hands-on wet-lab practicals. Within our university laboratories, I have developed verified competencies across foundational molecular and microbiological protocols, including genomic DNA extraction, agarose gel electrophoresis, UV-Vis spectrophotometric biomolecule quantification, and aseptic microbial streak isolation under laminar airflow. Furthermore, my laboratory practicals in plant tissue culture—encompassing Murashige & Skoog (MS) media formulation and botanical explant sterilization—have instilled in me an uncompromising commitment to sterile technique, Good Laboratory Practice (GLP), and meticulous lab documentation.
              </p>

              {/* Paragraph 3: Computational & Mindset */}
              <p>
                In addition to bench experimentation, I actively engage with computational life-science resources. I routinely navigate in silico biological databases including NCBI GenBank, BLAST (blastn/blastp), UniProt, and PubMed to contextualize experimental findings within current literature. I approach laboratory inquiries with analytical curiosity, patience, and a strong sense of responsibility. Whether preparing complex stoichiometric buffers, calibrating precision analytical instruments, or analyzing optical densities, I bring reliability, high respect for lab safety, and adaptability.
              </p>

              {/* Paragraph 4: Conclusion */}
              <p>
                An opportunity to train under your mentorship would offer an exceptional environment to deepen my investigative skills while actively assisting with your laboratory's objectives. I am prepared to dedicate the focused effort, curiosity, and attention to detail necessary to be an asset to your research team.
              </p>

              <p>
                Thank you very much for your time, consideration, and leadership in life sciences research. I welcome the opportunity to discuss my academic background and how I can support your laboratory's current and future projects.
              </p>

              {/* Formal Sign-off */}
              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-1">
                <p className="text-xs font-mono text-[var(--text-muted)]">Sincerely,</p>
                <p className="font-editorial text-2xl font-normal text-[var(--text-primary)]">Nikita Singhal</p>
                <p className="text-xs font-mono text-[var(--gold-hover)]">
                  B.Sc. (Hons.) Biotechnology Student • JECRC University, Jaipur
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Contact: <span className="text-[var(--text-primary)] select-all">Nikita.26bbin0189@jecrcu.edu.in</span>
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Modal Bottom Footer — Hidden in Print */}
        <div className="no-print p-4 sm:p-5 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md flex items-center justify-between text-xs font-mono text-[var(--text-muted)] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span>Verified Academic Document • Department of Biotechnology, JECRC University</span>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={onClose}
          >
            Close
          </Button>
        </div>

      </div>
    </div>
  );
}
