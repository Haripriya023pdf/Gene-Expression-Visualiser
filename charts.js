/**
 * Gene Expression Visualizer - SVG Charting Engine
 * 
 * High-fidelity, reactive SVG-based data visualizations built from scratch.
 * Includes:
 *   1. Volcano Plot (Log2FC vs -Log10 P-value) with dynamic threshold overlays.
 *   2. Heatmap (Genes vs Samples) with Row Z-score normalization.
 *   3. Expression Profile Bar Chart with standard error (SEM) bars and sample jitter points.
 */

// Helper to create SVG elements with correct namespace
function createSVGElement(tag) {
  return document.createElementNS("http://www.w3.org/2000/svg", tag);
}

// Color palettes for visualizations
const PALETTES = {
  viridis: {
    low: "#440154",
    mid: "#21918c",
    high: "#fde725",
    textLow: "#ffffff",
    textHigh: "#000000",
    gradient: "linear-gradient(to right, #440154, #21918c, #fde725)"
  },
  coolwarm: {
    low: "#3b4cc0",
    mid: "#1e2230",
    high: "#b40426",
    textLow: "#ffffff",
    textHigh: "#ffffff",
    gradient: "linear-gradient(to right, #3b4cc0, #1e2230, #b40426)"
  },
  redgreen: {
    low: "#10b981", // Emerald Green for low (for z-scores, sometimes green is down, red is up)
    mid: "#1e2230",
    high: "#ef4444", // Crimson Red
    textLow: "#ffffff",
    textHigh: "#ffffff",
    gradient: "linear-gradient(to right, #10b981, #1e2230, #ef4444)"
  },
  magma: {
    low: "#000004",
    mid: "#b63679",
    high: "#fcfdbf",
    textLow: "#ffffff",
    textHigh: "#000000",
    gradient: "linear-gradient(to right, #000004, #b63679, #fcfdbf)"
  }
};

/**
 * VOLCANO PLOT VISUALIZATION
 */
