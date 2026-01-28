
const width = 800;
const height = 500;
const xPadding = 60;
const yPadding = 40;


const svg = d3.select("svg")
  .attr("width", width)
  .attr("height", height);


d3.csv("us-cities.csv").then(data => {
  
  data.forEach(d => {
    d.population = +d.population;
    d.rank = +d.rank;
    d.place = d.place.trim(); // nettoie les es
  });

  data = data.slice(0, 20);

  // Échelles 
  const xScale = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.population)]) 
    .range([xPadding, width - xPadding]);        

  const yScale = d3.scaleBand()
    .domain(data.map(d => d.place))               
    .range([yPadding, height - yPadding])
    .padding(0.1);                                

  // les barres
  svg.selectAll("rect")
    .data(data)
    .enter()
    .append("rect")
      .attr("x", xPadding)
      .attr("y", d => yScale(d.place))
      .attr("width", d => xScale(d.population) - xPadding)
      .attr("height", yScale.bandwidth())
      .attr("fill", "steelblue");

  // X 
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
