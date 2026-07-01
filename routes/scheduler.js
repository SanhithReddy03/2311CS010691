const express = require("express");
const router = express.Router();

const {
    getDepots,
    getVehicles
} = require("../services/schedulerService");

router.get("/schedule", async (req, res) => {

    try {

        const depotsResponse = await getDepots();
        const vehiclesResponse = await getVehicles();

        const depots = depotsResponse.depots;
        const vehicles = vehiclesResponse.vehicles;

        // Sort by highest impact first, then longest duration
        vehicles.sort((a, b) => {
            if (b.Impact !== a.Impact) {
                return b.Impact - a.Impact;
            }
            return b.Duration - a.Duration;
        });

        // Copy depot data
        const depotStatus = depots.map(depot => ({
            ID: depot.ID,
            RemainingHours: depot.MechanicHours
        }));

        const schedule = [];

        for (const vehicle of vehicles) {

            // Depot with maximum remaining hours
            depotStatus.sort((a, b) => b.RemainingHours - a.RemainingHours);

            const depot = depotStatus.find(
                d => d.RemainingHours >= vehicle.Duration
            );

            if (depot) {

                schedule.push({
                    TaskID: vehicle.TaskID,
                    DepotID: depot.ID,
                    Duration: vehicle.Duration,
                    Impact: vehicle.Impact
                });

                depot.RemainingHours -= vehicle.Duration;
            }
        }

        res.status(200).json({
            success: true,
            totalTasks: vehicles.length,
            scheduledTasks: schedule.length,
            unscheduledTasks: vehicles.length - schedule.length,
            schedule,
            depotStatus
        });

    } catch (error) {

        console.error(error.response?.data || error.message);

        res.status(500).json({
            success: false,
            error: error.response?.data || error.message
        });
    }

});

module.exports = router;