function drawVolcanoPlot(containerId, genes, fcThreshold, pThreshold, selectedGeneSymbol, searchGeneSymbol, onGeneSelect) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = ""; // Clear existing

  const width = container.clientWidth || 500;
  const height = container.clientHeight || 450;
  const padding = { top: 30, right: 30, bottom: 50, left: 60 };

  // Calculate -log10 p-value for all genes
  const data = genes.map(g => ({
    ...g,
    log10P: -Math.log10(g.pValue),
  }));

  // Find min/max values for scaling
  let minFC = Math.min(...data.map(g => g.log2FC));
  let maxFC = Math.max(...data.map(g => g.log2FC));
  let maxLogP = Math.max(...data.map(g => g.log10P));

  // Add symmetrical padding to X axis
  const extremeFC = Math.max(Math.abs(minFC), Math.abs(maxFC), 1.0);
  const xMin = -extremeFC - 0.5;
  const xMax = extremeFC + 0.5;
  
  const yMin = 0;
  const yMax = maxLogP + 1.0;

  // Linear scaling functions
  const xScale = (val) => padding.left + ((val - xMin) / (xMax - xMin)) * (width - padding.left - padding.right);
  const yScale = (val) => height - padding.bottom - ((val - yMin) / (yMax - yMin)) * (height - padding.top - padding.bottom);

  // Create SVG
  const svg = createSVGElement("svg");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.style.overflow = "visible";

  // Create filter for glowing effects
  const defs = createSVGElement("defs");
  const filter = createSVGElement("filter");
  filter.setAttribute("id", "glow");
  filter.innerHTML = `
    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
    <feMerge>
      <feMergeNode in="coloredBlur"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  `;
  defs.appendChild(filter);
  svg.appendChild(defs);

  // 1. DRAW GRID LINES & AXES
  const gridGroup = createSVGElement("g");
  gridGroup.setAttribute("class", "grid");
  
  // Horizontal grid lines
  const yTicksCount = 6;
  for (let i = 0; i <= yTicksCount; i++) {
    const yVal = (yMax / yTicksCount) * i;
    const yPos = yScale(yVal);
    
    // Grid line
    const line = createSVGElement("line");
    line.setAttribute("x1", padding.left);
    line.setAttribute("y1", yPos);
    line.setAttribute("x2", width - padding.right);
    line.setAttribute("y2", yPos);
    line.setAttribute("stroke", "#1e293b");
    line.setAttribute("stroke-width", "1");
    if (i === 0) line.setAttribute("stroke-width", "2"); // baseline
    gridGroup.appendChild(line);

    // Y Axis Label Tick
    const label = createSVGElement("text");
    label.setAttribute("x", padding.left - 12);
    label.setAttribute("y", yPos + 4);
    label.setAttribute("text-anchor", "end");
    label.setAttribute("fill", "#94a3b8");
    label.setAttribute("font-size", "11px");
    label.textContent = yVal.toFixed(1);
    gridGroup.appendChild(label);
  }

  // Vertical grid lines
  const xTicksCount = 8;
  for (let i = 0; i <= xTicksCount; i++) {
    const xVal = xMin + ((xMax - xMin) / xTicksCount) * i;
    const xPos = xScale(xVal);
    
    const line = createSVGElement("line");
    line.setAttribute("x1", xPos);
    line.setAttribute("y1", padding.top);
    line.setAttribute("x2", xPos);
    line.setAttribute("y2", height - padding.bottom);
    line.setAttribute("stroke", "#1e293b");
    line.setAttribute("stroke-width", "1");
    if (Math.abs(xVal) < 0.05) line.setAttribute("stroke-width", "1.5"); // Center line (no change)
    gridGroup.appendChild(line);

    const label = createSVGElement("text");
    label.setAttribute("x", xPos);
    label.setAttribute("y", height - padding.bottom + 18);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("fill", "#94a3b8");
    label.setAttribute("font-size", "11px");
    label.textContent = xVal.toFixed(1);
    gridGroup.appendChild(label);
  }
  svg.appendChild(gridGroup);

  // 2. DRAW AXIS LABELS
  const xAxisLabel = createSVGElement("text");
  xAxisLabel.setAttribute("x", padding.left + (width - padding.left - padding.right) / 2);
  xAxisLabel.setAttribute("y", height - 12);
  xAxisLabel.setAttribute("text-anchor", "middle");
  xAxisLabel.setAttribute("fill", "#e2e8f0");
  xAxisLabel.setAttribute("font-size", "13px");
  xAxisLabel.setAttribute("font-weight", "600");
  xAxisLabel.textContent = "Log₂ Fold Change (Fold Difference)";
  svg.appendChild(xAxisLabel);

  const yAxisLabel = createSVGElement("text");
  yAxisLabel.setAttribute("transform", "rotate(-90)");
  yAxisLabel.setAttribute("x", -(padding.top + (height - padding.top - padding.bottom) / 2));
  yAxisLabel.setAttribute("y", 20);
  yAxisLabel.setAttribute("text-anchor", "middle");
  yAxisLabel.setAttribute("fill", "#e2e8f0");
  yAxisLabel.setAttribute("font-size", "13px");
  yAxisLabel.setAttribute("font-weight", "600");
  yAxisLabel.textContent = "-Log₁₀ P-value (Statistical Significance)";
  svg.appendChild(yAxisLabel);

  // 3. DRAW DYNAMIC THRESHOLD SHADOW REGIONS AND LINES
  const thresholdsGroup = createSVGElement("g");
  thresholdsGroup.setAttribute("class", "thresholds");

  const fcPosLeft = xScale(-fcThreshold);
  const fcPosRight = xScale(fcThreshold);
  const pValConverted = -Math.log10(pThreshold);
  const pPos = yScale(pValConverted);

  // Draw Upregulated significance region (top right)
  const upRegRegion = createSVGElement("rect");
  upRegRegion.setAttribute("x", fcPosRight);
  upRegRegion.setAttribute("y", padding.top);
  upRegRegion.setAttribute("width", width - padding.right - fcPosRight);
  upRegRegion.setAttribute("height", pPos - padding.top);
  upRegRegion.setAttribute("fill", "#10b981");
  upRegRegion.setAttribute("fill-opacity", "0.03");
  thresholdsGroup.appendChild(upRegRegion);

  // Draw Downregulated significance region (top left)
  const downRegRegion = createSVGElement("rect");
  downRegRegion.setAttribute("x", padding.left);
  downRegRegion.setAttribute("y", padding.top);
  downRegRegion.setAttribute("width", fcPosLeft - padding.left);
  downRegRegion.setAttribute("height", pPos - padding.top);
  downRegRegion.setAttribute("fill", "#ef4444");
  downRegRegion.setAttribute("fill-opacity", "0.03");
  thresholdsGroup.appendChild(downRegRegion);

  // Horizontal P-value threshold dashed line
  const pLine = createSVGElement("line");
  pLine.setAttribute("x1", padding.left);
  pLine.setAttribute("y1", pPos);
  pLine.setAttribute("x2", width - padding.right);
  pLine.setAttribute("y2", pPos);
  pLine.setAttribute("stroke", "#c084fc"); // Purple dashed line
  pLine.setAttribute("stroke-dasharray", "4,4");
  pLine.setAttribute("stroke-width", "1.5");
  pLine.style.cursor = "row-resize";
  thresholdsGroup.appendChild(pLine);

  // Left fold change threshold dashed line
  const fcLeftLine = createSVGElement("line");
  fcLeftLine.setAttribute("x1", fcPosLeft);
  fcLeftLine.setAttribute("y1", padding.top);
  fcLeftLine.setAttribute("x2", fcPosLeft);
  fcLeftLine.setAttribute("y2", height - padding.bottom);
  fcLeftLine.setAttribute("stroke", "#c084fc");
  fcLeftLine.setAttribute("stroke-dasharray", "4,4");
  fcLeftLine.setAttribute("stroke-width", "1.5");
  fcLeftLine.style.cursor = "col-resize";
  thresholdsGroup.appendChild(fcLeftLine);

  // Right fold change threshold dashed line
  const fcRightLine = createSVGElement("line");
  fcRightLine.setAttribute("x1", fcPosRight);
  fcRightLine.setAttribute("y1", padding.top);
  fcRightLine.setAttribute("x2", fcPosRight);
  fcRightLine.setAttribute("y2", height - padding.bottom);
  fcRightLine.setAttribute("stroke", "#c084fc");
  fcRightLine.setAttribute("stroke-dasharray", "4,4");
  fcRightLine.setAttribute("stroke-width", "1.5");
  fcRightLine.style.cursor = "col-resize";
  thresholdsGroup.appendChild(fcRightLine);

  svg.appendChild(thresholdsGroup);

  // 4. DRAW GENE DOTS
  const dotsGroup = createSVGElement("g");
  dotsGroup.setAttribute("class", "dots");

  data.forEach((gene) => {
    const x = xScale(gene.log2FC);
    const y = yScale(gene.log10P);

    // Determine regulation status based on thresholds
    let status = "ns"; // non-significant
    let color = "#64748b"; // muted slate
    let radius = 6;
    let opacity = 0.65;

    if (gene.log10P >= pValConverted) {
      if (gene.log2FC >= fcThreshold) {
        status = "up";
        color = "#10b981"; // Upregulated = Emerald Green
        radius = 8;
        opacity = 0.9;
      } else if (gene.log2FC <= -fcThreshold) {
        status = "down";
        color = "#ef4444"; // Downregulated = Crimson Red
        radius = 8;
        opacity = 0.9;
      }
    }

    const isSelected = selectedGeneSymbol && gene.symbol.toUpperCase() === selectedGeneSymbol.toUpperCase();
    const isSearched = searchGeneSymbol && gene.symbol.toUpperCase().includes(searchGeneSymbol.toUpperCase());

    if (isSelected) {
      radius = 12;
      opacity = 1.0;
    } else if (isSearched) {
      radius = 10;
      opacity = 1.0;
    }

    // Outer highlight circle for selected or searched genes
    if (isSelected || isSearched) {
      const ring = createSVGElement("circle");
      ring.setAttribute("cx", x);
      ring.setAttribute("cy", y);
      ring.setAttribute("r", radius + 5);
      ring.setAttribute("fill", "none");
      ring.setAttribute("stroke", isSelected ? "#38bdf8" : "#a855f7"); // Cyano-blue for selected, violet for searched
      ring.setAttribute("stroke-width", "2");
      ring.setAttribute("filter", "url(#glow)");
      
      if (isSelected) {
        // Pulse animation effect
        const anim = document.createElementNS("http://www.w3.org/2000/svg", "animate");
        anim.setAttribute("attributeName", "r");
        anim.setAttribute("values", `${radius + 3};${radius + 8};${radius + 3}`);
        anim.setAttribute("dur", "2s");
        anim.setAttribute("repeatCount", "indefinite");
        ring.appendChild(anim);
      }
      dotsGroup.appendChild(ring);
    }

    // The actual gene dot
    const dot = createSVGElement("circle");
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", y);
    dot.setAttribute("r", radius);
    dot.setAttribute("fill", color);
    dot.setAttribute("fill-opacity", opacity);
    dot.setAttribute("stroke", isSelected ? "#ffffff" : "#0f172a");
    dot.setAttribute("stroke-width", isSelected ? "2" : "1");
    dot.style.cursor = "pointer";
    dot.style.transition = "all 0.15s ease";

    // Attach custom properties for event handling
    dot.addEventListener("mouseover", (e) => {
      dot.setAttribute("r", radius + 3);
      dot.setAttribute("fill-opacity", "1.0");
      showTooltip(e, gene, status);
    });

    dot.addEventListener("mouseout", () => {
      dot.setAttribute("r", radius);
      dot.setAttribute("fill-opacity", opacity);
      hideTooltip();
    });

    dot.addEventListener("click", () => {
      if (onGeneSelect) onGeneSelect(gene);
    });

    dotsGroup.appendChild(dot);

    // Label highly significant/important genes directly on the plot
    if ((Math.abs(gene.log2FC) > 2.5 && gene.log10P > 3) || isSelected || isSearched) {
      const label = createSVGElement("text");
      label.setAttribute("x", x);
      label.setAttribute("y", y - radius - 5);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("fill", isSelected ? "#38bdf8" : "#f1f5f9");
      label.setAttribute("font-size", isSelected ? "11px" : "9px");
      label.setAttribute("font-weight", isSelected ? "700" : "600");
      label.style.pointerEvents = "none";
      label.style.textShadow = "0px 1px 3px rgba(0,0,0,0.9)";
      label.textContent = gene.symbol;
      dotsGroup.appendChild(label);
    }
  });

  svg.appendChild(dotsGroup);
  container.appendChild(svg);
}

