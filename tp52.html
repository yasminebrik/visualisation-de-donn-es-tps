<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Bubble Chart Abalone</title>
<script src="https://d3js.org/d3.v7.min.js"></script>
<style>
  body {
    font-family: sans-serif;
  }
  .tooltip {
    position: absolute;
    pointer-events: none;
    background: rgba(255,255,255,0.95);
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 12px;
    display: none;
  }
</style>
</head>
<body>
<svg id="BubblePlot" width="900" height="600"></svg>

<script>
// Select SVG and set dimensions
const svgB = d3.select("#BubblePlot");
const [svgWidth, svgHeight] = [+svgB.attr("width") || 900, +svgB.attr("height") || 600];

const margins = { top: 50, right: 50, bottom: 80, left: 80 };
const innerWidth = svgWidth - margins.left - margins.right;
const innerHeight = svgHeight - margins.top - margins.bottom;

// Main group
const chartG = svgB.append("g")
  .attr("transform", `translate(${margins.left},${margins.top})`);

// Tooltip div
const tooltip = d3.select("body").append("div")
  .attr("class", "tooltip");

// Load CSV data
d3.csv("abalone.csv", d3.autoType).then(rawData => {
  const data = rawData.slice(0, 100); // Only first 100 rows

  // Scales
  const xScale = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.Length)*1.05]) // X starts at 0
    .range([0, innerWidth])
    .nice();

  const yScale = d3.scaleLinear()
    .domain(d3.extent(data, d => d.Height))
    .range([innerHeight, 0])
    .nice();

  const colorScale = d3.scaleOrdinal()
    .domain(["M", "F", "I"])
    .range(["#2ca02c", "#ff7f0e", "#1f77b4"]);

  const sizeScale = d3.scaleSqrt()
    .domain(d3.extent(data, d => d.Rings))
    .range([3, 20]);

  // Axes
  chartG.append("g")
    .attr("transform", `translate(0,${innerHeight})`)
    .call(d3.axisBottom(xScale))
    .append("text")
    .attr("x", innerWidth / 2)
    .attr("y", 50)
    .attr("fill", "#000")
    .attr("text-anchor", "middle")
    .attr("font-weight", "600")
    .text("Length");

  chartG.append("g")
    .call(d3.axisLeft(yScale))
    .append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -innerHeight / 2)
    .attr("y", -50)
    .attr("fill", "#000")
    .attr("text-anchor", "middle")
    .attr("font-weight", "600")
    .text("Height");

  // Bubbles
  chartG.selectAll("circle.bubble")
    .data(data)
    .join("circle")
    .attr("class", "bubble")
    .attr("cx", d => xScale(d.Length < 0.25 ? 0.25 : d.Length))
    .attr("cy", d => yScale(d.Height))
    .attr("r", d => sizeScale(d.Rings))
    .attr("fill", d => colorScale(d.Sex))
    .attr("stroke", "#333")
    .attr("opacity", 0.75)
    .on("mousemove", (event, d) => {
      tooltip.style("left", (event.pageX + 12) + "px")
             .style("top", (event.pageY + 12) + "px")
             .style("display", "block")
             .html(`
               <strong>Sex:</strong> ${d.Sex}<br/>
               <strong>Length:</strong> ${d.Length}<br/>
               <strong>Height:</strong> ${d.Height}<br/>
               <strong>Rings:</strong> ${d.Rings}
             `);
    })
    .on("mouseleave", () => tooltip.style("display", "none"));

  // Color legend
  const legendG = chartG.selectAll(".legend")
    .data(colorScale.domain())
    .join("g")
    .attr("class", "legend")
    .attr("transform", (d, i) => `translate(0, ${i * 25})`);

  legendG.append("circle")
    .attr("cx", innerWidth - 20)
    .attr("r", 6)
    .attr("fill", d => colorScale(d));

  legendG.append("text")
    .attr("x", innerWidth - 10)
    .attr("y", 5)
    .attr("font-size", "12px")
    .text(d => d === "M" ? "Male" : d === "F" ? "Female" : "Infant");

  // Size legend
  const ringValues = [d3.min(data, d => d.Rings), d3.median(data, d => d.Rings), d3.max(data, d => d.Rings)];

  const sizeLegendG = chartG.append("g")
    .attr("class", "size-legend")
    .attr("transform", `translate(${innerWidth - 50}, 160)`);

  sizeLegendG.selectAll("circle")
    .data(ringValues)
    .join("circle")
    .attr("cy", (d, i) => i * 40)
    .attr("r", d => sizeScale(d))
    .attr("fill", "none")
    .attr("stroke", "#555");

  sizeLegendG.selectAll("text")
    .data(ringValues)
    .join("text")
    .attr("x", 35)
    .attr("y", (d, i) => i * 40 + 4)
    .attr("font-size", "12px")
    .text(d => `${d} Rings`);

  // Chart title
  svgB.append("text")
    .attr("x", svgWidth / 2)
    .attr("y", 30)
    .attr("text-anchor", "middle")
    .attr("font-size", "16px")
    .attr("font-weight", "700")
    .text("Association entre la longueur et la hauteur des abalones (100 premiers individus)");
});
</script>
</body>
</html>
