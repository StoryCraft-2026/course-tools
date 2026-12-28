// Pitch Day hours and breaks, shared by every Pitch Days page (build.js puts it in each one).
// Set by Anna, Dec 28, 2026: 8 AM to 8 PM Pacific. Everyone breaks together, 15 minutes every 2 hours, and producers switch from 2:00 to 2:30.
// The database has the same breaks in pitch_break() and the same hours in agent_apply_event(). Change them together.
window.SCTimes = (function () {
  'use strict';
  var FIRST = 8, LAST = 19, Q = 9e5; // Pacific hours pitches can start in: 8 AM to 7 PM
  var BREAK = { 600: 1, 720: 1, 840: 2, 855: 2, 960: 1, 1080: 1 }; // minutes after midnight Pacific; 2 is the producer switch
  var F = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
  function mins(ms) { var v = {}; F.formatToParts(new Date(ms)).forEach(function (p) { v[p.type] = +p.value; }); return v.hour % 24 * 60 + v.minute; }
  function isBreak(ms) { return !!BREAK[mins(ms)]; }
  function isSwitch(ms) { return BREAK[mins(ms)] === 2; }
  function afternoon(ms) { return mins(ms) >= 840; } // the second crew of producers
  function breakAt(ms) { // the break that starts at this time: [start, end], or null
    if (!isBreak(ms) || isBreak(ms - Q)) return null;
    var e = ms + Q; while (isBreak(e)) e += Q;
    return [ms, e];
  }
  function ofDay(at) { // at(h) gives h:00 Pacific that day, in ms -> every break that day
    var out = []; for (var h = FIRST; h <= LAST; h++) { var b = breakAt(at(h)); if (b) out.push(b); } return out;
  }
  function fits(start, off) { // how many pitches fit in the hour that starts here; off(ms) is true for times the Slam takes
    var n = 0; for (var t = start; t < start + 4 * Q; t += Q) if (!isBreak(t) && !(off && off(t))) n++; return n;
  }
  function list(a) { return a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ', and ' + a[a.length - 1]; }
  function note(at, tm) { // the breaks as a sentence, in whatever time zone tm() writes
    var b = ofDay(at), s = b.filter(function (x) { return x[1] - x[0] === Q; }), l = b.filter(function (x) { return x[1] - x[0] > Q; })[0];
    return '15 minutes at ' + list(s.map(function (x) { return tm(x[0]); })) + ', and 30 minutes from ' + tm(l[0]) + ' to ' + tm(l[1]) + ', when our producers change over';
  }
  var hours = []; for (var i = FIRST; i <= LAST; i++) hours.push(i);
  return { hours: hours, first: FIRST, count: hours.length, isBreak: isBreak, isSwitch: isSwitch, afternoon: afternoon, breakAt: breakAt, ofDay: ofDay, fits: fits, note: note };
})();