/**
 * HEATMAP VISUALIZATION
 */
function drawHeatmap(containerId, genes, samples, selectedGeneSymbol, colorScaleName, onGeneSelect) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = ""; // Clear

  const width = container.clientWidth || 500;
  const height = container.clientHeight || 500;
  
  // High fidelity margins for heatmap labels
  const padding = { top: 40, right: 30, bottom: 80, left: 90 };

  const cellWidth = (width - padding.left - padding.right) / samples.length;
  const cellHeight = (height - padding.top - padding.bottom) / genes.length;

  const svg = createSVGElement("svg");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  // Fetch color palette
  const palette = PALETTES[colorScaleName] || PALETTES.coolwarm;

  // Let's perform row Z-score normalization for accurate biological representation!
  // Formula: Z = (x - mean) / stdDev
  const heatmapData = genes.map(gene => {
    const values = samples.map(s => gene.samples[s] || 0);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const sqDiffs = values.map(v => Math.pow(v - mean, 2));
    const variance = sqDiffs.reduce((a, b) => a + b, 0) / values.length;
    const stdDev = Math.sqrt(variance) || 1.0; // avoid division by zero

    const zScores = {};
    samples.forEach(s => {
      zScores[s] = (gene.samples[s] - mean) / stdDev;
    });

    return {
      ...gene,
      mean,
      stdDev,
      zScores
    };
  });

  // Color mapping function based on Z-score capped at [-2.0, +2.0] for optimal visual range
  function getHeatmapColor(zScore) {
    const minZ = -2.0;
    const maxZ = 2.0;
    
    // Clamp Z between -2 and 2
    const clampedZ = Math.max(minZ, Math.min(maxZ, zScore));
    
    // Normalize to [0, 1]
    const ratio = (clampedZ - minZ) / (maxZ - minZ);

    // Interpolate color hex
    return interpolateColor(palette.low, palette.mid, palette.high, ratio);
  }

  // Draw Grid Cells
  const gridGroup = createSVGElement("g");
  
  heatmapData.forEach((gene, rIndex) => {
    const isSelected = selectedGeneSymbol && gene.symbol.toUpperCase() === selectedGeneSymbol.toUpperCase();

    // 1. Draw Gene Row Label
    const rowLabel = createSVGElement("text");
    rowLabel.setAttribute("x", padding.left - 10);
    rowLabel.setAttribute("y", padding.top + rIndex * cellHeight + cellHeight / 2 + 4);
    rowLabel.setAttribute("text-anchor", "end");
    rowLabel.setAttribute("fill", isSelected ? "#38bdf8" : "#94a3b8");
    rowLabel.setAttribute("font-size", "11px");
    rowLabel.setAttribute("font-weight", isSelected ? "700" : "600");
    rowLabel.style.cursor = "pointer";
    rowLabel.textContent = gene.symbol;
    rowLabel.addEventListener("click", () => {
      if (onGeneSelect) onGeneSelect(gene);
    });
    gridGroup.appendChild(rowLabel);

    // Draw row selection overlay box
    if (isSelected) {
      const selectBox = createSVGElement("rect");
      selectBox.setAttribute("x", padding.left - 85);
      selectBox.setAttribute("y", padding.top + rIndex * cellHeight);
      selectBox.setAttribute("width", width - padding.right - padding.left + 80);
      selectBox.setAttribute("height", cellHeight);
      selectBox.setAttribute("fill", "#38bdf8");
      selectBox.setAttribute("fill-opacity", "0.06");
      selectBox.setAttribute("stroke", "#38bdf8");
      selectBox.setAttribute("stroke-width", "1");
      selectBox.style.pointerEvents = "none";
      gridGroup.appendChild(selectBox);
    }

    // 2. Draw Sample Cells
    samples.forEach((sample, cIndex) => {
      const x = padding.left + cIndex * cellWidth;
      const y = padding.top + rIndex * cellHeight;
      const val = gene.samples[sample];
      const z = gene.zScores[sample];

      const rect = createSVGElement("rect");
      rect.setAttribute("x", x);
      rect.setAttribute("y", y);
      rect.setAttribute("width", cellWidth - 1.5); // fine gap
      rect.setAttribute("height", cellHeight - 1.5);
      rect.setAttribute("fill", getHeatmapColor(z));
      rect.setAttribute("stroke", isSelected ? "#ffffff" : "transparent");
      rect.setAttribute("stroke-width", "1");
      rect.style.cursor = "pointer";
      rect.style.transition = "all 0.1s ease";

      rect.addEventListener("mouseover", (e) => {
        rect.setAttribute("stroke", "#ffffff");
        rect.setAttribute("stroke-width", "2");
        
        // Custom heatmap cell tooltip
        showHeatmapTooltip(e, gene.symbol, sample, val, z);
      });

      rect.addEventListener("mouseout", () => {
        rect.setAttribute("stroke", isSelected ? "#ffffff" : "transparent");
        rect.setAttribute("stroke-width", "1");
        hideTooltip();
      });

      rect.addEventListener("click", () => {
        if (onGeneSelect) onGeneSelect(gene);
      });

      gridGroup.appendChild(rect);
    });
  });

  // 3. Draw Sample Column Labels (Rotated at -45 deg for neat fit)
  samples.forEach((sample, cIndex) => {
    const x = padding.left + cIndex * cellWidth + cellWidth / 2;
    const y = height - padding.bottom + 15;

    const colLabel = createSVGElement("text");
    colLabel.setAttribute("transform", `rotate(-45, ${x}, ${y})`);
    colLabel.setAttribute("x", x);
    colLabel.setAttribute("y", y);
    colLabel.setAttribute("text-anchor", "end");
    colLabel.setAttribute("fill", "#e2e8f0");
    colLabel.setAttribute("font-size", "11px");
    colLabel.setAttribute("font-weight", "500");
    colLabel.textContent = sample;
    gridGroup.appendChild(colLabel);
  });

  svg.appendChild(gridGroup);
  container.appendChild(svg);
}

