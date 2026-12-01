<?php

use AmjadIqbal\SqlDashboard\Models\Check;
use AmjadIqbal\SqlDashboard\Models\Dashboard;
use AmjadIqbal\SqlDashboard\Models\Query;

$rev = Query::create(['name' => 'Revenue per day', 'description' => 'Orders and revenue since a date', 'chart' => 'auto', 'shared' => true, 'owner_label' => 'Sara (analyst)',
    'statement' => "SELECT day, count(*) AS orders, sum(total) AS revenue\nFROM orders\nWHERE status = {status} AND day >= {since}\nGROUP BY day\nORDER BY day",
    'variables' => ['status' => ['type' => 'select', 'label' => 'Status', 'default' => 'paid', 'options' => ['paid', 'refunded', 'failed']],
        'since' => ['type' => 'date', 'label' => 'Since', 'default' => '-30 days', 'options' => []]]]);
$pie = Query::create(['name' => 'Orders by status', 'chart' => 'auto', 'shared' => true, 'owner_label' => 'Sara (analyst)',
    'statement' => "SELECT status, count(*) AS pie\nFROM orders\nWHERE day >= {since}\nGROUP BY status",
    'variables' => ['since' => ['type' => 'date', 'label' => 'Since', 'default' => '-30 days', 'options' => []]]]);
$fj = Query::create(['name' => 'Failed jobs', 'chart' => 'table', 'shared' => true, 'owner_label' => 'Sara (analyst)',
    'statement' => 'SELECT count(*) AS failed FROM failed_jobs', 'variables' => []]);
$d = Dashboard::create(['name' => 'Sales overview', 'description' => 'Orders and revenue since a date', 'shared' => true, 'owner_label' => 'Sara (analyst)']);
$d->queries()->attach([$rev->id => ['position' => 0], $pie->id => ['position' => 1]]);
Check::create(['query_id' => $fj->id, 'name' => 'Failed jobs above 0', 'interval' => 'every_5_minutes', 'condition' => 'threshold', 'threshold_column' => 'failed', 'operator' => '>', 'threshold_value' => '0', 'mail_to' => 'ops@shop.test', 'owner_label' => 'Sara (analyst)']);
echo "ok\n";
