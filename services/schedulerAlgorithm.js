function generateSchedule(depots, vehicles) {

    const depotList = depots.map(d => ({
        id: d.ID,
        remainingHours: d.MechanicHours
    }));

    const sortedVehicles = [...vehicles].sort((a, b) => {
        if (b.Impact !== a.Impact)
            return b.Impact - a.Impact;

        return b.Duration - a.Duration;
    });

    const schedule = [];

    for (const task of sortedVehicles) {

        depotList.sort((a, b) => b.remainingHours - a.remainingHours);

        const depot = depotList.find(
            d => d.remainingHours >= task.Duration
        );

        if (depot) {

            schedule.push({
                TaskID: task.TaskID,
                DepotID: depot.id,
                Duration: task.Duration,
                Impact: task.Impact
            });

            depot.remainingHours -= task.Duration;
        }
    }

    return {
        schedule,
        depotStatus: depotList
    };
}

module.exports = generateSchedule;