/**
 * GENE EXPRESSION BAR CHART (WITH ERROR BARS AND JITTER POINTS)
 */
function drawGeneProfile(containerId, gene, sampleGroups) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  const width = container.clientWidth || 300;
  const height = container.clientHeight || 250;
  const padding = { top: 25, right: 20, bottom: 40, left: 50 };

  const ctrlSamples = sampleGroups.controls;
  const treatSamples = sampleGroups.treatments;

  // Extract counts
  const ctrls = ctrlSamples.map(s => gene.samples[s] || 0);
  const treats = treatSamples.map(s => gene.samples[s] || 0);

  // Calculate statistics (Mean, Standard Deviation, Standard Error)
  function getStats(array) {
    const mean = array.reduce((a, b) => a + b, 0) / array.length;
    const variance = array.map(x => Math.pow(x - mean, 2)).reduce((a, b) => a + b, 0) / array.length;
    const sd = Math.sqrt(variance);
    const sem = sd / Math.sqrt(array.length); // Standard Error of Mean
    return { mean, sd, sem };
  }

  const ctrlStats = getStats(ctrls);
  const treatStats = getStats(treats);

  // Scaling
  const maxVal = Math.max(...ctrls, ...treats) * 1.15; // pad 15% top
  const yScale = (val) => height - padding.bottom - (val / maxVal) * (height - padding.top - padding.bottom);
  
  // X Categories spacing
  const xCenterCtrl = padding.left + (width - padding.left - padding.right) * 0.3;
  const xCenterTreat = padding.left + (width - padding.left - padding.right) * 0.7;
  const barWidth = Math.min(50, (width - padding.left - padding.right) * 0.25);

  const svg = createSVGElement("svg");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

  // Create grid lines
  const gridGroup = createSVGElement("g");
  const ticks = 5;
  for (let i = 0; i <= ticks; i++) {
    const val = (maxVal / ticks) * i;
    const yPos = yScale(val);

    const line = createSVGElement("line");
    line.setAttribute("x1", padding.left);
    line.setAttribute("y1", yPos);
    line.setAttribute("x2", width - padding.right);
    line.setAttribute("y2", yPos);
    line.setAttribute("stroke", "#1e293b");
    line.setAttribute("stroke-width", "1");
    gridGroup.appendChild(line);

    const text = createSVGElement("text");
    text.setAttribute("x", padding.left - 8);
    text.setAttribute("y", yPos + 4);
    text.setAttribute("text-anchor", "end");
    text.setAttribute("fill", "#94a3b8");
    text.setAttribute("font-size", "10px");
    text.textContent = val.toFixed(1);
    gridGroup.appendChild(text);
  }
  svg.appendChild(gridGroup);

  // Draw Bars & Error Bars
  const drawGroupBar = (xCenter, stats, label, color, samplesList, values) => {
    // 1. Draw Bar
    const bar = createSVGElement("rect");
    const barHeight = yScale(0) - yScale(stats.mean);
    bar.setAttribute("x", xCenter - barWidth / 2);
    bar.setAttribute("y", yScale(stats.mean));
    bar.setAttribute("width", barWidth);
    bar.setAttribute("height", barHeight);
    bar.setAttribute("fill", color);
    bar.setAttribute("fill-opacity", "0.25");
    bar.setAttribute("stroke", color);
    bar.setAttribute("stroke-width", "2");
    bar.setAttribute("rx", "3");
    svg.appendChild(bar);

    // 2. Draw Error Bar (Mean +/- SEM)
    const yTop = yScale(stats.mean + stats.sem);
    const yBottom = yScale(stats.mean - stats.sem);

    const errLine = createSVGElement("line");
    errLine.setAttribute("x1", xCenter);
    errLine.setAttribute("y1", yTop);
    errLine.setAttribute("x2", xCenter);
    errLine.setAttribute("y2", yBottom);
    errLine.setAttribute("stroke", "#f8fafc");
    errLine.setAttribute("stroke-width", "1.5");
    svg.appendChild(errLine);

    // Error Bar Cap Top
    const capTop = createSVGElement("line");
    capTop.setAttribute("x1", xCenter - 6);
    capTop.setAttribute("y1", yTop);
    capTop.setAttribute("x2", xCenter + 6);
    capTop.setAttribute("y2", yTop);
    capTop.setAttribute("stroke", "#f8fafc");
    capTop.setAttribute("stroke-width", "1.5");
    svg.appendChild(capTop);

    // Error Bar Cap Bottom
    const capBottom = createSVGElement("line");
    capBottom.setAttribute("x1", xCenter - 6);
    capBottom.setAttribute("y1", yBottom);
    capBottom.setAttribute("x2", xCenter + 6);
    capBottom.setAttribute("y2", yBottom);
    capBottom.setAttribute("stroke", "#f8fafc");
    capBottom.setAttribute("stroke-width", "1.5");
    svg.appendChild(capBottom);

    // 3. Draw Jittered Individual Data Points (biotech standard for papers!)
    values.forEach((val, idx) => {
      // Deterministic pseudo-random jitter offset so points don't overlap perfectly
      const jitter = (Math.sin(idx * 45) * (barWidth * 0.45));
      const ptX = xCenter + jitter;
      const ptY = yScale(val);

      const dot = createSVGElement("circle");
      dot.setAttribute("cx", ptX);
      dot.setAttribute("cy", ptY);
      dot.setAttribute("r", "4.5");
      dot.setAttribute("fill", color);
      dot.setAttribute("stroke", "#ffffff");
      dot.setAttribute("stroke-width", "1");
      dot.style.cursor = "pointer";

      dot.addEventListener("mouseover", (e) => {
        dot.setAttribute("r", "6.5");
        showSimpleTooltip(e, `${samplesList[idx]}: ${val.toFixed(1)}`);
      });

      dot.addEventListener("mouseout", () => {
        dot.setAttribute("r", "4.5");
        hideTooltip();
      });

      svg.appendChild(dot);
    });

    // 4. Draw X Label
    const textLabel = createSVGElement("text");
    textLabel.setAttribute("x", xCenter);
    textLabel.setAttribute("y", height - padding.bottom + 18);
    textLabel.setAttribute("text-anchor", "middle");
    textLabel.setAttribute("fill", "#e2e8f0");
    textLabel.setAttribute("font-size", "11px");
    textLabel.setAttribute("font-weight", "600");
    textLabel.textContent = label;
    svg.appendChild(textLabel);
  };

  // Render Control Group (Blue/Slate)
  drawGroupBar(xCenterCtrl, ctrlStats, "Control", "#38bdf8", ctrlSamples, ctrls);

  // Render Treatment Group (Coral/Red/Green based on fold-change)
  const isUp = gene.log2FC > 0;
  const treatColor = isUp ? "#10b981" : "#ef4444";
  const treatLabel = gene.log2FC > 0 ? "Upregulated" : "Downregulated";
  drawGroupBar(xCenterTreat, treatStats, treatLabel, treatColor, treatSamples, treats);

  // Y-axis Label
  const yLabel = createSVGElement("text");
  yLabel.setAttribute("transform", "rotate(-90)");
  yLabel.setAttribute("x", -(padding.top + (height - padding.top - padding.bottom) / 2));
  yLabel.setAttribute("y", 15);
  yLabel.setAttribute("text-anchor", "middle");
  yLabel.setAttribute("fill", "#94a3b8");
  yLabel.setAttribute("font-size", "10px");
  yLabel.textContent = "Normalized Expression Counts";
  svg.appendChild(yLabel);

  container.appendChild(svg);
}

