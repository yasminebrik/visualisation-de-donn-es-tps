d3.csv("named_colors_css.csv").then(function(data) {
  const cols = 15;            
  const rows = 10;             
  const circleRadius = 25;     
  const hSpacing = 60;         
  const vSpacing = 80;         

  const svg = d3.select("body")
    .append("svg")
    .attr("width", cols * hSpacing)
    .attr("height", rows * vSpacing);

  const groups = svg.selectAll("g")
    .data(data.slice(0, cols * rows)) 
    .enter()
    .append("g")
    .attr("transform", (d, i) => {
      const x = (i % cols) * hSpacing + circleRadius;
      const y = Math.floor(i / cols) * vSpacing + circleRadius;
      return `translate(${x}, ${y})`;
    });

  groups.append("circle")
    .attr("r", circleRadius)
    .attr("fill", d => d.Hex)
    .attr("stroke", "none"); // plus de contour

  groups.append("text")
    .text(d => d.Name)
    .attr("y", circleRadius + 15)
    .attr("text-anchor", "middle")
    .attr("font-family", "Arial")
    .attr("font-size", "9px");
});
