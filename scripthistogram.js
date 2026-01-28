const svg = d3.select("svg");
const width = +svg.attr("width") - 100;
const height = +svg.attr("height") - 100;
const margin = { top: 40, right: 40, bottom: 60, left: 60 };

d3.csv("titanic-data.csv").then(data => {
  
  const ages = data
    .map(d => +d.Age)
    .filter(age => !isNaN(age));


  const histogram = d3.histogram()
    .domain([0, d3.max(ages)])
    .thresholds(10);          

  const bins = histogram(ages);

  
  const x = d3.scaleLinear()
    .domain([0, d3.max(ages)])
    .range([margin.left, width]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(bins, d => d.length)])
    .range([height, margin.top]);

  svg.selectAll("rect")
    .data(bins)
    .join("rect")
      .attr("x", d => x(d.x0)) 
      .attr("y", d => y(d.length))
      .attr("width", d => Math.max(0, x(d.x1) - x(d.x0))) 
      .attr("height", d => height - y(d.length))
      .attr("fill", "#af5cadff");

  
  const xAxis = d3.axisBottom(x);
  const yAxis = d3.axisLeft(y).ticks(10);

  svg.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(xAxis)
    .append("text")
      .attr("x", width / 2)
      .attr("y", 40)
      .attr("fill", "black")
      .attr("text-anchor", "middle")
      .text("Âge des passagers");

  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(yAxis)
    .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -height / 2)
      .attr("y", -40)
      .attr("fill", "black")
      .attr("text-anchor", "middle")
      .text("Nombre de passagers");

  // Étape 6 : titre du graphique
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", margin.top / 2)
    .attr("text-anchor", "middle")
    .attr("font-size", "16px")
    .attr("fill", "black")
    .text("Histogramme des âges des passagers du Titanic");
});
