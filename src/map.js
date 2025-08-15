import * as d3 from 'd3';
import { line, station, interchange } from './curve';
import lineList from './lines';
import stationList from './stations';

export default function() {
  var margin = { top: 80, right: 80, bottom: 20, left: 80 };
  var width = 760;
  var height = 640;
  var xScale = d3.scaleLinear();
  var yScale = d3.scaleLinear();
  var lineWidth;
  var lineWidthMultiplier = 0.8;
  var lineWidthTickRatio = 3 / 2;
  var svg;
  var _data;
  var gMap;
  var zoom;
  var t;

  var listeners = d3.dispatch('click');

  function map(selection) {
    selection.each(function(data) {
      _data = transformData(data);

<<<<<<< Updated upstream
      var minX = d3.min(_data.raw, function(line) {
        return d3.min(line.nodes, function(node) {
          return node.coords[0];
        });
      });

      var maxX = d3.max(_data.raw, function(line) {
        return d3.max(line.nodes, function(node) {
=======

      var minX = d3.min(_data.raw, function(line) {
        return d3.min(line.nodes, function(node) {
>>>>>>> Stashed changes
          return node.coords[0];
        });
      });

<<<<<<< Updated upstream
      var minY = d3.min(_data.raw, function(line) {
        return d3.min(line.nodes, function(node) {
          return node.coords[1];
        });
      });

=======
      var maxX = d3.max(_data.raw, function(line) {
        return d3.max(line.nodes, function(node) {
          return node.coords[0];
        });
      });

      var minY = d3.min(_data.raw, function(line) {
        return d3.min(line.nodes, function(node) {
          return node.coords[1];
        });
      });

>>>>>>> Stashed changes
      var maxY = d3.max(_data.raw, function(line) {
        return d3.max(line.nodes, function(node) {
          return node.coords[1];
        });
      });

      var desiredAspectRatio = (maxX - minX) / (maxY - minY);
      var actualAspectRatio =
        (width - margin.left - margin.right) /
        (height - margin.top - margin.bottom);

      var ratioRatio = actualAspectRatio / desiredAspectRatio;
      var maxXRange;
      var maxYRange;

      // Note that we flip the sense of the y-axis here
      if (desiredAspectRatio > actualAspectRatio) {
        maxXRange = width - margin.left - margin.right;
        maxYRange = (height - margin.top - margin.bottom) * ratioRatio;
      } else {
        maxXRange = (width - margin.left - margin.right) / ratioRatio;
        maxYRange = height - margin.top - margin.bottom;
      }

      xScale.domain([minX, maxX]).range([margin.left, margin.left + maxXRange]);
      yScale.domain([minY, maxY]).range([margin.top + maxYRange, margin.top]);
      lineWidth = lineWidthMultiplier * (xScale(1) - xScale(0));

      svg = selection
        .append('svg')
        .style('width', '100%')
        .style('height', '100%');

      gMap = svg.append('g');

      if (_data.river !== undefined) {
        drawRiver();
      }

      drawLines();
      drawInterchanges();
      drawStations();
      drawLabels();
      drawLineLabels();
      drawLegend();
    });
  }

  map.width = function(w) {
    if (!arguments.length) return width;
    width = w;
    return map;
  };

  map.height = function(h) {
    if (!arguments.length) return height;
    height = h;
    return map;
  };

  map.margin = function(m) {
    if (!arguments.length) return margin;
    margin = m;
    return map;
  };

  map.on = function() {
    var value = listeners.on.apply(listeners, arguments);
    return value === listeners ? map : value;
  };

  function drawRiver() {
    gMap
      .append('g')
      .attr('class', 'river')
      .selectAll('path')
      .data([_data.river])
      .enter()
      .append('path')
      .attr('d', function(d) {
        return line(d, xScale, yScale, lineWidth, lineWidthTickRatio);
      })
      .attr('stroke', '#CCECF4')
      .attr('fill', 'none')
      .attr('stroke-width', 1.8 * lineWidth);
<<<<<<< Updated upstream
  }

  function drawLines() {
    gMap
      .append('g')
      .attr('class', 'lines')
      .selectAll('path')
      .data(_data.lines.lines)
      .enter()
      .append('path')
      .attr('d', function(d) {
        return line(d, xScale, yScale, lineWidth, lineWidthTickRatio);
      })
      .attr('id', function(d) {
        return d.name;
      })
      .attr('stroke', function(d) {
        return d.color;
      })
      .attr('fill', 'none')
      .attr('stroke-width', function(d) {
        return d.highlighted ? lineWidth * 1.3 : lineWidth;
      })
      .classed('line', true);
  }

  function drawInterchanges() {
    var fgColor = '#000000';
    var bgColor = '#ffffff';

    gMap
      .append('g')
      .attr('class', 'interchanges')
      .selectAll('path')
      .data(_data.stations.interchanges())
      .enter()
      .append('g')
      .attr('id', function(d) {
        return d.name;
      })
      .on('click', function() {
        var label = d3.select(this);
        var name = label.attr('id');
        listeners.call('click', this, name);
      })
      .append('path')
      .attr('d', interchange(lineWidth))
      .attr('transform', function(d) {
        return (
          'translate(' +
          xScale(d.x + d.marker[0].shiftX * lineWidthMultiplier) +
          ',' +
          yScale(d.y + d.marker[0].shiftY * lineWidthMultiplier) +
          ')'
        );
      })
      .attr('stroke-width', lineWidth / 2)
      .attr('fill', function(d) {
        return d.visited ? fgColor : bgColor;
      })
      .attr('stroke', function(d) {
        return d.visited ? bgColor : fgColor;
      })
      .classed('interchange', true)
      .style('cursor', 'pointer');
  }
=======
  }
function drawLines() {
  gMap
    .append('g')
    .attr('class', 'lines')
    .selectAll('path')
    .data(_data.lines.lines)
    .enter()
    .append('path')
    .attr('d', function(d) {
      return line(d, xScale, yScale, lineWidth, lineWidthTickRatio);
    })
    .attr('id', function(d) {
      return d.name; // this will be used by textPath
    })
    .attr('stroke', function(d) {
      return d.color;
    })
    .attr('fill', 'none')
    .attr('stroke-width', function(d) {
      return d.highlighted ? lineWidth * 1.3 : lineWidth;
    })
    .classed('line', true);
}

function drawLineLabels() {
  const labelsGroup = gMap.append('g').attr('class', 'line-labels');

  _data.lines.lines.forEach(lineData => {
    const nodes = lineData.nodes;
    if (!nodes || nodes.length < 2) return;

    // Pick two nodes in the middle-ish of the line for label positioning
    const midIndex = Math.floor(nodes.length / 2);
    const n1 = nodes[midIndex - 1].coords;
    const n2 = nodes[midIndex].coords;

    const x1 = xScale(n1[0]);
    const y1 = yScale(n1[1]);
    const x2 = xScale(n2[0]);
    const y2 = yScale(n2[1]);

    // Compute midpoint
    const xm = (x1 + x2) / 2;
    const ym = (y1 + y2) / 2;

    // Determine angle to flip label if necessary
    const angleRad = Math.atan2(y2 - y1, x2 - x1);
    let angleDeg = angleRad * (180 / Math.PI);

    // Flip upside-down labels
    if (angleDeg > 90) angleDeg -= 180;
    if (angleDeg < -90) angleDeg += 180;

    labelsGroup.append('text')
      .attr('x', xm)
      .attr('y', ym - lineWidth) // offset above the line
      .attr('transform', `rotate(${angleDeg}, ${xm}, ${ym})`)
      .style('font-size', lineWidth * 1.2 + 'px')
      .style('font-weight', 'bold')
      .style('fill', lineData.color)
      .style('paint-order', 'stroke')
      .style('stroke', '#fff')
      .style('stroke-width', 3)
      .style('text-anchor', 'middle')
      .text(lineData.title || lineData.name);
  });
}

function drawLegend() {
  // Remove any existing legend
  gMap.selectAll('.legend').remove();
  console.log('Drawing legend...');

  const legendPadding = 10;
  const boxSize = 20;
  const spacing = 5;
  const textOffset = boxSize + 5;
  const maxHeight = 300; // max vertical space before wrapping
  const lineHeight = boxSize + spacing;

  const legendGroup = gMap.append('g')
    .attr('class', 'legend');

  // Build a unique operator->color map
  const operatorMap = new Map();
  _data.lines.lines.forEach(line => {
    console.log('Processing line:', line.name, 'Operator:', line.operator, 'Color:', line.color);
    if (line.operator && line.color && !operatorMap.has(line.operator)) {
      operatorMap.set(line.operator, line.color);
    }
  });

  if (operatorMap.size === 0) {
    console.warn('No operators found to display in legend.');
  } else {
    console.log('Operators to display in legend:', Array.from(operatorMap.entries()));
  }

  let xOffset = legendPadding;
  let yOffset = legendPadding;
  let column = 0;

  operatorMap.forEach((color, operator) => {
    // Check if adding this item exceeds maxHeight
    if (yOffset + lineHeight > maxHeight) {
      column++;
      xOffset = legendPadding + column * 200; // adjust column width
      yOffset = legendPadding;
    }

    console.log(`Adding legend item: ${operator} with color ${color} at (${xOffset}, ${yOffset})`);

    const itemGroup = legendGroup.append('g')
      .attr('transform', `translate(${xOffset}, ${yOffset})`);

    // Color box
    itemGroup.append('rect')
      .attr('width', boxSize)
      .attr('height', boxSize)
      .attr('fill', color)
      .attr('stroke', '#333')
      .attr('rx', 4)
      .attr('ry', 4);

    // Text with operator name
    const textEl = itemGroup.append('text')
      .attr('x', textOffset)
      .attr('y', boxSize / 1.5)
      .style('font-size', '14px')
      .style('font-family', 'Arial, sans-serif')
      .style('font-weight', 'bold')
      .style('fill', '#333')
      .text(operator);

    if (!textEl) {
      console.warn(`Failed to create text element for operator: ${operator}`);
    }

    yOffset += lineHeight;
  });

  // Optional: background box behind the legend for clarity
  const legendBBox = legendGroup.node().getBBox();
  console.log('Legend bounding box:', legendBBox);

  legendGroup.insert('rect', ':first-child')
    .attr('x', legendBBox.x - 5)
    .attr('y', legendBBox.y - 5)
    .attr('width', legendBBox.width + 10)
    .attr('height', legendBBox.height + 10)
    .attr('fill', 'rgba(255,255,255,0.85)')
    .attr('stroke', '#aaa')
    .attr('rx', 6)
    .attr('ry', 6);
}











function drawInterchanges() {
  var fgColor = '#000000';
  var bgColor = '#ffffff';
  gMap
    .append('g')
    .attr('class', 'interchanges')
    .selectAll('path')
    .data(_data.stations.interchanges())
    .enter()
    .append('g')
    .attr('id', function(d) {
      return d.name;
    })
    .on('click', function() {
      var label = d3.select(this);
      var name = label.attr('id');
      listeners.call('click', this, name);
    })
    .append('path')
    .attr('d', d => interchange(lineWidth, d.marker.length)())
.attr('transform', function (d) {
  const markers = d.marker;
  if (!markers || markers.length === 0) return null;

  let sumX = 0;
  let sumY = 0;
  let sumDX = 0;
  let sumDY = 0;
  let count = 0;

  for (const marker of markers) {
    const lineData = _data.lines.lines.find(l => l.name === marker.line);
    if (!lineData) continue;

    const nodes = lineData.nodes || [];
    const i = nodes.findIndex(n => n.name === d.name);
    if (i === -1) continue;

    const shiftX = marker.shiftX || 0;
    const shiftY = marker.shiftY || 0;

    const baseX = xScale(d.x + shiftX * lineWidthMultiplier);
    const baseY = yScale(d.y + shiftY * lineWidthMultiplier);

    sumX += baseX;
    sumY += baseY;

    let dx = 0, dy = 0;
    if (i < nodes.length - 1) {
      dx = nodes[i + 1].coords[0] - nodes[i].coords[0];
      dy = nodes[i + 1].coords[1] - nodes[i].coords[1];
    } else if (i > 0) {
      dx = nodes[i].coords[0] - nodes[i - 1].coords[0];
      dy = nodes[i].coords[1] - nodes[i - 1].coords[1];
    }

    sumDX += dx;
    sumDY += dy;

    count++;
  }

  if (count === 0) return null;

  const cx = sumX / count;
  const cy = sumY / count;

  const angleRad = Math.atan2(sumDY, sumDX);
  const angleDeg = (angleRad * 180) / Math.PI + 90;

  return `translate(${cx}, ${cy}) rotate(${angleDeg})`;
})

    .attr('stroke-width', lineWidth / 2)
    .attr('fill', function(d) {
      return d.visited ? fgColor : bgColor;
    })
    .attr('stroke', function(d) {
      return d.visited ? bgColor : fgColor;
    })
    .classed('interchange', true)
    .style('cursor', 'pointer');
}
>>>>>>> Stashed changes

  function drawStations() {
    gMap
      .append('g')
      .attr('class', 'stations')
      .selectAll('path')
      .data(_data.stations.normalStations())
      .enter()
      .append('g')
      .attr('id', function(d) {
        return d.name;
      })
      .on('click', function() {
        var label = d3.select(this);
        var name = label.attr('id');
        listeners.call('click', this, name);
      })
      .append('path')
      .attr('d', function(d) {
        return station(
          d,
          xScale,
          yScale,
          lineWidthMultiplier,
          lineWidthTickRatio
        );
      })
      .attr('stroke', function(d) {
        return d.color;
      })
      .attr('stroke-width', lineWidth / lineWidthTickRatio)
      .attr('fill', 'none')
      .attr('class', function(d) {
        return d.line;
      })
      .attr('id', function(d) {
        return d.name;
      })
      .classed('station', true);
  }

  function drawLabels() {
    gMap
      .append('g')
      .attr('class', 'labels')
      .selectAll('text')
      .data(_data.stations.toArray())
      .enter()
      .append('g')
      .attr('id', function(d) {
        return d.name;
      })
      .classed('label', true)
      .on('click', function() {
        var label = d3.select(this);
        var name = label.attr('id');
        listeners.call('click', this, name);
      })
      .append('text')
      .text(function(d) {
        return d.label;
      })
      .attr('fill', '#10137E')
      .attr('dy', 0.1)
      .attr('x', function(d) {
        return xScale(d.x + d.labelShiftX) + textPos(d).pos[0];
      })
      .attr('y', function(d) {
        return yScale(d.y + d.labelShiftY) - textPos(d).pos[1];
      })
      .attr('text-anchor', function(d) {
        return textPos(d).textAnchor;
      })
      .style('display', function(d) {
        return d.hide !== true ? 'block' : 'none';
      })
      .style('font-size', lineWidth + 'px')
      .style('-webkit-user-select', 'none')
<<<<<<< Updated upstream
      .attr('class', function(d) {
        return d.marker
          .map(function(marker) {
            return marker.line;
          })
          .join(' ');
      })
=======
.attr('class', function(d) {
  return (Array.isArray(d.marker) ? d.marker : [])
    .map(function(marker) {
      return marker.line;
    })
    .join(' ');
})
>>>>>>> Stashed changes
      .classed('highlighted', function(d) {
        return d.visited;
      })
      .call(wrap);
  }

  function transformData(data) {
    return {
      raw: data.lines,
      river: data.river,
      stations: extractStations(data),
      lines: extractLines(data.lines),
    };
  }


function pickCoord(coords, labelPos) {
  switch (labelPos) {
    case "n":
      return coords.reduce((a, b) =>
        b.y > a.y ? b : b.y === a.y ? (Math.abs(b.shiftY) < Math.abs(a.shiftY) ? b : a) : a
      );
    case "s":
      return coords.reduce((a, b) =>
        b.y < a.y ? b : b.y === a.y ? (Math.abs(b.shiftY) < Math.abs(a.shiftY) ? b : a) : a
      );
    case "e":
      return coords.reduce((a, b) =>
        b.x > a.x ? b : b.x === a.x ? (Math.abs(b.shiftX) < Math.abs(a.shiftX) ? b : a) : a
      );
    case "w":
      return coords.reduce((a, b) =>
        b.x < a.x ? b : b.x === a.x ? (Math.abs(b.shiftX) < Math.abs(a.shiftX) ? b : a) : a
      );
    default:
      return coords[0]; // fallback
  }
}

function selectLabelNode(nodes, labelPos) {
  switch (labelPos) {
    case "n":
      return nodes.reduce((best, node) =>
        node.y > best.y || (node.y === best.y && Math.abs(node.shiftY) < Math.abs(best.shiftY)) ? node : best
      );
    case "s":
      return nodes.reduce((best, node) =>
        node.y < best.y || (node.y === best.y && Math.abs(node.shiftY) < Math.abs(best.shiftY)) ? node : best
      );
    case "e":
      return nodes.reduce((best, node) =>
        node.x > best.x || (node.x === best.x && Math.abs(node.shiftX) < Math.abs(best.shiftX)) ? node : best
      );
    case "w":
      return nodes.reduce((best, node) =>
        node.x < best.x || (node.x === best.x && Math.abs(node.shiftX) < Math.abs(best.shiftX)) ? node : best
      );
    default:
      return nodes[0];
  }
}


  function extractStations(data) {
<<<<<<< Updated upstream
    data.lines.forEach(function(line) {
      for (var node = 0; node < line.nodes.length; node++) {
        var d = line.nodes[node];

        if (!d.hasOwnProperty('name')) continue;

        if (!data.stations.hasOwnProperty(d.name))
          throw new Error('Cannot find station with key: ' + d.name);
=======
  const stationCoordsByName = {};

  data.lines.forEach(function (line) {
    const lineShiftX = (line.shiftCoords && line.shiftCoords[0]) || 0;
    const lineShiftY = (line.shiftCoords && line.shiftCoords[1]) || 0;

    line.nodes.forEach(function (d) {
      if (!d.name || !data.stations[d.name]) return;
>>>>>>> Stashed changes

      const station = data.stations[d.name];
      station.label = station.label || d.label;
      station.marker = station.marker || [];

      // Use unshifted base coordinates
      const x = d.coords[0];
      const y = d.coords[1];

<<<<<<< Updated upstream
        if (station.labelPos === undefined) {
          station.labelPos = d.labelPos;
          station.labelShiftX = d.hasOwnProperty('labelShiftCoords')
            ? d.labelShiftCoords[0]
            : d.hasOwnProperty('shiftCoords')
            ? d.shiftCoords[0]
            : line.shiftCoords[0];
          station.labelShiftY = d.hasOwnProperty('labelShiftCoords')
            ? d.labelShiftCoords[1]
            : d.hasOwnProperty('shiftCoords')
            ? d.shiftCoords[1]
            : line.shiftCoords[1];
        }

        if (d.hasOwnProperty('canonical')) {
          station.labelPos = d.labelPos;
          station.labelShiftX = d.hasOwnProperty('labelShiftCoords')
            ? d.labelShiftCoords[0]
            : d.hasOwnProperty('shiftCoords')
            ? d.shiftCoords[0]
            : line.shiftCoords[0];
          station.labelShiftY = d.hasOwnProperty('labelShiftCoords')
            ? d.labelShiftCoords[1]
            : d.hasOwnProperty('shiftCoords')
            ? d.shiftCoords[1]
            : line.shiftCoords[1];
        }

        station.label = data.stations[d.name].label;
        station.position = data.stations[d.name].position;
        station.visited = false;
=======
      // Shift for rendering only (combined: line + node)
      const shiftX = lineShiftX + ((d.shiftCoords && d.shiftCoords[0]) || 0);
      const shiftY = lineShiftY + ((d.shiftCoords && d.shiftCoords[1]) || 0);

      const labelPos = d.labelPos || station.labelPos || "S";
>>>>>>> Stashed changes

      const marker = {
        x,
        y,
        shiftX,
        shiftY,
        labelPos,
        line: line.name,
        color: line.color,
        marker: d.marker || "station",
      };

<<<<<<< Updated upstream
          station.marker.push({
            line: line.name,
            color: line.color,
            labelPos: d.labelPos,
            marker: d.hasOwnProperty('marker') ? d.marker : 'station',
            shiftX: d.hasOwnProperty('shiftCoords')
              ? d.shiftCoords[0]
              : line.shiftCoords[0],
            shiftY: d.hasOwnProperty('shiftCoords')
              ? d.shiftCoords[1]
              : line.shiftCoords[1],
          });
        }
=======
      if (!stationCoordsByName[d.name]) {
        stationCoordsByName[d.name] = [];
      }
      stationCoordsByName[d.name].push(marker);

      if (!d.hide) {
        station.marker.push({
          line: line.name,
          color: line.color,
          labelPos,
          marker: marker.marker,
          shiftX,
          shiftY,
        });
>>>>>>> Stashed changes
      }
    });
  });

  // Choose one label anchor per station
  for (var name in stationCoordsByName) {
    if (!stationCoordsByName.hasOwnProperty(name)) continue;

    var station = data.stations[name];
    var markers = stationCoordsByName[name];
    var labelPos = (station.labelPos || markers[0].labelPos || "S").toLowerCase();

    var anchor = selectLabelNode(markers, labelPos);

    station.x = anchor.x;
    station.y = anchor.y;
    station.labelPos = labelPos;
    station.labelShiftX = anchor.shiftX;
    station.labelShiftY = anchor.shiftY;
  }

  return stationList(data.stations);
}




  function extractLines(data) {
    var lines = [];

    data.forEach(function(line) {
      var lineObj = {
        name: line.name,
        title: line.label,
        stations: [],
        color: line.color,
        operator: line.operator || 'Unknown',
        shiftCoords: line.shiftCoords,
        nodes: line.nodes,
        highlighted: false,
      };

      lines.push(lineObj);

      for (var node = 0; node < line.nodes.length; node++) {
        var data = line.nodes[node];

        if (!data.hasOwnProperty('name')) continue;

        lineObj.stations.push(data.name);
      }
    });

    return lineList(lines);
  }

  function textPos(data) {
    var pos;
    var textAnchor;
    var offset = lineWidth * 1.8;

    const data_safe = data.label || ''

    var numLines = data_safe.split(/\n/).length;

    var sqrt2 = Math.sqrt(2);

<<<<<<< Updated upstream
    switch (data.labelPos.toLowerCase()) {
=======
    const labelPos_safe = data.labelPos || ''

    switch (labelPos_safe.toLowerCase()) {
>>>>>>> Stashed changes
      case 'n':
        pos = [0, lineWidth * (numLines - 1) + offset];
        textAnchor = 'middle';
        break;
      case 'ne':
        pos = [offset / sqrt2, (lineWidth * (numLines - 1) + offset) / sqrt2];
        textAnchor = 'start';
        break;
      case 'e':
        pos = [offset, 0];
        textAnchor = 'start';
        break;
      case 'se':
        pos = [offset / sqrt2, (-1.4 * offset) / sqrt2];
        textAnchor = 'start';
        break;
      case 's':
        pos = [0, -1.4 * lineWidthMultiplier * offset];
        textAnchor = 'middle';
        break;
      case 'sw':
        pos = [-offset / sqrt2, (-1.4 * offset) / sqrt2];
        textAnchor = 'end';
        break;
      case 'w':
        pos = [-offset, 0];
        textAnchor = 'end';
        break;
      case 'nw':
        pos = [
          -(lineWidth * (numLines - 1) + offset) / sqrt2,
          (lineWidth * (numLines - 1) + offset) / sqrt2,
        ];
        textAnchor = 'end';
        break;
      default:
        break;
    }

    return {
      pos: pos,
      textAnchor: textAnchor,
    };
  }

  // Render line breaks for svg text
  function wrap(text) {
    text.each(function() {
      var text = d3.select(this);
      var lines = text.text().split(/\n/);

      var y = text.attr('y');
      var x = text.attr('x');
      var dy = parseFloat(text.attr('dy'));

      text
        .text(null)
        .append('tspan')
        .attr('x', x)
        .attr('y', y)
        .attr('dy', dy + 'em')
        .text(lines[0]);

      for (var lineNum = 1; lineNum < lines.length; lineNum++) {
        text
          .append('tspan')
          .attr('x', x)
          .attr('y', y)
          .attr('dy', lineNum * 1.1 + dy + 'em')
          .text(lines[lineNum]);
      }
    });
  }

  return map;
}
