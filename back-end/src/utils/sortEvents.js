// Sort by date ascending, then by location alphabetically
const sortEvents = (events) => {
  return events.sort((a, b) => {
    const dateA = new Date(a.datetime);
    const dateB = new Date(b.datetime);

    if (dateA.getTime() !== dateB.getTime()) {
      return dateA - dateB;
    }

    return a.location.localeCompare(b.location);
  });
};

module.exports = sortEvents;
