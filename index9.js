// index.js
const margin = {top: 60, right: 120, bottom: 50, left: 120};
const width = 800 - margin.left - margin.right;
const height = 400 - margin.top - margin.bottom;

const svg = d3.select("#container")
  .append("svg")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom)
  .append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

const confLevels = [
  {level: 0.80, color:"#9bc35bff"},
  {level: 0.95, color:"#1f77b4"},
  {level: 0.99, color:"#08306b"}
];

d3.csv("iris.csv", d=>{
  return {
    sepalLength: +d.sepalLength,
    sepalWidth: +d.sepalWidth,
    petalLength: +d.petalLength,
    petalWidth: +d.petalWidth,
    species: d.species
  };
}).then(data=>{
  const speciesList = Array.from(new Set(data.map(d=>d.species)));

  const stats = speciesList.map(sp=>{
    const values = data.filter(d=>d.species===sp).map(d=>d.sepalLength);
    const n = values.length;
    const mean = d3.mean(values);
    const std = d3.deviation(values);
    const stderr = std / Math.sqrt(n);
    return {species: sp, n, mean, std, stderr};
  });

  const xMin = d3.min(stats, d=>d.mean - 4*d.stderr);
  const xMax = d3.max(stats, d=>d.mean + 4*d.stderr);
  const xScale = d3.scaleLinear().domain([xMin, xMax]).range([0,width]);
  const yScale = d3.scaleBand().domain(speciesList).range([0,height]).padding(0.5);

  const xAxis = svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale));

  const yAxis = svg.append("g")
    .call(d3.axisLeft(yScale));

  // Ajouter titres des axes
  svg.append("text")
    .attr("x", width/2)
    .attr("y", height + 40)
    .attr("text-anchor","middle")
    .attr("font-size","14px")
    .attr("fill","black")
    .text("Sepal Length (cm)");

  svg.append("text")
    .attr("transform","rotate(-90)")
    .attr("x",-height/2)
    .attr("y",-80)
    .attr("text-anchor","middle")
    .attr("font-size","14px")
    .attr("fill","black")
    .text("Species");

  // Barres d'erreur graduées
  stats.forEach(d=>{
    confLevels.forEach(conf=>{
      const alpha = 1 - conf.level;
      const df = d.n - 1;
      const tcrit = jStat.studentt.inv(1-alpha/2, df);
      const halfWidth = tcrit * d.stderr;
      svg.append("line")
        .attr("x1", xScale(d.mean - halfWidth))
        .attr("x2", xScale(d.mean + halfWidth))
        .attr("y1", yScale(d.species) + yScale.bandwidth()/2)
        .attr("y2", yScale(d.species) + yScale.bandwidth()/2)
        .attr("stroke", conf.color)
        .attr("stroke-width", 6)
        .attr("stroke-linecap", "round")
        .attr("opacity", 0.4);
    });
  });

  // Points moyens
  svg.selectAll("circle")
    .data(stats)
    .join("circle")
    .attr("cx", d=>xScale(d.mean))
    .attr("cy", d=>yScale(d.species) + yScale.bandwidth()/2)
    .attr("r", 5)
    .attr("fill", "#d62728");

  // Légende
  const legendX = width + 20;
  let legendY = 20;
  confLevels.forEach(conf=>{
    svg.append("line")
      .attr("x1",legendX)
      .attr("x2",legendX+20)
      .attr("y1",legendY)
      .attr("y2",legendY)
      .attr("stroke",conf.color)
      .attr("stroke-width",6)
      .attr("stroke-linecap","round")
      .attr("opacity",0.4);
    svg.append("text")
      .attr("x",legendX+28)
      .attr("y",legendY+4)
      .attr("font-size","12px")
      .text(`${(conf.level*100).toFixed(0)}% Confidence`);
    legendY += 20;
  });

  svg.append("circle").attr("cx",legendX+10).attr("cy",legendY).attr("r",5).attr("fill","#d62728");
  svg.append("text").attr("x",legendX+28).attr("y",legendY+4).attr("font-size","12px").text("Mean");

}).catch(err=>console.error(err));
