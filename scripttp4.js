const svg = d3.select("svg");
const width = +svg.attr("width") - 100;
const height = +svg.attr("height") - 100;
const margin = { top: 30, right: 90, bottom: 30, left: 90 };

d3.csv("titanic-data.csv").then(data => {

  // 🔹 Lecture des colonnes nécessaires
  data = data.map(d => ({
    pclass: d.Pclass,
    gender: d.Gender
  }));

  
  const grouped = d3.group(data, d => d.pclass, d => d.gender);

  
  const counts = Array.from(grouped, ([pclass, genders]) => {
    const maleCount = genders.get("male") ? genders.get("male").length : 0;
    const femaleCount = genders.get("female") ? genders.get("female").length : 0;
    return { pclass, male: maleCount, female: femaleCount };
  });

  
  const orderedCounts = ["1", "2", "3"].map(cls => 
    counts.find(d => d.pclass === cls) || { pclass: cls, male: 0, female: 0 }
  );

  
  const stack = d3.stack().keys(["male", "female"]);
  const series = stack(orderedCounts);


  const x = d3.scaleBand()
    .domain(["1", "2", "3"])
    .range([margin.left, width])
    .padding(0.3);

  const y = d3.scaleLinear()
    .domain([0, d3.max(orderedCounts, d => d.male + d.female)])
    .range([height, margin.top]);

  const color = d3.scaleOrdinal()
    .domain(["male", "female"])
    .range(["#5ea5d0ff", "#d45da3ff"]);

  svg.selectAll("g.layer")
    .data(series)
    .join("g")
    .attr("fill", d => color(d.key))
    .selectAll("rect")
    .data(d => d)
    .join("rect")
      .attr("x", d => x(d.data.pclass))
      .attr("y", d => y(d[1]))
      .attr("height", d => y(d[0]) - y(d[1]))
      .attr("width", x.bandwidth());

  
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
      .text("Classe des passagers");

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

  
  const legend = svg.append("g")
    .attr("transform", `translate(${width - 180}, ${height + 60})`);

  const genders = ["male", "female"];

  legend.selectAll("rect")
    .data(genders)
    .join("rect")
      .attr("x", 0)
      .attr("y", (d, i) => i * 25)
      .attr("width", 18)
      .attr("height", 18)
      .attr("fill", d => color(d));

  legend.selectAll("text")
    .data(genders)
    .join("text")
      .attr("x", 25)
      .attr("y", (d, i) => i * 25 + 13)
      .attr("fill", "black")
      .text(d => d);
});
