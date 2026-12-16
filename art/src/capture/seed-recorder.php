<?php

use AmjadIqbal\SqlDashboard\Models\Query;

// A second saved query for the chart-recorder cover's red pen: failed jobs per day (demo data).
Query::create(['name' => 'Failed jobs per day', 'chart' => 'table', 'shared' => true, 'owner_label' => 'Sara (analyst)',
    'statement' => "SELECT date(failed_at) AS day, count(*) AS failed\nFROM failed_jobs\nGROUP BY day", 'variables' => []]);
echo "ok\n";
