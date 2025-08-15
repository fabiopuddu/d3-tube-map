function Stations(stations) {
  this.stations = stations;
}

Stations.prototype.toArray = function() {
  var stations = [];

  for (var name in this.stations) {
    if (this.stations.hasOwnProperty(name)) {
      var station = this.stations[name];
      station.name = name;
      stations.push(station);
    }
  }

  return stations;
};

Stations.prototype.interchanges = function() {
  var interchangeStations = this.toArray();

  return interchangeStations.filter(function(station) {
<<<<<<< Updated upstream
    return station.marker[0].marker === 'interchange';
=======
    return (
      Array.isArray(station.marker) &&
      station.marker.length > 1 &&
      station.marker.every(m => m.marker === 'station' || m.marker === 'interchange')
    );
>>>>>>> Stashed changes
  });
};

Stations.prototype.normalStations = function() {
<<<<<<< Updated upstream
  var stations = this.toArray();

  var stationStations = stations.filter(function(station) {
    return station.marker[0].marker !== 'interchange';
=======
  const stations = this.toArray();

  // Keep only stations that are not interchanges (i.e. have only one marker)
  const nonInterchangeStations = stations.filter(station => {
    return (
      Array.isArray(station.marker) &&
      station.marker.length === 1 &&
      station.marker[0].marker !== 'interchange'
    );
>>>>>>> Stashed changes
  });

  const stationMarkers = [];

<<<<<<< Updated upstream
  stationStations.forEach(function(station) {
=======
  nonInterchangeStations.forEach(function(station) {
>>>>>>> Stashed changes
    station.marker.forEach(function(marker) {
      stationMarkers.push({
        name: station.name,
        line: marker.line,
        x: station.x,
        y: station.y,
        color: marker.color,
        shiftX: marker.shiftX,
        shiftY: marker.shiftY,
        labelPos: station.labelPos,
      });
    });
  });

  return stationMarkers;
};

export default function(stations) {
  return new Stations(stations);
}