/**
 * COLOR INTERPOLATION UTILITY FOR Z-SCORES
 */
function interpolateColor(colorLow, colorMid, colorHigh, ratio) {
  // Parses a hex color string "#ffffff" into an RGB array
  const hexToRgb = (hex) => {
    const bigint = parseInt(hex.slice(1), 16);
    return [ (bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255 ];
  };

  // Formats RGB into a hex string
  const rgbToHex = (r, g, b) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };

  const rgbL = hexToRgb(colorLow);
  const rgbM = hexToRgb(colorMid);
  const rgbH = hexToRgb(colorHigh);

  let r, g, b;
  if (ratio < 0.5) {
    // Interpolate between Low and Mid
    const localRatio = ratio * 2;
    r = Math.round(rgbL[0] + (rgbM[0] - rgbL[0]) * localRatio);
    g = Math.round(rgbL[1] + (rgbM[1] - rgbL[1]) * localRatio);
    b = Math.round(rgbL[2] + (rgbM[2] - rgbL[2]) * localRatio);
  } else {
    // Interpolate between Mid and High
    const localRatio = (ratio - 0.5) * 2;
    r = Math.round(rgbM[0] + (rgbH[0] - rgbM[0]) * localRatio);
    g = Math.round(rgbM[1] + (rgbH[1] - rgbM[1]) * localRatio);
    b = Math.round(rgbM[2] + (rgbH[2] - rgbM[2]) * localRatio);
  }

  return rgbToHex(r, g, b);
}

