
const width = 800;
const height = 500;
const xPadding = 80;
const yPadding = 40;


const svg = d3.select("svg")
  .attr("width", width)
  .attr("height", height);


d3.csv("us-cities.csv").then(data => {
  data.forEach(d => {
    d.population = +d.population;
    d.rank = +d.rank;
    d.place = d.place.trim();
  });

  
  data = data.slice(0, 20);

  //echelle démarre pas de 0
  const minPop = d3.min(data, d => d.population);
  const maxPop = d3.max(data, d => d.population);
  const marge = (maxPop - minPop) * 0.05;

  const xScale = d3.scaleLinear()
    .domain([minPop - marge, maxPop])
    .range([xPadding, width - xPadding]);

  
  const yScale = d3.scalePoint()
    .domain(data.map(d => d.place))
    .range([yPadding, height - yPadding])
    .padding(0.5);

  
  svg.selectAll("circle")
    .data(data)
    .enter()
    .append("circle")
      .attr("cx", d => xScale(d.population))
      .attr("cy", d => yScale(d.place))
      .attr("r", 6)
      .attr("fill", "steelblue");

  //  X
  const xAxis = d3.axisBottom(xScale)
    .ticks(5)
    .tickFormat(d3.format(".2s"));

  svg.append("g")
    .attr("transform", `translate(0, ${height - yPadding})`)
    .call(xAxis);

  //  Y
  const yAxis = d3.axisLeft(yScale);

  svg.append("g")
    .attr("transform", `translate(${xPadding}, 0)`)
    .call(yAxis);

  
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", height - 5)
    .attr("text-anchor", "middle")
    .text("Population");

  svg.append("text")
    .attr("x", -height / 2)
    .attr("y", 15)
    .attr("text-anchor", "middle")
    .attr("transform", "rotate(-90)")
    .text("Villes");
});
