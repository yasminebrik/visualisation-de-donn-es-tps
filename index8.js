const margin = {top: 40, right: 30, bottom: 50, left: 60};
const width = 900 - margin.left - margin.right;
const height = 500 - margin.top - margin.bottom;

const svg = d3.select("#container")
  .append("svg")
  .attr("width", width + margin.left + margin.right)
  .attr("height", height + margin.top + margin.bottom)
  .append("g")
  .attr("transform", `translate(${margin.left},${margin.top})`);

function toNumber(d) {
  return {
    X: d['X'] !== undefined ? +d['X'] : NaN,
    time: d['time'] !== undefined ? +d['time'] : NaN,
    value: d['value'] !== undefined ? +d['value'] : NaN
  };
}

d3.csv("data.csv", row => toNumber(row)).then(dataRaw => {
  const data = dataRaw.filter(d => !isNaN(d.X) && !isNaN(d.value));
  if (data.length < 3) return;

  data.sort((a,b) => a.X - b.X);

  const xArr = data.map(d=>d.X);
  const yArr = data.map(d=>d.value);
  const n = xArr.length;

  const xbar = d3.mean(xArr);
  const ybar = d3.mean(yArr);

  let Sxx=0,Sxy=0;
  for(let i=0;i<n;i++){
    const dx = xArr[i]-xbar;
    const dy = yArr[i]-ybar;
    Sxx += dx*dx;
    Sxy += dx*dy;
  }
  const B1 = Sxy / Sxx;
  const B0 = ybar - B1*xbar;

  const yhatArr = xArr.map(x => B0 + B1*x);
  let sumRes2=0;
  for(let i=0;i<n;i++){
    const resid = yArr[i]-yhatArr[i];
    sumRes2 += resid*resid;
  }
  const df = n-2;
  const sigma = Math.sqrt(sumRes2/df);

  const xMin = d3.min(xArr);
  const xMax = d3.max(xArr);
  const gridSteps = Math.max(50, (xMax-xMin)*5);
  const xsGrid = d3.range(xMin, xMax + (xMax-xMin)/gridSteps/2, (xMax-xMin)/gridSteps);

  // Échelles
  const yMaxData = d3.max(yArr);
  const yMinData = d3.min(yArr);
  const yPadding = (yMaxData - yMinData) * 0.08;
  const xScale = d3.scaleLinear().domain([xMin,xMax]).range([0,width]);
  const yScale = d3.scaleLinear().domain([yMinData - yPadding, yMaxData + yPadding]).range([height,0]);

  // Axes
  svg.append("g")
    .attr("transform", `translate(0, ${height})`)
    .call(d3.axisBottom(xScale));
  svg.append("g")
    .call(d3.axisLeft(yScale));

  // Définir directement les 3 niveaux de confiance
  const confLevels = [
    {level: 0.8, color:"#aec7e8"},
    {level: 0.9, color:"#1f77b4"},
    {level: 0.99, color:"#08306b"}
  ];

  // Dessiner chaque bande de confiance
  confLevels.forEach(conf => {
    const alpha = 1 - conf.level;
    const tcrit = jStat.studentt.inv(1-alpha/2, df);

    const upper = [];
    const lower = [];

    xsGrid.forEach(x=>{
      const yhat = B0 + B1*x;
      const se_mean = sigma*Math.sqrt(1/n + (x-xbar)*(x-xbar)/Sxx);
      const halfWidth = tcrit * se_mean;
      upper.push({x:x, y:yhat+halfWidth});
      lower.push({x:x, y:yhat-halfWidth});
    });

    const area = d3.area()
      .x(d=>xScale(d.x))
      .y0((d,i)=>yScale(lower[i].y))
      .y1((d,i)=>yScale(upper[i].y))
      .curve(d3.curveMonotoneX);

    svg.append("path")
      .datum(xsGrid.map(x=>({x:x})))
      .attr("d", area)
      .attr("fill", conf.color)
      .attr("fill-opacity", 0.25)
      .attr("stroke", "none");
  });

  // Droite de régression
  const line = d3.line()
    .x(d=>xScale(d.x))
    .y(d=>yScale(d.y))
    .curve(d3.curveLinear);

  const linePoints = xsGrid.map(x=>({x:x, y:B0+B1*x}));
  svg.append("path")
    .datum(linePoints)
    .attr("d", line)
    .attr("stroke","#d62728")
    .attr("stroke-width",2)
    .attr("fill","none");

  // Points
  svg.selectAll("circle")
    .data(data)
    .join("circle")
    .attr("cx", d=>xScale(d.X))
    .attr("cy", d=>yScale(d.value))
    .attr("r",3)
    .attr("fill","#ff7f0e");

  // Légende simple
  const legendX = width - 220;
  let legendY = 10;

  svg.append("rect").attr("x",legendX).attr("y",legendY-4).attr("width",12).attr("height",8).attr("fill","#aec7e8").attr("opacity",0.25);
  svg.append("text").attr("x",legendX+18).attr("y",legendY+3).attr("font-size","12px").text("80% Confidence");
  legendY += 14;

  svg.append("rect").attr("x",legendX).attr("y",legendY-4).attr("width",12).attr("height",8).attr("fill","#1f77b4").attr("opacity",0.25);
  svg.append("text").attr("x",legendX+18).attr("y",legendY+3).attr("font-size","12px").text("90% Confidence");
  legendY += 14;

  svg.append("rect").attr("x",legendX).attr("y",legendY-4).attr("width",12).attr("height",8).attr("fill","#08306b").attr("opacity",0.25);
  svg.append("text").attr("x",legendX+18).attr("y",legendY+3).attr("font-size","12px").text("99% Confidence");
  legendY += 14;

  // Ligne de régression légende
  svg.append("line").attr("x1",legendX).attr("x2",legendX+12).attr("y1",legendY).attr("y2",legendY).attr("stroke","#d62728").attr("stroke-width",2);
  svg.append("text").attr("x",legendX+18).attr("y",legendY+5).attr("font-size","12px").text("Regression Line");

}).catch(err=>console.error(err));