/**
 * TOOLTIP DISPLAY LOGIC
 */
function showTooltip(event, gene, status) {
  let tooltip = document.getElementById("chart-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.setAttribute("id", "chart-tooltip");
    tooltip.setAttribute("class", "chart-tooltip-style");
    document.body.appendChild(tooltip);
  }

  let statusBadge = "";
  if (status === "up") {
    statusBadge = `<span class="badge up">Upregulated</span>`;
  } else if (status === "down") {
    statusBadge = `<span class="badge down">Downregulated</span>`;
  } else {
    statusBadge = `<span class="badge ns">No Significant Change</span>`;
  }

  tooltip.innerHTML = `
    <div style="font-weight: 700; font-size: 13px; margin-bottom: 4px; display: flex; justify-content: space-between; align-items: center;">
      <span>${gene.symbol}</span>
      ${statusBadge}
    </div>
    <div style="font-size: 11px; color: #94a3b8; font-style: italic; margin-bottom: 6px;">${gene.name}</div>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11px; border-top: 1px solid #1e293b; padding-top: 6px;">
      <div>Log₂ FC: <strong>${gene.log2FC > 0 ? "+" : ""}${gene.log2FC.toFixed(2)}</strong></div>
      <div>P-value: <strong>${gene.pValue.toExponential(2)}</strong></div>
    </div>
    <div style="font-size: 9px; color: #38bdf8; margin-top: 6px; text-align: right;">Click for deep profile</div>
  `;

  tooltip.style.display = "block";
  updateTooltipPosition(event, tooltip);
}

function showHeatmapTooltip(event, symbol, sample, value, zScore) {
  let tooltip = document.getElementById("chart-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.setAttribute("id", "chart-tooltip");
    tooltip.setAttribute("class", "chart-tooltip-style");
    document.body.appendChild(tooltip);
  }

  tooltip.innerHTML = `
    <div style="font-weight: 700; font-size: 13px; margin-bottom: 2px;">Gene: ${symbol}</div>
    <div style="font-size: 11px; color: #94a3b8; margin-bottom: 6px;">Sample: ${sample}</div>
    <div style="display: grid; grid-template-columns: 1fr; gap: 4px; font-size: 11px; border-top: 1px solid #1e293b; padding-top: 4px;">
      <div>Expression: <strong>${value.toFixed(1)}</strong></div>
      <div>Row Z-score: <strong>${zScore > 0 ? "+" : ""}${zScore.toFixed(2)}</strong></div>
    </div>
  `;

  tooltip.style.display = "block";
  updateTooltipPosition(event, tooltip);
}

function showSimpleTooltip(event, text) {
  let tooltip = document.getElementById("chart-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.setAttribute("id", "chart-tooltip");
    tooltip.setAttribute("class", "chart-tooltip-style");
    document.body.appendChild(tooltip);
  }

  tooltip.innerHTML = `<div style="font-size: 11px; font-weight: 600;">${text}</div>`;
  tooltip.style.display = "block";
  updateTooltipPosition(event, tooltip);
}

function updateTooltipPosition(event, tooltip) {
  const scrollX = window.pageXOffset || document.documentElement.scrollLeft;
  const scrollY = window.pageYOffset || document.documentElement.scrollTop;
  
  // Offset a bit right and down
  let x = event.clientX + scrollX + 15;
  let y = event.clientY + scrollY + 15;

  // Make sure it doesn't clip off the screen boundaries
  const tooltipWidth = tooltip.offsetWidth;
  const tooltipHeight = tooltip.offsetHeight;
  if (event.clientX + 15 + tooltipWidth > window.innerWidth) {
    x = event.clientX + scrollX - tooltipWidth - 10;
  }
  if (event.clientY + 15 + tooltipHeight > window.innerHeight) {
    y = event.clientY + scrollY - tooltipHeight - 10;
  }

  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

function hideTooltip() {
  const tooltip = document.getElementById("chart-tooltip");
  if (tooltip) {
    tooltip.style.display = "none";
  }
}
